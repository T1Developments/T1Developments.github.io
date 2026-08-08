/* ============================================================
   WORK OUT LOG — Supabase sync

   Local first. The phone's own storage stays the working copy, so the
   app keeps working mid-session with no signal. Syncing happens in the
   background and never blocks logging a set.

   What syncs (for the signed-in person only):
     · their profile name and colour
     · their routines and the exercises in them
     · their logged sets and runs
   What it reads from everyone else:
     · names, and routines, so you can copy someone else's programme.
       Their weights are unreadable — the database refuses.

   Merging is deliberately additive: logged sets and runs are only ever
   added, never removed by a sync. A sync can't delete training history.
   ============================================================ */

const Cloud = {
  cfg: (typeof window !== 'undefined' && window.SUPABASE_CONFIG) || null,
  SESSION_KEY: 'wol_session',
  _session: null,
  _syncing: false,
  _pending: false,
  _lastError: null,

  configured(){
    const c=this.cfg;
    return !!(c && c.url && c.anonKey && !/PASTE/.test(c.url) && !/PASTE/.test(c.anonKey));
  },

  /* ---------- session ---------- */
  session(){
    if(this._session) return this._session;
    try{ const raw=localStorage.getItem(this.SESSION_KEY); if(raw) this._session=JSON.parse(raw); }catch(e){}
    return this._session;
  },
  signedIn(){ const s=this.session(); return !!(s && s.access_token); },
  userId(){ const s=this.session(); return s && s.user && s.user.id; },
  userEmail(){ const s=this.session(); return s && s.user && s.user.email; },
  _setSession(s){
    this._session=s;
    try{ s ? localStorage.setItem(this.SESSION_KEY, JSON.stringify(s)) : localStorage.removeItem(this.SESSION_KEY); }catch(e){}
  },

  async signIn(email,password){
    const res=await fetch(this.cfg.url+'/auth/v1/token?grant_type=password',{
      method:'POST',
      headers:{'apikey':this.cfg.anonKey,'Content-Type':'application/json'},
      body:JSON.stringify({email:email.trim(),password})
    });
    const body=await res.json().catch(()=>({}));
    if(!res.ok){
      const code=body.error_code||body.error||'';
      if(/email_not_confirmed/i.test(code)) throw new Error("That account hasn't been confirmed yet. In Supabase, delete the user and create it again with “Auto Confirm User” ticked.");
      if(/invalid_credentials|invalid_grant/i.test(code)) throw new Error('Email or password not recognised.');
      throw new Error(body.msg||body.error_description||'Could not sign in.');
    }
    body.expires_at = Date.now() + ((body.expires_in||3600)*1000);
    this._setSession(body);
    return body;
  },

  signOut(){ this._setSession(null); },

  /* So whoever's account it is can set their own password after first
     sign-in, rather than living with the one someone else chose. */
  async changePassword(pw){
    const token=await this._freshToken();
    const res=await fetch(this.cfg.url+'/auth/v1/user',{
      method:'PUT',
      headers:{'apikey':this.cfg.anonKey,'Authorization':'Bearer '+token,'Content-Type':'application/json'},
      body:JSON.stringify({password:pw})
    });
    const body=await res.json().catch(()=>({}));
    if(!res.ok) throw new Error(body.msg||body.error_description||body.message||'Could not change the password.');
    return true;
  },

  async _freshToken(){
    const s=this.session();
    if(!s) throw new Error('Not signed in');
    if(s.expires_at && Date.now() < s.expires_at - 60000) return s.access_token;
    const res=await fetch(this.cfg.url+'/auth/v1/token?grant_type=refresh_token',{
      method:'POST',
      headers:{'apikey':this.cfg.anonKey,'Content-Type':'application/json'},
      body:JSON.stringify({refresh_token:s.refresh_token})
    });
    if(!res.ok){
      // Only throw the sign-in away if the server actually rejected it.
      // A 500, a gateway hiccup or bad wifi must not sign anyone out —
      // they'd be typing their password back in for no reason.
      if(res.status===400 || res.status===401) { this.signOut(); throw new Error('Your sign-in expired. Please sign in again.'); }
      throw new Error("Couldn't reach the server — you're still signed in, it'll sync later.");
    }
    const body=await res.json();
    body.expires_at = Date.now() + ((body.expires_in||3600)*1000);
    this._setSession(body);
    return body.access_token;
  },

  /* ---------- REST helper ---------- */
  async api(path,{method='GET',body=null,prefer=null}={}){
    const token=await this._freshToken();
    const headers={'apikey':this.cfg.anonKey,'Authorization':'Bearer '+token};
    if(body) headers['Content-Type']='application/json';
    if(prefer) headers['Prefer']=prefer;
    const res=await fetch(this.cfg.url+'/rest/v1/'+path,{method,headers,body:body?JSON.stringify(body):null});
    if(!res.ok){
      const t=await res.text().catch(()=>'');
      throw new Error('Database said: '+(t||res.status));
    }
    if(res.status===204) return null;
    const txt=await res.text();
    return txt?JSON.parse(txt):null;
  },
  upsert(table,rows,onConflict){
    if(!rows.length) return Promise.resolve(null);
    return this.api(table+'?on_conflict='+onConflict,{method:'POST',body:rows,prefer:'resolution=merge-duplicates,return=minimal'});
  },

  /* ---------- which local profile is "me" ----------
     The binding records WHICH account it belongs to. Without that, if one
     person signs out and another signs in on the same phone, the second
     person's training would sync into the first person's profile. */
  boundProfileId(){
    const d=Store.d();
    if(!d.cloudProfileId) return null;
    if(d.cloudUserId && d.cloudUserId!==this.userId()) return null;  // different account — needs re-binding
    return d.cloudProfileId;
  },
  bindProfile(pid){
    const d=Store.d();
    d.cloudProfileId=pid;
    d.cloudUserId=this.userId();
    Store._save();
  },

  /* ---------- push ---------- */
  async push(){
    const d=Store.d(), uid=this.userId(), pid=this.boundProfileId();
    if(!uid||!pid) return;
    const me=d.profiles.find(p=>p.id===pid);
    if(!me) return;

    await this.upsert('people',[{id:uid,name:me.name,colour:me.color,height_cm:me.heightCm??null}],'id');

    const mine=d.routines.filter(r=>r.profileId===pid);
    if(mine.length){
      await this.upsert('routines', mine.map(r=>({id:r.id,person_id:uid,name:r.name,colour:r.color})), 'id');
      const exRows=[];
      mine.forEach(r=>r.exercises.forEach((ex,i)=>exRows.push({
        id:ex.id, routine_id:r.id, lib_id:ex.libId||null, name:ex.name,
        type:ex.type||'weight', scheme:ex.scheme||null, tag:ex.tag||null, position:i
      })));
      await this.upsert('routine_exercises', exRows, 'id');
    }

    // history — stamp anything not yet given a client id, then upsert
    const hist=d.history[pid]||{};
    const hRows=[]; let stamped=false;
    Object.keys(hist).forEach(key=>{
      hist[key].forEach(entry=>{
        if(!entry.cid){ entry.cid='h_'+Math.random().toString(36).slice(2,12)+Date.now().toString(36); stamped=true; }
        hRows.push({client_id:entry.cid, person_id:uid, ex_key:key, performed_on:entry.date, sets:entry.sets});
      });
    });
    if(stamped) Store._save();
    for(let i=0;i<hRows.length;i+=200) await this.upsert('history', hRows.slice(i,i+200), 'client_id');

    const runs=(d.runs[pid]||[]);
    let runStamped=false;
    runs.forEach(r=>{ if(!r.id){ r.id='r_'+Math.random().toString(36).slice(2,12); runStamped=true; } });
    if(runStamped) Store._save();
    if(runs.length) await this.upsert('runs', runs.map(r=>({
      id:r.id, person_id:uid, performed_on:r.date, location:r.location,
      distance_km:r.distanceKm, time_sec:r.timeSec, notes:r.notes||null
    })), 'id');

    const scans=((d.body||{})[pid]||[]);
    if(scans.length) await this.upsert('body_scans', scans.map(s=>({
      id:s.id, person_id:uid, performed_on:s.date,
      weight_kg:s.weightKg??null, smm_kg:s.smmKg??null,
      body_fat_pct:s.bodyFatPct??null, visceral_fat:s.visceralFat??null,
      notes:s.notes||null
    })), 'id');
  },

  /* ---------- pull (additive merge — never deletes) ---------- */
  async pull(){
    const d=Store.d(), uid=this.userId(), pid=this.boundProfileId();
    if(!uid||!pid) return;

    const rows=await this.api('history?select=client_id,ex_key,performed_on,sets&person_id=eq.'+uid);
    if(!d.history[pid]) d.history[pid]={};
    const have=new Set();
    Object.keys(d.history[pid]).forEach(k=>d.history[pid][k].forEach(e=>e.cid&&have.add(e.cid)));
    let added=0;
    (rows||[]).forEach(r=>{
      if(have.has(r.client_id)) return;
      if(!d.history[pid][r.ex_key]) d.history[pid][r.ex_key]=[];
      d.history[pid][r.ex_key].push({cid:r.client_id,date:r.performed_on,sets:r.sets});
      added++;
    });
    if(added) Object.keys(d.history[pid]).forEach(k=>d.history[pid][k].sort((a,b)=>b.date.localeCompare(a.date)));

    const rRows=await this.api('runs?select=id,performed_on,location,distance_km,time_sec,notes&person_id=eq.'+uid);
    if(!d.runs[pid]) d.runs[pid]=[];
    const haveRuns=new Set(d.runs[pid].map(r=>r.id).filter(Boolean));
    (rRows||[]).forEach(r=>{
      if(haveRuns.has(r.id)) return;
      d.runs[pid].push({id:r.id,date:r.performed_on,location:r.location,distanceKm:Number(r.distance_km),timeSec:r.time_sec,notes:r.notes||''});
      added++;
    });
    d.runs[pid].sort((a,b)=>b.date.localeCompare(a.date));

    const bRows=await this.api('body_scans?select=id,performed_on,weight_kg,smm_kg,body_fat_pct,visceral_fat,notes&person_id=eq.'+uid);
    if(!d.body) d.body={};
    if(!d.body[pid]) d.body[pid]=[];
    const haveScans=new Set(d.body[pid].map(s=>s.id).filter(Boolean));
    const num=v=>(v===null||v===undefined)?undefined:Number(v);
    (bRows||[]).forEach(r=>{
      if(haveScans.has(r.id)) return;
      const s={id:r.id,date:r.performed_on,notes:r.notes||''};
      if(num(r.weight_kg)!==undefined) s.weightKg=num(r.weight_kg);
      if(num(r.smm_kg)!==undefined) s.smmKg=num(r.smm_kg);
      if(num(r.body_fat_pct)!==undefined) s.bodyFatPct=num(r.body_fat_pct);
      if(num(r.visceral_fat)!==undefined) s.visceralFat=num(r.visceral_fat);
      d.body[pid].push(s); added++;
    });
    d.body[pid].sort((a,b)=>b.date.localeCompare(a.date));

    if(added) Store._save();
    return added;
  },

  /* ---------- the family's routines, for copying ---------- */
  async family(){
    const uid=this.userId();
    const people=await this.api('people?select=id,name,colour');
    const others=(people||[]).filter(p=>p.id!==uid);
    if(!others.length) return [];
    const routines=await this.api('routines?select=id,person_id,name,colour');
    const ids=(routines||[]).map(r=>'"'+r.id+'"').join(',');
    const exs = ids ? await this.api('routine_exercises?select=id,routine_id,lib_id,name,type,scheme,tag,position&routine_id=in.('+ids+')&order=position') : [];
    return others.map(p=>({
      id:p.id, name:p.name, color:p.colour,
      routines:(routines||[]).filter(r=>r.person_id===p.id).map(r=>({
        id:r.id, name:r.name, color:r.colour,
        exercises:(exs||[]).filter(e=>e.routine_id===r.id)
          .map(e=>({libId:e.lib_id,name:e.name,type:e.type,scheme:e.scheme,tag:e.tag}))
      }))
    })).filter(p=>p.routines.length);
  },

  /* ---------- orchestration ---------- */
  async sync(){
    if(!this.configured()||!this.signedIn()) return;
    if(this._syncing){ this._pending=true; return; }
    this._syncing=true; this._lastError=null;
    try{
      await this.push();
      await this.pull();
      Store.d().lastSyncedAt=new Date().toISOString();
      Store._save();
    }catch(e){
      this._lastError=e.message||String(e);
    }finally{
      this._syncing=false;
      if(this._pending){ this._pending=false; setTimeout(()=>this.sync(),1200); }
      if(typeof onSyncStateChange==='function') onSyncStateChange();
    }
  },
  _timer:null,
  schedule(){
    if(!this.configured()||!this.signedIn()) return;
    if(this._syncing) return;   // sync() saves as it works; don't re-trigger off its own writes
    clearTimeout(this._timer);
    this._timer=setTimeout(()=>this.sync(),2500);
  },
};
