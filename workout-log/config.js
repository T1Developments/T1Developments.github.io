/* ============================================================
   WORK OUT LOG — Supabase connection details

   Both values are filled in. They came from Supabase:
     Project Settings → API Keys

   1. url      — the project address, https://<project id>.supabase.co
   2. anonKey  — the "Publishable key". This one is MEANT to be public:
                 it ships inside every Supabase web app and is harmless
                 on its own, because the row level security rules in
                 supabase-schema.sql decide what it can actually reach.

   ⚠️  Never put a "Secret key" (sb_secret_...) here. Those ignore the
   security rules, and this file gets published to the web with the app.
   If one ever lands here by mistake, revoke it in Supabase straight away.
   ============================================================ */

window.SUPABASE_CONFIG = {
  url:     'https://umgejsjhuzzykfrdxyjv.supabase.co',
  anonKey: 'sb_publishable_7hOUvHnhWDzGCoN6XcpTwQ_3ruraeRc'
};
