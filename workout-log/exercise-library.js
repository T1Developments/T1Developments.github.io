/* ============================================================
   WORK OUT LOG — exercise library (draft 1)

   One entry per exercise. `id` is permanent and is what history
   and personal bests hang off, so an exercise keeps its records
   wherever it's used and whoever uses it. Never change an id.

   splits: any of push | pull | lower | core | conditioning. Exercises that
           genuinely belong to two days (deadlifts, upright rows, kettlebell
           swings) list both, so they show under either filter.
   type  : weight (reps + kg) | reps (reps only) | time (mins + secs)
   aka   : Joe's existing names, used once to migrate his history
   ============================================================ */

const EXERCISE_LIBRARY = [

/* ---------------- PUSH — chest ---------------- */
{id:'ch_bb_bench',      splits:['push'], muscle:'Chest',     kit:'Barbell',    type:'weight', name:'Barbell bench press'},
{id:'ch_bb_incline',    splits:['push'], muscle:'Chest',     kit:'Barbell',    type:'weight', name:'Incline barbell bench press'},
{id:'ch_bb_decline',    splits:['push'], muscle:'Chest',     kit:'Barbell',    type:'weight', name:'Decline barbell bench press'},
{id:'ch_bb_closegrip',  splits:['push'], muscle:'Triceps',   kit:'Barbell',    type:'weight', name:'Close grip bench press'},
{id:'ch_db_bench',      splits:['push'], muscle:'Chest',     kit:'Dumbbell',   type:'weight', name:'Dumbbell bench press'},
{id:'ch_db_incline',    splits:['push'], muscle:'Chest',     kit:'Dumbbell',   type:'weight', name:'Incline dumbbell bench press'},
{id:'ch_db_fly',        splits:['push'], muscle:'Chest',     kit:'Dumbbell',   type:'weight', name:'Dumbbell chest fly'},
{id:'ch_db_incline_fly',splits:['push'], muscle:'Chest',     kit:'Dumbbell',   type:'weight', name:'Incline dumbbell fly'},
{id:'ch_mc_press',      splits:['push'], muscle:'Chest',     kit:'Machine',    type:'weight', name:'Seated machine chest press', aka:['NH Seated Machine Chest Press']},
{id:'ch_mc_incline',    splits:['push'], muscle:'Chest',     kit:'Machine',    type:'weight', name:'Incline machine chest press'},
{id:'ch_mc_pecdeck',    splits:['push'], muscle:'Chest',     kit:'Machine',    type:'weight', name:'Pec deck'},
{id:'ch_cb_fly_high',   splits:['push'], muscle:'Chest',     kit:'Cable',      type:'weight', name:'Cable chest fly, high to low'},
{id:'ch_cb_fly_low',    splits:['push'], muscle:'Chest',     kit:'Cable',      type:'weight', name:'Cable chest fly, low to high'},
{id:'ch_cb_fly_flat',   splits:['push'], muscle:'Chest',     kit:'Cable',      type:'weight', name:'Standing cable chest fly', aka:['Cable Standing Horizontal Chest Fly']},
{id:'ch_cb_press',      splits:['push'], muscle:'Chest',     kit:'Cable',      type:'weight', name:'Standing cable chest press', aka:['NH Standing Cable Chest Press']},
{id:'ch_sm_bench',      splits:['push'], muscle:'Chest',     kit:'Smith',      type:'weight', name:'Smith machine bench press'},
{id:'ch_bw_pressup',    splits:['push'], muscle:'Chest',     kit:'Bodyweight', type:'reps',   name:'Press-up'},
{id:'ch_bw_incline_pu', splits:['push'], muscle:'Chest',     kit:'Bodyweight', type:'reps',   name:'Incline press-up'},
{id:'ch_bw_dip',        splits:['push'], muscle:'Chest',     kit:'Bodyweight', type:'reps',   name:'Chest dip'},

/* ---------------- PUSH — shoulders ---------------- */
{id:'sh_bb_ohp',        splits:['push'], muscle:'Shoulders', kit:'Barbell',    type:'weight', name:'Overhead barbell press'},
{id:'sh_db_seated',     splits:['push'], muscle:'Shoulders', kit:'Dumbbell',   type:'weight', name:'Seated dumbbell shoulder press'},
{id:'sh_db_standing',   splits:['push'], muscle:'Shoulders', kit:'Dumbbell',   type:'weight', name:'Standing dumbbell shoulder press'},
{id:'sh_db_arnold',     splits:['push'], muscle:'Shoulders', kit:'Dumbbell',   type:'weight', name:'Arnold press'},
{id:'sh_mc_press',      splits:['push'], muscle:'Shoulders', kit:'Machine',    type:'weight', name:'Machine shoulder press'},
{id:'sh_sm_press',      splits:['push'], muscle:'Shoulders', kit:'Smith',      type:'weight', name:'Smith machine shoulder press'},
{id:'sh_lm_press',      splits:['push'], muscle:'Shoulders', kit:'Barbell',    type:'weight', name:'Landmine single arm shoulder press', aka:['Landmine Single Arm Shoulder Press']},
{id:'sh_db_lateral',    splits:['push'], muscle:'Shoulders', kit:'Dumbbell',   type:'weight', name:'Dumbbell lateral raise'},
{id:'sh_cb_lateral',    splits:['push'], muscle:'Shoulders', kit:'Cable',      type:'weight', name:'Single arm cable lateral raise', aka:['NH Single Arm Cable Lateral Raises']},
{id:'sh_mc_lateral',    splits:['push'], muscle:'Shoulders', kit:'Machine',    type:'weight', name:'Machine lateral raise'},
{id:'sh_db_front',      splits:['push'], muscle:'Shoulders', kit:'Dumbbell',   type:'weight', name:'Dumbbell front raise'},
{id:'sh_cb_front',      splits:['push'], muscle:'Shoulders', kit:'Cable',      type:'weight', name:'Cable front raise'},
{id:'sh_pl_front',      splits:['push'], muscle:'Shoulders', kit:'Plate',      type:'weight', name:'Plate front raise'},
{id:'sh_bb_upright',    splits:['push','pull'], muscle:'Shoulders', kit:'Barbell',    type:'weight', name:'Upright row'},

/* ---------------- PUSH — triceps ---------------- */
{id:'tr_cb_rope',       splits:['push'], muscle:'Triceps',   kit:'Cable',      type:'weight', name:'Triceps rope pushdown', aka:['NH Triceps Rope Pushdown']},
{id:'tr_cb_bar',        splits:['push'], muscle:'Triceps',   kit:'Cable',      type:'weight', name:'Triceps bar pushdown'},
{id:'tr_cb_overhead',   splits:['push'], muscle:'Triceps',   kit:'Cable',      type:'weight', name:'Overhead cable triceps extension', aka:['NH Triceps Overhead Rope Extensions']},
{id:'tr_db_overhead',   splits:['push'], muscle:'Triceps',   kit:'Dumbbell',   type:'weight', name:'Overhead dumbbell triceps extension'},
{id:'tr_bb_skull',      splits:['push'], muscle:'Triceps',   kit:'Barbell',    type:'weight', name:'Skull crusher'},
{id:'tr_mc_dip',        splits:['push'], muscle:'Triceps',   kit:'Machine',    type:'weight', name:'Triceps dip machine'},
{id:'tr_bw_bench_dip',  splits:['push'], muscle:'Triceps',   kit:'Bodyweight', type:'reps',   name:'Bench dip'},
{id:'tr_cb_kickback',   splits:['push'], muscle:'Triceps',   kit:'Cable',      type:'weight', name:'Cable triceps kickback'},
{id:'tr_bw_diamond',    splits:['push'], muscle:'Triceps',   kit:'Bodyweight', type:'reps',   name:'Diamond press-up'},

/* ---------------- PULL — back ---------------- */
{id:'bk_lat_wide',      splits:['pull'], muscle:'Back',      kit:'Machine',    type:'weight', name:'Lat pulldown, wide grip', aka:['Lat Pulldown Machine Wide Grip']},
{id:'bk_lat_close',     splits:['pull'], muscle:'Back',      kit:'Machine',    type:'weight', name:'Lat pulldown, close grip'},
{id:'bk_lat_neutral',   splits:['pull'], muscle:'Back',      kit:'Machine',    type:'weight', name:'Lat pulldown, neutral grip'},
{id:'bk_cb_straightarm',splits:['pull'], muscle:'Back',      kit:'Cable',      type:'weight', name:'Straight arm pulldown', aka:['Lat Machine Straight Arm Pulldown']},
{id:'bk_bw_pullup',     splits:['pull'], muscle:'Back',      kit:'Bodyweight', type:'reps',   name:'Pull-up'},
{id:'bk_bw_chinup',     splits:['pull'], muscle:'Back',      kit:'Bodyweight', type:'reps',   name:'Chin-up'},
{id:'bk_mc_assisted',   splits:['pull'], muscle:'Back',      kit:'Machine',    type:'weight', name:'Assisted pull-up'},
{id:'bk_cb_seatedrow',  splits:['pull'], muscle:'Back',      kit:'Cable',      type:'weight', name:'Seated cable row', aka:['Seated Row']},
{id:'bk_cb_singlerow',  splits:['pull'], muscle:'Back',      kit:'Cable',      type:'weight', name:'Single arm cable low row', aka:['NH Single Alternate Arm Low Row']},
{id:'bk_mc_chestsupp',  splits:['pull'], muscle:'Back',      kit:'Machine',    type:'weight', name:'Chest supported row'},
{id:'bk_mc_highrow',    splits:['pull'], muscle:'Back',      kit:'Machine',    type:'weight', name:'Machine high row'},
{id:'bk_mc_lowrow',     splits:['pull'], muscle:'Back',      kit:'Machine',    type:'weight', name:'Machine low row'},
{id:'bk_bb_bentrow',    splits:['pull'], muscle:'Back',      kit:'Barbell',    type:'weight', name:'Barbell bent over row'},
{id:'bk_bb_pendlay',    splits:['pull'], muscle:'Back',      kit:'Barbell',    type:'weight', name:'Pendlay row'},
{id:'bk_db_singlerow',  splits:['pull'], muscle:'Back',      kit:'Dumbbell',   type:'weight', name:'Single arm dumbbell row'},
{id:'bk_bb_tbar',       splits:['pull'], muscle:'Back',      kit:'Barbell',    type:'weight', name:'T-bar row'},
{id:'bk_lm_row',        splits:['pull'], muscle:'Back',      kit:'Barbell',    type:'weight', name:'Landmine row'},
{id:'bk_bw_inverted',   splits:['pull'], muscle:'Back',      kit:'Bodyweight', type:'reps',   name:'Inverted row'},
{id:'bk_bb_rackpull',   splits:['pull','lower'], muscle:'Back',      kit:'Barbell',    type:'weight', name:'Rack pull'},
{id:'bk_bb_shrug',      splits:['pull'], muscle:'Traps',     kit:'Barbell',    type:'weight', name:'Barbell shrug'},
{id:'bk_db_shrug',      splits:['pull'], muscle:'Traps',     kit:'Dumbbell',   type:'weight', name:'Dumbbell shrug'},

/* ---------------- PULL — rear delts ---------------- */
{id:'rd_mc_reverse',    splits:['pull'], muscle:'Rear delts',kit:'Machine',    type:'weight', name:'Reverse pec deck'},
{id:'rd_cb_facepull',   splits:['pull'], muscle:'Rear delts',kit:'Cable',      type:'weight', name:'Cable face pull'},
{id:'rd_db_fly',        splits:['pull'], muscle:'Rear delts',kit:'Dumbbell',   type:'weight', name:'Dumbbell rear delt fly'},
{id:'rd_db_bentfly',    splits:['pull'], muscle:'Rear delts',kit:'Dumbbell',   type:'weight', name:'Bent over reverse fly'},

/* ---------------- PULL — biceps ---------------- */
{id:'bi_bb_curl',       splits:['pull'], muscle:'Biceps',    kit:'Barbell',    type:'weight', name:'Barbell curl'},
{id:'bi_ez_curl',       splits:['pull'], muscle:'Biceps',    kit:'Barbell',    type:'weight', name:'EZ bar curl'},
{id:'bi_db_curl',       splits:['pull'], muscle:'Biceps',    kit:'Dumbbell',   type:'weight', name:'Dumbbell curl'},
{id:'bi_db_hammer',     splits:['pull'], muscle:'Biceps',    kit:'Dumbbell',   type:'weight', name:'Hammer curl'},
{id:'bi_db_incline',    splits:['pull'], muscle:'Biceps',    kit:'Dumbbell',   type:'weight', name:'Incline dumbbell curl'},
{id:'bi_cb_curl',       splits:['pull'], muscle:'Biceps',    kit:'Cable',      type:'weight', name:'Behind body cable curl', aka:['NH Behind Body D-Handle Cable Curls']},
{id:'bi_cb_rope',       splits:['pull'], muscle:'Biceps',    kit:'Cable',      type:'weight', name:'Cable rope hammer curl'},
{id:'bi_mc_preacher',   splits:['pull'], muscle:'Biceps',    kit:'Machine',    type:'weight', name:'Preacher curl'},
{id:'bi_mc_curl',       splits:['pull'], muscle:'Biceps',    kit:'Machine',    type:'weight', name:'Machine curl'},
{id:'bi_db_concentr',   splits:['pull'], muscle:'Biceps',    kit:'Dumbbell',   type:'weight', name:'Concentration curl'},
{id:'bi_bb_reverse',    splits:['pull'], muscle:'Forearms',  kit:'Barbell',    type:'weight', name:'Reverse curl'},

/* ---------------- LOWER — quads ---------------- */
{id:'lo_bb_backsquat',  splits:['lower'],muscle:'Quads',     kit:'Barbell',    type:'weight', name:'Barbell back squat'},
{id:'lo_bb_frontsquat', splits:['lower'],muscle:'Quads',     kit:'Barbell',    type:'weight', name:'Barbell front squat'},
{id:'lo_sm_squat',      splits:['lower'],muscle:'Quads',     kit:'Smith',      type:'weight', name:'Smith machine squat'},
{id:'lo_mc_hacksquat',  splits:['lower'],muscle:'Quads',     kit:'Machine',    type:'weight', name:'Hack squat'},
{id:'lo_mc_pendulum',   splits:['lower'],muscle:'Quads',     kit:'Machine',    type:'weight', name:'Pendulum squat'},
{id:'lo_mc_beltsquat',  splits:['lower'],muscle:'Quads',     kit:'Machine',    type:'weight', name:'Belt squat'},
{id:'lo_mc_legpress',   splits:['lower'],muscle:'Quads',     kit:'Machine',    type:'weight', name:'Angled leg press', aka:['NH Angled Leg Press']},
{id:'lo_mc_legext',     splits:['lower'],muscle:'Quads',     kit:'Machine',    type:'weight', name:'Seated leg extension', aka:['NH Seated Leg Extension']},
{id:'lo_kb_goblet',     splits:['lower'],muscle:'Quads',     kit:'Kettlebell', type:'weight', name:'Goblet squat', aka:['Kettlebell Goblet Squat']},
{id:'lo_sm_bulgarian',  splits:['lower'],muscle:'Quads',     kit:'Smith',      type:'weight', name:'Bulgarian split squat', aka:['Smith Machine Bulgarian Split Squats']},
{id:'lo_db_splitsquat', splits:['lower'],muscle:'Quads',     kit:'Dumbbell',   type:'weight', name:'Dumbbell split squat'},
{id:'lo_db_walklunge',  splits:['lower'],muscle:'Quads',     kit:'Dumbbell',   type:'weight', name:'Walking lunge'},
{id:'lo_db_revlunge',   splits:['lower'],muscle:'Quads',     kit:'Dumbbell',   type:'weight', name:'Reverse lunge'},
{id:'lo_db_stepup',     splits:['lower'],muscle:'Quads',     kit:'Dumbbell',   type:'weight', name:'Step up'},
{id:'lo_bw_sissy',      splits:['lower'],muscle:'Quads',     kit:'Bodyweight', type:'reps',   name:'Sissy squat'},

/* ---------------- LOWER — hamstrings & glutes ---------------- */
{id:'lo_bb_rdl',        splits:['lower','pull'],muscle:'Hamstrings',kit:'Barbell',    type:'weight', name:'Romanian deadlift'},
{id:'lo_bb_sldl',       splits:['lower','pull'],muscle:'Hamstrings',kit:'Barbell',    type:'weight', name:'Straight leg deadlift', aka:['Barbell Straight Leg Deadlift']},
{id:'lo_bb_deadlift',   splits:['lower','pull'],muscle:'Hamstrings',kit:'Barbell',    type:'weight', name:'Conventional deadlift'},
{id:'lo_bb_sumo',       splits:['lower','pull'],muscle:'Hamstrings',kit:'Barbell',    type:'weight', name:'Sumo deadlift'},
{id:'lo_bb_trapbar',    splits:['lower','pull'],muscle:'Hamstrings',kit:'Barbell',    type:'weight', name:'Trap bar deadlift'},
{id:'lo_mc_seatedcurl', splits:['lower'],muscle:'Hamstrings',kit:'Machine',    type:'weight', name:'Seated leg curl'},
{id:'lo_mc_lyingcurl',  splits:['lower'],muscle:'Hamstrings',kit:'Machine',    type:'weight', name:'Lying leg curl'},
{id:'lo_mc_standcurl',  splits:['lower'],muscle:'Hamstrings',kit:'Machine',    type:'weight', name:'Standing single leg curl'},
{id:'lo_bw_nordic',     splits:['lower'],muscle:'Hamstrings',kit:'Bodyweight', type:'reps',   name:'Nordic curl'},
{id:'lo_bb_hipthrust',  splits:['lower'],muscle:'Glutes',    kit:'Barbell',    type:'weight', name:'Barbell hip thrust'},
{id:'lo_mc_hipthrust',  splits:['lower'],muscle:'Glutes',    kit:'Machine',    type:'weight', name:'Machine hip thrust'},
{id:'lo_bw_glutebridge',splits:['lower'],muscle:'Glutes',    kit:'Bodyweight', type:'reps',   name:'Glute bridge'},
{id:'lo_cb_kickback',   splits:['lower'],muscle:'Glutes',    kit:'Cable',      type:'weight', name:'Cable glute kickback'},
{id:'lo_bw_backext',    splits:['lower','pull'],muscle:'Lower back',kit:'Bodyweight', type:'reps',   name:'Roman chair back extension', aka:['Hyperextension Roman Chair Back Extension']},
{id:'lo_bb_goodmorning',splits:['lower','pull'],muscle:'Lower back',kit:'Barbell',    type:'weight', name:'Good morning'},

/* ---------------- LOWER — hips & calves ---------------- */
{id:'lo_cb_abduction',  splits:['lower'],muscle:'Hips',      kit:'Cable',      type:'weight', name:'Cable hip abduction', aka:['Cable Hip Abduction']},
{id:'lo_mc_abduction',  splits:['lower'],muscle:'Hips',      kit:'Machine',    type:'weight', name:'Seated hip abduction'},
{id:'lo_mc_adduction',  splits:['lower'],muscle:'Hips',      kit:'Machine',    type:'weight', name:'Seated hip adduction', aka:['Machine Seated Hip Adduction']},
{id:'lo_mc_standcalf',  splits:['lower'],muscle:'Calves',    kit:'Machine',    type:'weight', name:'Standing calf raise'},
{id:'lo_mc_seatcalf',   splits:['lower'],muscle:'Calves',    kit:'Machine',    type:'weight', name:'Seated calf raise'},
{id:'lo_mc_presscalf',  splits:['lower'],muscle:'Calves',    kit:'Machine',    type:'weight', name:'Leg press calf raise'},
{id:'lo_bw_singlecalf', splits:['lower'],muscle:'Calves',    kit:'Bodyweight', type:'reps',   name:'Single leg calf raise'},

/* ---------------- CORE ---------------- */
{id:'co_bw_hangleg',    splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'reps',   name:'Hanging leg raise', aka:['Hanging Leg Raise']},
{id:'co_bw_hangknee',   splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'reps',   name:'Hanging knee raise'},
{id:'co_bw_captains',   splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'reps',   name:"Captain's chair leg raise"},
{id:'co_bw_toestobar',  splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'reps',   name:'Toes to bar'},
{id:'co_bw_deadbug',    splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'reps',   name:'Dead bug'},
{id:'co_bw_sb_deadbug', splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'reps',   name:'Stability ball dead bug', aka:['Stability Ball Dead Bug']},
{id:'co_bw_plank',      splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'time',   name:'Plank'},
{id:'co_bw_sideplank',  splits:['core'], muscle:'Obliques',  kit:'Bodyweight', type:'time',   name:'Side plank'},
{id:'co_bw_hollow',     splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'time',   name:'Hollow body hold'},
{id:'co_bw_abwheel',    splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'reps',   name:'Ab wheel rollout'},
{id:'co_cb_crunch',     splits:['core'], muscle:'Abs',       kit:'Cable',      type:'weight', name:'Cable crunch'},
{id:'co_mc_crunch',     splits:['core'], muscle:'Abs',       kit:'Machine',    type:'weight', name:'Machine crunch'},
{id:'co_bw_situp',      splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'reps',   name:'Sit-up'},
{id:'co_bw_crunch',     splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'reps',   name:'Crunch'},
{id:'co_bw_vup',        splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'reps',   name:'V-up'},
{id:'co_bw_bicycle',    splits:['core'], muscle:'Obliques',  kit:'Bodyweight', type:'reps',   name:'Bicycle crunch'},
{id:'co_bw_russian',    splits:['core'], muscle:'Obliques',  kit:'Bodyweight', type:'reps',   name:'Russian twist'},
{id:'co_bw_mountain',   splits:['core'], muscle:'Abs',       kit:'Bodyweight', type:'reps',   name:'Mountain climber'},
{id:'co_cb_pallof',     splits:['core'], muscle:'Obliques',  kit:'Cable',      type:'weight', name:'Pallof press'},
{id:'co_cb_woodchop',   splits:['core'], muscle:'Obliques',  kit:'Cable',      type:'weight', name:'Cable wood chop'},
{id:'co_bw_birddog',    splits:['core'], muscle:'Lower back',kit:'Bodyweight', type:'reps',   name:'Bird dog'},
{id:'co_db_farmers',    splits:['core','conditioning'], muscle:'Full body', kit:'Dumbbell',   type:'time',   name:"Farmer's carry"},

/* ---------------- CONDITIONING (for HIIT and circuits) ---------------- */
{id:'cn_kb_swing',      splits:['conditioning','lower','pull'], muscle:'Full body', kit:'Kettlebell', type:'weight', name:'Kettlebell swing'},
{id:'cn_bw_burpee',     splits:['conditioning','push'], muscle:'Full body', kit:'Bodyweight', type:'reps',   name:'Burpee'},
{id:'cn_bw_boxjump',    splits:['conditioning','lower'], muscle:'Full body', kit:'Bodyweight', type:'reps',   name:'Box jump'},
{id:'cn_bw_jumprope',   splits:['conditioning'], muscle:'Full body', kit:'Bodyweight', type:'time',   name:'Skipping'},
{id:'cn_mc_assault',    splits:['conditioning'], muscle:'Full body', kit:'Machine',    type:'time',   name:'Assault bike'},
{id:'cn_mc_rower',      splits:['conditioning','pull'], muscle:'Full body', kit:'Machine',    type:'time',   name:'Rowing machine'},
{id:'cn_mc_skierg',     splits:['conditioning'], muscle:'Full body', kit:'Machine',    type:'time',   name:'Ski erg'},
{id:'cn_ot_battlerope', splits:['conditioning'], muscle:'Full body', kit:'Other',      type:'time',   name:'Battle ropes'},
{id:'cn_ot_sledpush',   splits:['conditioning','lower'], muscle:'Full body', kit:'Other',      type:'weight', name:'Sled push'},
{id:'cn_ot_wallball',   splits:['conditioning','lower'], muscle:'Full body', kit:'Other',      type:'weight', name:'Wall ball'},

];

const LIBRARY_SPLITS = [
  {key:'push',         label:'Push'},
  {key:'pull',         label:'Pull'},
  {key:'lower',        label:'Lower'},
  {key:'core',         label:'Core'},
  {key:'conditioning', label:'Conditioning'},
];
