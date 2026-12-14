/* متابعتي: training. Plans (made here or written by Claude into the data repo), the workout in progress, the exercise library and saved workouts.
   Loaded before app.js, which calls MTGym(api) and hands it the shared helpers. */
window.MTGym = function (A) {
  "use strict";
  var t = A.t, esc = A.esc, svg = A.svg, nf = A.nf, LS = A.LS;

  var STR = {
    ar: {
      g_today: "اللي عليك النهارده", g_start: "ابدأ التمرين", g_resume: "كمّل التمرين", g_running: "تمرين شغال", g_started: "بدأ {t}، خلصت {n} مجموعة",
      g_noplan_h: "مفيش خطة لسه", g_noplan_p: "اعمل خطة من هنا، أو اطلب من Claude يكتبها لك وهتظهر هنا لوحدها.", g_newplan: "خطة جديدة", g_pickplan: "اختار الخطة اللي شغال عليها",
      g_last: "آخر تمرين", g_nolast: "لسه ما سجلتش تمارين هنا. أول تمرين تخلصه هيظهر بأرقامه.", g_min: "{n} دقيقة", g_sets_n: "{n} مجموعة", g_vol: "حجم {n} كجم",
      g_lib: "مكتبة التمارين", g_lib_sub: "{n} تمرين بالعربي والإنجليزي", g_plans: "خططي", g_plans_sub: "اعمل وعدّل وامسح الخطط",
      g_day_n: "يوم {n}", g_ex_of: "{d}، تمرين {i} من {n}", g_close: "اقفل التمرين", g_reps: "العدات", g_kg: "الوزن كجم", g_set_done: "خلصت المجموعة {n}", g_set_reps: "عدات المجموعة {n}", g_set_kg: "وزن المجموعة {n}",
      g_addset: "زوّد مجموعة", g_rmset: "شيل مجموعة", g_k: "{n} سعر اتحرقوا في التمرين (من الساعة)", g_k_part: "{n} سعر لحد دلوقتي، الرقم هيتأكد بعد ساعة من آخر التمرين", g_k_wait: "السعرات هتظهر هنا بعد المزامنة الجاية", g_k_none: "مفيش سعرات متسجلة من الساعة في وقت التمرين ده، غالبًا ماكنتش لابسها", g_k_miss: "السعرات مش متاحة: المزامنة ما حصلتش في خلال 24 ساعة من التمرين", g_in_en: "بالإنجليزي", g_in_de: "بالألماني", g_rmdrop: "شيل دروب", g_rest: "راحة", g_rest30: "زوّد 30 ثانية", g_skip: "تخطي", g_prev: "التمرين اللي قبله", g_next: "التمرين اللي بعده", g_finish: "خلّص التمرين",
      g_lasttime: "المرة اللي فاتت", g_never: "أول مرة تعمل التمرين ده", g_vs_best: "الحجم مقارنة بأعلى مرة", g_addex: "زوّد تمرين", g_rmex: "شيل التمرين ده", g_watch: "شوف الحركة", g_novideo: "فيديو الحركة لسه ما اتضافش.",
      g_done_h: "خلصت التمرين", g_dur: "المدة", g_sets: "المجموعات", g_volume: "الحجم", g_save: "احفظ التمرين", g_back_live: "ارجع للتمرين", g_discard: "الغي التمرين من غير حفظ", g_sure: "دوس تاني للتأكيد", g_nosets: "مفيش مجموعات متسجلة لسه.", g_hw: "اكتبه في Health", g_ss: "سوبر سيت", g_ss_link: "سوبر سيت مع اللي بعدها", g_ss_now: "سوبر سيت: {n}", g_ss_note: "مفيش راحة بين تمارين السوبر سيت. الراحة بعد آخر تمرين فيه.", g_ss_next: "بعدها على طول: {n}", g_drop: "دروب", g_add_drop: "زوّد دروب سيت للمجموعة {n}", g_rm_drop: "شيل الدروب", g_drops_t: "دروب في آخر مجموعة", g_drop_reps: "عدّات الدروب {n}", g_drop_kg: "وزن الدروب {n}", g_drop_done: "خلّص الدروب {n}", g_hw_note: "سيبه مقفول لو الساعة سجّلت التمرين، عشان ميتكتبش مرتين.", g_h_wait: "مستني يتبعت لـ Health", g_h_queued: "اتبعت لـ Health", g_h_unsure: "مش متأكد إنه وصل Health. بص في Health الأول.", g_h_arrived: "وصل خلاص", g_h_again: "ابعته تاني",
      g_search: "دوّر على تمرين", g_all: "الكل", g_pick_for: "اختار تمرين لـ {d}", g_results: "{n} تمرين", g_none: "مفيش تمارين بالبحث ده.",
      g_active: "النشطة", g_days_n: "{n} أيام", g_ex_n: "{n} تمرين", g_pname: "اسم الخطة", g_dname: "اسم اليوم", g_setactive: "خليها الخطة النشطة", g_isactive: "دي الخطة النشطة",
      g_addday: "زوّد يوم", g_delplan: "امسح الخطة", g_dupplan: "اعمل نسخة", g_copy: "{n} (نسخة)", g_delday: "امسح اليوم", g_noitems: "اليوم ده لسه فاضي. زوّد تمارين من المكتبة.",
      g_set_count: "مجموعات", g_reps_t: "عدات", g_kg_t: "وزن", g_rest_t: "راحة", g_up: "طلّع لفوق", g_down: "نزّل لتحت", g_remove: "شيل", g_sec: "{n} ث", g_newplan_name: "خطة جديدة", g_newday_name: "يوم {n}",
      g_primary: "العضلة الأساسية", g_secondary: "عضلات مساعدة", g_equip: "الأداة", g_from: "من {p}",
      m_chest: "صدر", m_back: "ضهر", m_shoulders: "كتف", m_biceps: "باي", m_triceps: "تراي", m_legs: "رجل", m_core: "بطن", m_full: "الجسم كله",
      e_bar: "بار", e_db: "دمبل", e_cable: "كابل", e_machine: "أجهزة", e_body: "وزن الجسم", e_other: "تاني",
      Back: "ضهر", Biceps: "باي", Calves: "سمانة", Chest: "صدر", Core: "بطن", Forearms: "سواعد", FrontDelts: "كتف أمامي", FullBody: "الجسم كله", Glutes: "أرداف", Hamstrings: "خلفية", Lats: "لاتس", LowerAbs: "بطن سفلية", LowerBack: "أسفل الضهر", Obliques: "جوانب البطن", Quadriceps: "أمامية", RearDelts: "كتف خلفي", Shoulders: "كتف", Traps: "ترابيس", Triceps: "تراي", UpperAbs: "بطن علوية",
      "Ab Wheel": "عجلة بطن", Barbell: "بار", Bodyweight: "وزن الجسم", "Cable Machine": "كابل", "Decline Bench": "بنش منخفض", Dumbbell: "دمبل", "EZ Bar": "بار مكسور", "GHD Machine": "جهاز GHD", "Hyperextension Bench": "بنش هايبر", Kettlebell: "كيتلبل", Machine: "جهاز", "Medicine Ball": "كرة طبية", "Pull-up Bar": "بار عقلة", "Smith Machine": "سميث", "Weight Plate": "طارة", "Wrist Roller": "رول معصم"
    },
    en: {
      g_today: "Up next today", g_start: "Start workout", g_resume: "Resume workout", g_running: "Workout in progress", g_started: "Started {t}, {n} sets done",
      g_noplan_h: "No plan yet", g_noplan_p: "Make a plan here, or ask Claude to write one and it will show up here.", g_newplan: "New plan", g_pickplan: "Choose the plan you are following",
      g_last: "Last workout", g_nolast: "No workouts logged here yet. Your first finished workout will show up with its numbers.", g_min: "{n} min", g_sets_n: "{n} sets", g_vol: "volume {n} kg",
      g_lib: "Exercise library", g_lib_sub: "{n} exercises in Arabic and English", g_plans: "My plans", g_plans_sub: "Make, edit and delete plans",
      g_day_n: "Day {n}", g_ex_of: "{d}, exercise {i} of {n}", g_close: "Close workout", g_reps: "Reps", g_kg: "Weight kg", g_set_done: "Set {n} done", g_set_reps: "Reps for set {n}", g_set_kg: "Weight for set {n}",
      g_addset: "Add a set", g_rmset: "Remove set", g_k: "{n} kcal burned during the workout (from the watch)", g_k_part: "{n} kcal so far, final an hour after the workout ends", g_k_wait: "Calories show up here after the next sync", g_k_none: "No calories were recorded by the watch during this workout, you were probably not wearing it", g_k_miss: "Calories unavailable: no sync within 24 hours of the workout", g_in_en: "In English", g_in_de: "In German", g_rmdrop: "Remove drop", g_rest: "Rest", g_rest30: "Add 30 seconds", g_skip: "Skip", g_prev: "Previous exercise", g_next: "Next exercise", g_finish: "Finish workout",
      g_lasttime: "Last time", g_never: "First time doing this one", g_vs_best: "Volume compared with your best", g_addex: "Add exercise", g_rmex: "Remove this exercise", g_watch: "Watch how", g_novideo: "No demo video added yet.",
      g_done_h: "Workout finished", g_dur: "Duration", g_sets: "Sets", g_volume: "Volume", g_save: "Save workout", g_back_live: "Back to the workout", g_discard: "Discard workout without saving", g_sure: "Tap again to confirm", g_nosets: "No sets logged yet.", g_hw: "Write it to Health", g_ss: "Superset", g_ss_link: "Superset with the next one", g_ss_now: "Superset: {n}", g_ss_note: "No rest between superset exercises. Rest comes after the last one.", g_ss_next: "Straight after: {n}", g_drop: "Drop", g_add_drop: "Add a drop set to set {n}", g_rm_drop: "Remove drop", g_drops_t: "Drops on the last set", g_drop_reps: "Drop {n} reps", g_drop_kg: "Drop {n} weight", g_drop_done: "Finish drop {n}", g_hw_note: "Leave it off if your watch recorded the workout, so it is not logged twice.", g_h_wait: "Waiting to go to Health", g_h_queued: "Sent to Health", g_h_unsure: "Not sure it reached Health. Check Health first.", g_h_arrived: "It arrived", g_h_again: "Send it again",
      g_search: "Search exercises", g_all: "All", g_pick_for: "Pick an exercise for {d}", g_results: "{n} exercises", g_none: "No exercises match.",
      g_active: "Active", g_days_n: "{n} days", g_ex_n: "{n} exercises", g_pname: "Plan name", g_dname: "Day name", g_setactive: "Make this the active plan", g_isactive: "This is the active plan",
      g_addday: "Add a day", g_delplan: "Delete plan", g_dupplan: "Duplicate", g_copy: "{n} (copy)", g_delday: "Delete day", g_noitems: "This day is empty. Add exercises from the library.",
      g_set_count: "Sets", g_reps_t: "Reps", g_kg_t: "Weight", g_rest_t: "Rest", g_up: "Move up", g_down: "Move down", g_remove: "Remove", g_sec: "{n}s", g_newplan_name: "New plan", g_newday_name: "Day {n}",
      g_primary: "Main muscle", g_secondary: "Also works", g_equip: "Equipment", g_from: "from {p}",
      m_chest: "Chest", m_back: "Back", m_shoulders: "Shoulders", m_biceps: "Biceps", m_triceps: "Triceps", m_legs: "Legs", m_core: "Core", m_full: "Full body",
      e_bar: "Barbell", e_db: "Dumbbell", e_cable: "Cable", e_machine: "Machines", e_body: "Bodyweight", e_other: "Other",
      FrontDelts: "Front delts", FullBody: "Full body", LowerAbs: "Lower abs", LowerBack: "Lower back", RearDelts: "Rear delts", UpperAbs: "Upper abs"
    }
  };
  var ICONS = {
    play: '<path d="M8 5.5v13l11-6.5z"/>', list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
    book: '<path d="M5 4.5h10.5A3.5 3.5 0 0 1 19 8v11.5H8.5A3.5 3.5 0 0 1 5 16z"/><path d="M5 16a3.5 3.5 0 0 1 3.5-3.5H19"/>',
    up: '<path d="M6 15l6-6 6 6"/>', down: '<path d="M6 9l6 6 6-6"/>', minus: '<path d="M5 12h14"/>', trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>', drop: '<path d="M12 4v14M6 12l6 6 6-6"/>',
    flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .2 1.8 1 2.8 2 3.2C11 9 11.5 6 12 3z"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10.5l5-3v9l-5-3"/>'
  };
  var GROUPS = [["chest", ["Chest"]], ["back", ["Back", "Lats", "LowerBack", "Traps"]], ["shoulders", ["Shoulders", "FrontDelts", "RearDelts"]], ["biceps", ["Biceps", "Forearms"]], ["triceps", ["Triceps"]], ["legs", ["Quadriceps", "Hamstrings", "Glutes", "Calves"]], ["core", ["Core", "UpperAbs", "LowerAbs", "Obliques"]], ["full", ["FullBody"]]];
  var EQUIP = [["bar", ["Barbell", "EZ Bar"]], ["db", ["Dumbbell"]], ["cable", ["Cable Machine"]], ["machine", ["Machine", "Smith Machine", "GHD Machine", "Hyperextension Bench"]], ["body", ["Bodyweight", "Pull-up Bar", "Ab Wheel", "Decline Bench"]], ["other", ["Kettlebell", "Weight Plate", "Medicine Ball", "Wrist Roller"]]];
  var RESTS = [45, 60, 90, 120, 150, 180, 240];

  /* ---------- state ---------- */
  var lib = null, libWait = null;
  var plans = LS.get("mt.gym.plans", null) || { updatedAt: 0, active: null, plans: [] };
  var sess = LS.get("mt.gym.sessions", []);
  var live = LS.get("mt.gym.live", null);
  var hWant = !!LS.get("mt.gym.hwant", false);
  var pickDay = null, editPlan = null, editDay = null, exId = null, pickFor = null, libBack = "gym", sure = "", q = "", fGroup = "", fEquip = "", restTimer = 0;

  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function lbl(k) { var v = t(k); return v === k && S().lang === "ar" ? k : v; }
  function S() { return A.S; }
  function view() { return A.getView(); }
  function loadLib() {
    if (lib) { return Promise.resolve(lib); }
    if (!libWait) {
      libWait = fetch("exercises.json").then(function (r) { return r.json(); }).then(function (j) {
        lib = { items: j.items, by: {} }; j.items.forEach(function (x) { lib.by[x.id] = x; }); A.softRender(); return lib;
      }).catch(function () { libWait = null; return null; });
    }
    return libWait;
  }
  function ex(id) { return (lib && lib.by[id]) || null; }
  function exName(id) { var x = ex(id); return x ? (S().lang === "ar" ? x.ar : x.en) : id; }
  /* plan and day names: an optional name for the other language (name_en / name_ar) is used when the app is in that language */
  function nm(o) { if (!o) { return ""; } var l = S().lang; return (l === "en" && o.name_en) || (l === "ar" && o.name_ar) || o.name || ""; }
  /* renaming changes the name for the language the app is in now; the other language keeps its own name */
  function setNm(o, v) { v = v.slice(0, 60); if (S().lang === "en" && o.name_en) { o.name_en = v; } else if (S().lang === "ar" && o.name_ar) { o.name_ar = v; } else { o.name = v; } }
  function dayOfIds(pid, did) { var p = plan(pid); return p ? dayOf(p, did) : null; }
  function liveDay(w) { return nm(dayOfIds(w.plan, w.day)) || (S().lang === "en" && w.dayNameEn) || w.dayName || ""; }
  function exAlt(id) { var x = ex(id); return x ? (S().lang === "ar" ? x.en : x.ar) : ""; }
  function plan(id) { return plans.plans.filter(function (p) { return p.id === id; })[0] || null; }
  function activePlan() { return plan(plans.active) || null; }
  function dayOf(p, id) { return p ? p.days.filter(function (d) { return d.id === id; })[0] || null : null; }
  function firstNum(s) { var m = String(s == null ? "" : s).match(/\d+(\.\d+)?/); return m ? Number(m[0]) : null; }
  function vol(sets) { return sets.reduce(function (a, s) { return a + (Number(s.reps) || 0) * (Number(s.kg) || 0) + (s.drops ? vol(s.drops) : 0); }, 0); }
  function r25(n) { return Math.round(n / 2.5) * 2.5; }
  /* A superset is a run of exercises where each one is linked to the next ("link": true). */
  function grp(items, i) { var a = i, b = i; while (a > 0 && items[a - 1].link) { a--; } while (b < items.length - 1 && items[b].link) { b++; } return { a: a, b: b }; }
  function finished(s) { return s.done && (!s.drops || s.drops.every(function (d) { return d.done; })); }
  function sep() { return S().lang === "ar" ? "، " : ", "; }
  function kgU() { return S().lang === "ar" ? "كجم" : "kg"; }
  function target(it) { return '<span dir="ltr">' + esc(it.sets + " × " + (it.reps || "")) + "</span>" + (it.kg ? sep() + '<span dir="ltr">' + esc(it.kg) + "</span> " + kgU() : "") + (it.drops ? sep() + t("g_drop") + ' <span dir="ltr">×' + it.drops + "</span>" : ""); }
  function clock(ms) { var d = new Date(ms); return (d.getHours() < 10 ? "0" : "") + d.getHours() + ":" + (d.getMinutes() < 10 ? "0" : "") + d.getMinutes(); }

  /* calories of a workout = the Active Energy the phone recorded minute by minute between its start and end (from the Apple Watch, or the phone itself).
     The sync file carries the last 24 hours grouped by minute; the number is final once the sync ran an hour after the workout ended. */
  function kLine(s) {
    if (s.kcal == null) { return s.kcalMiss ? '<p class="note">' + t("g_k_miss") + "</p>" : (s.end && Date.now() - s.end < 864e5 ? '<p class="note">' + t("g_k_wait") + "</p>" : ""); }
    if (s.kcalNone) { return '<p class="note warn">' + t("g_k_none") + "</p>"; }
    return '<p class="note num">' + svg("flame", 15, 2) + "&nbsp;" + t(s.kcalFinal ? "g_k" : "g_k_part", { n: nf(s.kcal) }) + "</p>";
  }
  function onMinutes(mins, fileAt) {
    if (!mins || !mins.length || !fileAt) { return; }
    var from = fileAt - 864e5 + 60000, changed = false;
    sess.forEach(function (s) {
      if (!s.start || !s.end || s.kcalFinal || s.kcalMiss) { return; }
      if (s.end > fileAt) { return; }
      if (s.start < from) { if (s.kcal == null) { s.kcalMiss = true; changed = true; pushSession(s); } return; }
      var a = Math.floor(s.start / 60000) * 60000, sum = 0, n = 0;
      mins.forEach(function (m) { if (m.t >= a && m.t < s.end) { sum += m.k; n++; } });
      var fin = fileAt - s.end >= 3600000, k = Math.round(sum);
      if (!fin && (!n || sum < 1)) { return; }
      if (s.kcal === k && !!s.kcalFinal === fin) { return; }
      s.kcal = k; s.kcalAt = fileAt; if (fin) { s.kcalFinal = true; } if (!n || sum < 1) { s.kcalNone = fin; } else { delete s.kcalNone; }
      changed = true; pushSession(s);
    });
    if (changed) { saveSessions(); A.softRender(); }
  }
  function hLine(s) {
    var st = s.health && s.health.state; if (!st) { return ""; }
    if (st === "unsure") { return '<p class="note warn">' + t("g_h_unsure") + '</p><div class="minis"><button type="button" class="btn ghost press" data-act="g-hok" data-id="' + s.id + '">' + t("g_h_arrived") + '</button><button type="button" class="btn ghost press" data-act="g-hagain" data-id="' + s.id + '">' + t("g_h_again") + "</button></div>"; }
    return '<p class="note">' + t(st === "queued" ? "g_h_queued" : "g_h_wait") + "</p>";
  }
  /* Workouts waiting for the phone's Health inbox, oldest first; the app sends one at a time through the same single slot as food. */
  function hList(state) { return sess.filter(function (s) { return s.health && s.health.state === state; }); }
  function hSet(s, state) { s.health = s.health || {}; s.health.state = state; s.health.at = Date.now(); s.synced = false; saveSessions(); pushSession(s); }

  /* ---------- saving and sync (private data repo: app/plans.json, app/workouts/<id>.json) ---------- */
  var planTimer = 0;
  function savePlans() {
    plans.updatedAt = Date.now(); LS.set("mt.gym.plans", plans);
    clearTimeout(planTimer); planTimer = setTimeout(function () { if (A.token()) { A.putJson("app/plans.json", plans, "app: plans").catch(function () {}); } }, 1500);
  }
  function saveLive() { if (live) { LS.set("mt.gym.live", live); } else { LS.del("mt.gym.live"); } }
  function saveSessions() { LS.set("mt.gym.sessions", sess); }
  function pushSession(s) {
    if (!A.token()) { return; }
    A.putJson("app/workouts/" + s.id + ".json", s, "app: workout " + s.id).then(function () { s.synced = true; saveSessions(); }).catch(function () {});
  }
  function sync() {
    if (!A.token()) { return; }
    A.gh("app/plans.json", { raw: true }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (j && Array.isArray(j.plans) && (j.updatedAt || 0) > (plans.updatedAt || 0)) { plans = j; LS.set("mt.gym.plans", plans); A.softRender(); }
      else if (plans.updatedAt && (!j || (j.updatedAt || 0) < plans.updatedAt)) { A.putJson("app/plans.json", plans, "app: plans").catch(function () {}); }
    }).catch(function () {});
    A.gh("app/workouts").then(function (r) { return r.ok ? r.json() : []; }).then(function (list) {
      var have = {}; sess.forEach(function (s) { have[s.id] = 1; });
      var missing = (Array.isArray(list) ? list : []).map(function (e) { return e.name.replace(/\.json$/, ""); }).filter(function (n) { return !have[n]; }).sort().slice(-40);
      return Promise.all(missing.map(function (n) { return A.gh("app/workouts/" + n + ".json", { raw: true }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }));
    }).then(function (got) {
      var added = (got || []).filter(function (s) { return s && s.id && s.start; });
      if (added.length) { added.forEach(function (s) { s.synced = true; sess.push(s); }); sess.sort(function (a, b) { return a.start - b.start; }); saveSessions(); A.softRender(); }
      sess.forEach(function (s) { if (!s.synced) { pushSession(s); } });
    }).catch(function () {});
  }

  /* ---------- history ---------- */
  function lastSets(exid, before) {
    for (var i = sess.length - 1; i >= 0; i--) {
      if (before && sess[i].id === before) { continue; }
      var it = sess[i].items.filter(function (x) { return x.ex === exid && x.sets.length; })[0];
      if (it) { return it.sets; }
    }
    return null;
  }
  function bestVol(exid) { var b = 0; sess.forEach(function (s) { s.items.forEach(function (x) { if (x.ex === exid) { b = Math.max(b, vol(x.sets)); } }); }); return b; }
  function nextDay(p) {
    if (!p || !p.days.length) { return null; }
    if (pickDay && dayOf(p, pickDay)) { return dayOf(p, pickDay); }
    for (var i = sess.length - 1; i >= 0; i--) {
      if (sess[i].plan === p.id) { var k = p.days.map(function (d) { return d.id; }).indexOf(sess[i].day); return p.days[k < 0 ? 0 : (k + 1) % p.days.length]; }
    }
    return p.days[0];
  }
  function setsSummary(sets) {
    if (!sets || !sets.length) { return ""; }
    var same = sets.every(function (s) { return s.reps === sets[0].reps && s.kg === sets[0].kg && !(s.drops && s.drops.length); });
    if (same) { return sets.length + " × " + sets[0].reps + (sets[0].kg ? ", " + sets[0].kg + " kg" : ""); }
    return sets.map(function (s) { return s.reps + (s.kg ? "×" + s.kg : "") + (s.drops || []).map(function (d) { return " ↓" + d.reps + (d.kg ? "×" + d.kg : ""); }).join(""); }).join(", ");
  }

  /* ---------- views ---------- */
  function back(to, label) { return '<button type="button" class="circ g press bk" aria-label="' + esc(label || t("back")) + '" data-go="' + to + '">' + svg("back", 20, 2.4) + "</button>"; }
  function rowLink(act, title, sub, icon, extra) {
    return '<li><button type="button" class="rowbtn press" data-act="' + act + '"' + (extra || "") + '><span class="gl"><span class="gi">' + svg(icon, 20, 2) + '</span><span><strong>' + esc(title) + "</strong>" + (sub ? '<br><span class="note">' + esc(sub) + "</span>" : "") + '</span></span><span class="chev">' + svg("back", 18, 2.4) + "</span></button></li>";
  }
  function mainView() {
    loadLib();
    var dateStr = new Date().toLocaleDateString(A.locale(), { weekday: "long", day: "numeric", month: "long" });
    var h = A.head(dateStr, t("tab_gym")), body = "";
    if (live) {
      var done = 0; live.items.forEach(function (i) { i.sets.forEach(function (s) { if (s.done) { done++; } }); });
      body += '<section class="card hero g"><p class="note">' + t("g_running") + "</p><h2>" + esc(liveDay(live)) + '</h2><p class="sub">' + esc(t("g_started", { t: clock(live.start), n: done })) + '</p><button type="button" class="btn press" data-act="g-resume">' + svg("play", 18, 2.2) + "&nbsp;" + t("g_resume") + "</button></section>";
    } else if (!plans.plans.length) {
      body += '<section class="card hero g"><h2>' + t("g_noplan_h") + '</h2><p class="sub">' + t("g_noplan_p") + '</p><button type="button" class="btn press" data-act="g-newplan">' + t("g_newplan") + "</button></section>";
    } else if (!activePlan()) {
      body += '<section class="card hero g"><h2>' + t("g_pickplan") + '</h2><ul class="list first">' + plans.plans.map(function (p) { return '<li><button type="button" class="rowbtn press" data-act="g-activate" data-id="' + p.id + '"><strong>' + esc(nm(p)) + '</strong><span class="note">' + t("g_days_n", { n: p.days.length }) + "</span></button></li>"; }).join("") + "</ul></section>";
    } else {
      var p = activePlan(), d = nextDay(p);
      var chips = p.days.length > 1 ? '<div class="chips" role="group">' + p.days.map(function (x) { return '<button type="button" class="chipb press" data-act="g-pickday" data-id="' + x.id + '" aria-pressed="' + (d && x.id === d.id) + '">' + esc(nm(x)) + "</button>"; }).join("") + "</div>" : "";
      var items = d && d.items.length ? '<ul class="list first">' + d.items.map(function (it, k) { return '<li class="row"><span>' + (it.link || (k > 0 && d.items[k - 1].link) ? '<span class="ssi" title="' + esc(t("g_ss")) + '">' + svg("link", 14, 2.4) + "</span> " : "") + esc(exName(it.ex)) + '</span><span class="note num">' + target(it) + "</span></li>"; }).join("") + "</ul>" : '<p class="sub">' + t("g_noitems") + "</p>";
      body += '<section class="card hero g"><p class="note">' + esc(t("g_today")) + sep() + esc(nm(p)) + "</p><h2>" + esc(nm(d)) + "</h2>" + chips + items + '<button type="button" class="btn press" data-act="g-start" data-id="' + (d ? d.id : "") + '"' + (d && d.items.length ? "" : " disabled") + ">" + svg("play", 18, 2.2) + "&nbsp;" + t("g_start") + "</button></section>";
    }
    var ls = sess[sess.length - 1];
    if (ls) {
      var sets = 0, v = 0; ls.items.forEach(function (i) { sets += i.sets.length; v += vol(i.sets); });
      body += '<section class="card g"><div class="row" style="min-height:0;align-items:baseline"><h2>' + t("g_last") + '</h2><span class="note">' + esc(new Date(ls.start).toLocaleDateString(A.locale(), { weekday: "short", day: "numeric", month: "short" })) + "</span></div><p><strong>" + esc(liveDay(ls)) + '</strong></p><p class="note num">' + [t("g_min", { n: Math.max(1, Math.round((ls.end - ls.start) / 60000)) }), t("g_sets_n", { n: sets }), t("g_vol", { n: nf(v) })].join(sep()) + "</p>" + kLine(ls) + hLine(ls) + "</section>";
    } else {
      body += '<section class="card g"><h2>' + t("g_last") + '</h2><p class="sub">' + t("g_nolast") + "</p></section>";
    }
    body += '<section class="card g"><ul class="list first">' + rowLink("g-plans", t("g_plans"), t("g_plans_sub"), "list") + rowLink("g-lib", t("g_lib"), lib ? t("g_lib_sub", { n: lib.items.length }) : "", "book") + "</ul></section>";
    return h + body;
  }

  function liveView() {
    if (!live) { return mainView(); }
    loadLib();
    var n = live.items.length, cur = Math.min(live.cur, n - 1), it = live.items[cur];
    var h = A.head(t("g_ex_of", { d: liveDay(live), i: cur + 1, n: n }), it ? exName(it.ex) : "", '<button type="button" class="circ g press" aria-label="' + t("g_close") + '" data-act="g-leave">' + svg("x", 20, 2.4) + "</button>");
    var chips = '<div class="chips" role="group">' + live.items.map(function (x, i) {
      var all = x.sets.length && x.sets.every(function (s) { return s.done; });
      var inSS = x.link || (i > 0 && live.items[i - 1].link);
      return '<button type="button" class="chipb press' + (all ? " done" : "") + (inSS ? " ssc" : "") + '" data-act="g-jump" data-i="' + i + '" aria-pressed="' + (i === cur) + '">' + (all ? svg("check", 14, 3) + " " : inSS ? svg("link", 14, 2.4) + " " : "") + esc(exName(x.ex)) + "</button>";
    }).join("") + "</div>";
    if (!it) { return h + chips; }
    var x = ex(it.ex), last = lastSets(it.ex), unit = S().lang === "ar" ? "كجم" : "kg";
    var top = '<p class="note">' + (x && x.video ? ' <a class="lnk" href="' + esc(x.video) + '" target="_blank" rel="noopener">' + svg("video", 16, 2) + " " + t("g_watch") + "</a>" : "") + "</p>";
    var g = grp(live.items, cur), ssb = "";
    if (g.b > g.a) {
      var names = []; for (var gi = g.a; gi <= g.b; gi++) { names.push(gi === cur ? "<strong>" + esc(exName(live.items[gi].ex)) + "</strong>" : esc(exName(live.items[gi].ex))); }
      ssb = '<section class="card g ssbar"><p>' + svg("link", 16, 2.4) + " " + t("g_ss_now", { n: names.join(" + ") }) + '</p><p class="note">' + (cur < g.b ? esc(t("g_ss_next", { n: exName(live.items[cur + 1].ex) })) : esc(t("g_ss_note"))) + "</p></section>";
    }
    var rows = it.sets.map(function (s, i) {
      var ph = setPh(it, i);
      var drops = (s.drops || []).map(function (dq, j) {
        var dp = dropPh(it, i, j);
        return '<div class="srow drop' + (dq.done ? " ok" : "") + '"><button type="button" class="dx press" data-act="g-rmdrop" data-i="' + i + '" data-j="' + j + '" aria-label="' + esc(t("g_rm_drop")) + '">' + svg("drop", 16, 2.4) + '</button><input class="field num" id="g-dk-' + i + "-" + j + '" data-gset="' + i + '" inputmode="decimal" aria-label="' + esc(t("g_drop_kg", { n: j + 1 })) + '" placeholder="' + esc(dp.kg == null ? "" : dp.kg) + '" value="' + esc(dq.kg == null ? "" : dq.kg) + '"><input class="field num" id="g-dr-' + i + "-" + j + '" data-gset="' + i + '" inputmode="numeric" aria-label="' + esc(t("g_drop_reps", { n: j + 1 })) + '" placeholder="' + esc(dp.reps == null ? "" : dp.reps) + '" value="' + esc(dq.reps == null ? "" : dq.reps) + '"><button type="button" class="ck press" data-act="g-ddone" data-i="' + i + '" data-j="' + j + '" aria-pressed="' + !!dq.done + '" aria-label="' + esc(t("g_drop_done", { n: j + 1 })) + '">' + svg("check", 20, 2.6) + "</button></div>";
      }).join("");

      return '<div class="srow' + (s.done ? " ok" : "") + '"><span class="num sn">' + (i + 1) + '</span><input class="field num" id="g-k-' + i + '" data-gset="' + i + '" data-k="kg" inputmode="decimal" aria-label="' + esc(t("g_set_kg", { n: i + 1 })) + '" placeholder="' + esc(ph.kg == null ? "" : ph.kg) + '" value="' + esc(s.kg == null ? "" : s.kg) + '"><input class="field num" id="g-r-' + i + '" data-gset="' + i + '" data-k="reps" inputmode="numeric" aria-label="' + esc(t("g_set_reps", { n: i + 1 })) + '" placeholder="' + esc(ph.reps == null ? "" : ph.reps) + '" value="' + esc(s.reps == null ? "" : s.reps) + '"><button type="button" class="ck press" data-act="g-done" data-i="' + i + '" aria-pressed="' + !!s.done + '" aria-label="' + esc(t("g_set_done", { n: i + 1 })) + '">' + svg("check", 22, 2.6) + "</button></div>" + drops;
    }).join("");
    var sets = '<section class="card g sets"><div class="srow hd" aria-hidden="true"><span></span><span>' + t("g_kg") + "</span><span>" + t("g_reps") + "</span><span></span></div>" + rows + '<div class="btns3"><button type="button" class="btn sm ghost press" data-act="g-addset">' + t("g_addset") + '</button><button type="button" class="btn sm ghost press" data-act="g-drop" data-i="' + dropTarget(it) + '"' + (it.sets.length ? "" : " disabled") + ' aria-label="' + esc(t("g_add_drop", { n: dropTarget(it) + 1 })) + '">' + svg("drop", 15, 2.4) + " " + t("g_drop") + '</button><button type="button" class="btn sm ghost press" data-act="g-rmset"' + (it.sets.length ? "" : " disabled") + ">" + t(lastHasDrop(it) ? "g_rmdrop" : "g_rmset") + "</button></div></section>";
    var rest = "";
    if (live.rest && live.rest > Date.now()) {
      rest = '<section class="card g rest" role="timer" aria-live="off"><div><p class="note">' + t("g_rest") + '</p><span class="big num" id="g-restleft">' + restLeft() + '</span></div><div class="side2"><button type="button" class="mini ghost press" data-act="g-rest30">' + t("g_rest30") + '</button><button type="button" class="mini press" data-act="g-restskip">' + t("g_skip") + "</button></div></section>";
    }
    var cv = vol(it.sets.filter(function (s) { return s.done; })), best = bestVol(it.ex), pct = best && cv ? Math.round((cv - best) / best * 100) : null;
    var info = '<section class="card g"><div class="row"><span class="note">' + t("g_lasttime") + '</span><strong class="num" dir="ltr">' + esc(last ? setsSummary(last) : t("g_never")) + "</strong></div>" + (pct !== null ? '<div class="row"><span class="note">' + t("g_vs_best") + '</span><strong class="num" dir="ltr">' + (pct > 0 ? "+" : "") + pct + "%</strong></div>" : "") + (x && !x.video ? '<p class="note">' + t("g_novideo") + "</p>" : "") + "</section>";
    var nextBtn = cur < n - 1 ? '<button type="button" class="btn press" data-act="g-next">' + t("g_next") + "</button>" : '<button type="button" class="btn press" data-act="g-finish">' + t("g_finish") + "</button>";
    var nav = cur > 0 ? '<div class="btns"><button type="button" class="btn ghost press" data-act="g-prev">' + t("g_prev") + "</button>" + nextBtn + "</div>" : nextBtn;
    var tail = (cur < n - 1 ? '<button type="button" class="btn ghost press" data-act="g-finish">' + t("g_finish") + "</button>" : "") +
      '<div class="minis"><button type="button" class="mini ghost press" data-act="g-addex">' + svg("plus", 14, 2.6) + " " + t("g_addex") + '</button><button type="button" class="mini ghost press warnb" data-act="g-rmex">' + (sure === "rmex" ? t("g_sure") : t("g_rmex")) + "</button></div>";
    var ssTog = cur < n - 1 ? '<button type="button" class="mini ghost press" data-act="g-sslive" aria-pressed="' + !!it.link + '">' + svg("link", 14, 2.4) + " " + t("g_ss_link") + "</button>" : "";
    tail = tail.replace('<div class="minis">', '<div class="minis">' + ssTog);
    return h + chips + top + ssb + rest + sets + info + nav + tail;
  }
  function restLeft() { var s = Math.max(0, Math.ceil((live.rest - Date.now()) / 1000)); return Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + (s % 60); }
  function tickRest() {
    clearInterval(restTimer);
    if (!live || !live.rest) { return; }
    restTimer = setInterval(function () {
      var el = document.getElementById("g-restleft");
      if (!live || !live.rest || live.rest <= Date.now()) { clearInterval(restTimer); if (live) { live.rest = 0; saveLive(); } if (view() === "gym-live") { A.softRender(); } return; }
      if (el) { el.textContent = restLeft(); }
    }, 500);
  }

  function doneView() {
    if (!live) { return mainView(); }
    var sets = 0, v = 0; live.items.forEach(function (i) { i.sets.forEach(function (s) { if (s.done) { sets++; v += (Number(s.reps) || 0) * (Number(s.kg) || 0) + vol((s.drops || []).filter(function (q) { return q.done; })); } }); });
    var mins = Math.max(1, Math.round((Date.now() - live.start) / 60000));
    var h = A.head(liveDay(live), t("g_done_h"));
    return h + '<section class="card hero g"><div class="row"><span class="note">' + t("g_dur") + '</span><strong class="num">' + t("g_min", { n: mins }) + '</strong></div><div class="row"><span class="note">' + t("g_sets") + '</span><strong class="num">' + sets + '</strong></div><div class="row"><span class="note">' + t("g_volume") + '</span><strong class="num">' + nf(v) + " " + (S().lang === "ar" ? "كجم" : "kg") + "</strong></div>" + (sets ? "" : '<p class="note warn">' + t("g_nosets") + "</p>") + "</section>" +
      '<section class="card g"><div class="row"><span><strong>' + t("g_hw") + '</strong><br><span class="note">' + t("g_hw_note") + '</span></span><button type="button" class="ck press" data-act="g-hw" role="switch" aria-checked="' + hWant + '" aria-pressed="' + hWant + '" aria-label="' + esc(t("g_hw")) + '">' + svg("check", 22, 2.6) + "</button></div></section>" +
      '<button type="button" class="btn press" data-act="g-save"' + (sets ? "" : " disabled") + ">" + t("g_save") + "</button>" +
      '<button type="button" class="btn ghost press" data-act="g-backlive">' + t("g_back_live") + "</button>" +
      '<button type="button" class="btn ghost press warnb" data-act="g-discard">' + (sure === "discard" ? t("g_sure") : t("g_discard")) + "</button>";
  }

  function libList() {
    if (!lib) { return '<p class="note">…</p>'; }
    var grp = GROUPS.filter(function (g) { return g[0] === fGroup; })[0], eq = EQUIP.filter(function (e) { return e[0] === fEquip; })[0];
    var qq = q.trim().toLowerCase();
    var hits = lib.items.filter(function (x) {
      if (grp && grp[1].indexOf(x.m) < 0) { return false; }
      if (eq && eq[1].indexOf(x.eq) < 0) { return false; }
      return !qq || x.ar.toLowerCase().indexOf(qq) >= 0 || x.en.toLowerCase().indexOf(qq) >= 0 || (x.de || "").toLowerCase().indexOf(qq) >= 0;
    });
    if (!hits.length) { return '<p class="sub">' + t("g_none") + "</p>"; }
    return '<p class="note">' + t("g_results", { n: hits.length }) + '</p><ul class="list first">' + hits.map(function (x) {
      return '<li><button type="button" class="rowbtn press" data-act="g-ex" data-id="' + x.id + '"><span><strong>' + esc(S().lang === "ar" ? x.ar : x.en) + '</strong><br><span class="note">' + esc(lbl(x.m)) + sep() + esc(lbl(x.eq)) + "</span></span>" + (pickFor ? '<span class="gi add">' + svg("plus", 18, 2.4) + "</span>" : '<span class="chev">' + svg("back", 18, 2.4) + "</span>") + "</button></li>";
    }).join("") + "</ul>";
  }
  function libView() {
    loadLib();
    var sub = pickFor ? t("g_pick_for", { d: pickFor.label }) : t("g_lib_sub", { n: lib ? lib.items.length : 190 });
    var h = A.head(sub, t("g_lib"), back(libBack));
    var chip = function (kind, k, label, cur) { return '<button type="button" class="chipb press" data-act="g-f' + kind + '" data-id="' + k + '" aria-pressed="' + (cur === k) + '">' + esc(label) + "</button>"; };
    var g = '<div class="chips" role="group">' + chip("m", "", t("g_all"), fGroup) + GROUPS.map(function (x) { return chip("m", x[0], t("m_" + x[0]), fGroup); }).join("") + "</div>";
    var e = '<div class="chips" role="group">' + chip("e", "", t("g_all"), fEquip) + EQUIP.map(function (x) { return chip("e", x[0], t("e_" + x[0]), fEquip); }).join("") + "</div>";
    return h + '<section class="card g"><label class="note" for="g-q">' + t("g_search") + '</label><input class="field" id="g-q" type="search" autocomplete="off" value="' + esc(q) + '">' + g + e + '</section><section class="card g" id="g-list">' + libList() + "</section>";
  }
  function exView() {
    loadLib();
    var x = ex(exId);
    var h = A.head(t("g_lib"), x ? exName(x.id) : "", back("gym-lib"));
    if (!x) { return h; }
    return h + '<section class="card g"><div class="row"><span class="note">' + t("g_primary") + "</span><strong>" + esc(lbl(x.m)) + "</strong></div>" + (x.m2 && x.m2.length ? '<div class="row"><span class="note">' + t("g_secondary") + "</span><span>" + esc(x.m2.map(lbl).join(sep())) + "</span></div>" : "") + '<div class="row"><span class="note">' + t("g_equip") + "</span><strong>" + esc(lbl(x.eq)) + "</strong></div>" + (S().lang === "ar" ? '<div class="row"><span class="note">' + t("g_in_en") + '</span><span dir="ltr">' + esc(x.en) + "</span></div>" : "") + (x.de ? '<div class="row"><span class="note">' + t("g_in_de") + '</span><span dir="ltr">' + esc(x.de) + "</span></div>" : "") + "</section>" +
      (x.video ? '<a class="btn press" href="' + esc(x.video) + '" target="_blank" rel="noopener">' + svg("video", 20, 2) + "&nbsp;" + t("g_watch") + "</a>" : '<section class="card g"><p class="note">' + t("g_novideo") + "</p></section>") +
      (pickFor ? '<button type="button" class="btn press" data-act="g-pick" data-id="' + x.id + '">' + t("g_addex") + "</button>" : "");
  }

  function plansView() {
    var h = A.head(t("tab_gym"), t("g_plans"), back("gym"));
    var list = plans.plans.length ? '<ul class="list first">' + plans.plans.map(function (p) {
      return '<li><button type="button" class="rowbtn press" data-act="g-plan" data-id="' + p.id + '"><span><strong>' + esc(nm(p)) + "</strong>" + (p.id === plans.active ? ' <span class="tag">' + t("g_active") + "</span>" : "") + '<br><span class="note">' + t("g_days_n", { n: p.days.length }) + (p.by ? sep() + esc(t("g_from", { p: p.by })) : "") + '</span></span><span class="chev">' + svg("back", 18, 2.4) + "</span></button></li>";
    }).join("") + "</ul>" : '<p class="sub">' + t("g_noplan_p") + "</p>";
    return h + '<section class="card g">' + list + '</section><button type="button" class="btn press" data-act="g-newplan">' + svg("plus", 20, 2.4) + "&nbsp;" + t("g_newplan") + "</button>";
  }
  function planView() {
    var p = plan(editPlan); if (!p) { return plansView(); }
    var h = A.head(t("g_plans"), nm(p), back("gym-plans"));
    var days = p.days.length ? '<ul class="list first">' + p.days.map(function (d, i) {
      return '<li class="row"><button type="button" class="rowbtn press" data-act="g-day" data-id="' + d.id + '"><span><strong>' + esc(nm(d)) + '</strong><br><span class="note">' + t("g_ex_n", { n: d.items.length }) + '</span></span><span class="chev">' + svg("back", 18, 2.4) + '</span></button><span class="side2"><button type="button" class="x press" aria-label="' + t("g_up") + '" data-act="g-dayup" data-i="' + i + '"' + (i ? "" : " disabled") + ">" + svg("up", 18, 2.4) + '</button><button type="button" class="x press" aria-label="' + t("g_down") + '" data-act="g-daydown" data-i="' + i + '"' + (i < p.days.length - 1 ? "" : " disabled") + ">" + svg("down", 18, 2.4) + "</button></span></li>";
    }).join("") + "</ul>" : "";
    return h + '<section class="card g"><label class="note" for="g-pname">' + t("g_pname") + '</label><input class="field" id="g-pname" value="' + esc(nm(p)) + '" maxlength="60">' + (p.id === plans.active ? '<p class="note ok">' + t("g_isactive") + "</p>" : '<button type="button" class="btn ghost press" data-act="g-activate" data-id="' + p.id + '">' + t("g_setactive") + "</button>") + "</section>" +
      '<section class="card g">' + days + '<button type="button" class="btn ghost press" data-act="g-addday">' + svg("plus", 20, 2.4) + "&nbsp;" + t("g_addday") + "</button></section>" +
      '<div class="btns"><button type="button" class="btn ghost press" data-act="g-dupplan">' + t("g_dupplan") + '</button><button type="button" class="btn ghost press warnb" data-act="g-delplan">' + (sure === "delplan" ? t("g_sure") : t("g_delplan")) + "</button></div>";
  }
  function dayView() {
    var p = plan(editPlan), d = dayOf(p, editDay); if (!d) { return planView(); }
    loadLib();
    var h = A.head(nm(p), nm(d), back("gym-plan"));
    var items = d.items.length ? '<ul class="list first ditems">' + d.items.map(function (it, i) {
      var rest = RESTS.map(function (s) { return '<option value="' + s + '"' + (Number(it.rest) === s ? " selected" : "") + ">" + t("g_sec", { n: s }) + "</option>"; }).join("");
      return '<li><div class="row"><strong>' + esc(exName(it.ex)) + '</strong><span class="side2"><button type="button" class="x press" aria-label="' + t("g_up") + '" data-act="g-up" data-i="' + i + '"' + (i ? "" : " disabled") + ">" + svg("up", 18, 2.4) + '</button><button type="button" class="x press" aria-label="' + t("g_down") + '" data-act="g-down" data-i="' + i + '"' + (i < d.items.length - 1 ? "" : " disabled") + ">" + svg("down", 18, 2.4) + '</button><button type="button" class="x press" aria-label="' + t("g_remove") + '" data-act="g-rm" data-i="' + i + '">' + svg("trash", 18, 2) + "</button></span></div>" +
        '<div class="ed"><div><span class="note">' + t("g_set_count") + '</span><div class="step"><button type="button" class="x press" aria-label="−" data-act="g-setm" data-i="' + i + '">' + svg("minus", 16, 2.6) + '</button><strong class="num">' + it.sets + '</strong><button type="button" class="x press" aria-label="+" data-act="g-setp" data-i="' + i + '">' + svg("plus", 16, 2.6) + "</button></div></div>" +
        '<label><span class="note">' + t("g_reps_t") + '</span><input class="field num" data-gitem="' + i + '" data-k="reps" inputmode="text" value="' + esc(it.reps || "") + '" placeholder="8-10"></label>' +
        '<label><span class="note">' + t("g_kg_t") + '</span><input class="field num" data-gitem="' + i + '" data-k="kg" inputmode="decimal" value="' + esc(it.kg == null ? "" : it.kg) + '"></label>' +
        '<label><span class="note">' + t("g_rest_t") + '</span><select class="field num" data-gitem="' + i + '" data-k="rest">' + rest + "</select></label></div>" +
        '<div class="ed2"><div><span class="note">' + t("g_drops_t") + '</span><div class="step"><button type="button" class="x press" aria-label="−" data-act="g-dropm" data-i="' + i + '">' + svg("minus", 16, 2.6) + '</button><strong class="num">' + (it.drops || 0) + '</strong><button type="button" class="x press" aria-label="+" data-act="g-dropp" data-i="' + i + '">' + svg("plus", 16, 2.6) + "</button></div></div>" +
        (i < d.items.length - 1 ? '<button type="button" class="mini ghost press sst" data-act="g-plink" data-i="' + i + '" aria-pressed="' + !!it.link + '">' + svg("link", 14, 2.4) + " " + t("g_ss_link") + "</button>" : "") + "</div></li>";
    }).join("") + "</ul>" : '<p class="sub">' + t("g_noitems") + "</p>";
    return h + '<section class="card g"><label class="note" for="g-dname">' + t("g_dname") + '</label><input class="field" id="g-dname" value="' + esc(nm(d)) + '" maxlength="60"></section>' +
      '<section class="card g">' + items + '<button type="button" class="btn ghost press" data-act="g-addex">' + svg("plus", 20, 2.4) + "&nbsp;" + t("g_addex") + "</button></section>" +
      '<button type="button" class="btn ghost press warnb" data-act="g-delday">' + (sure === "delday" ? t("g_sure") : t("g_delday")) + "</button>";
  }

  function render(v) {
    if (v !== "gym-live") { clearInterval(restTimer); }
    var out = v === "gym-live" ? liveView() : v === "gym-done" ? doneView() : v === "gym-lib" ? libView() : v === "gym-ex" ? exView() : v === "gym-plans" ? plansView() : v === "gym-plan" ? planView() : v === "gym-day" ? dayView() : mainView();
    if (v === "gym-live") { setTimeout(tickRest, 0); }
    return out;
  }

  /* ---------- actions ---------- */
  function startDay(p, d) {
    live = { id: "w" + new Date().toISOString().replace(/\D/g, "").slice(0, 14), plan: p.id, planName: p.name, day: d.id, dayName: d.name, dayNameEn: d.name_en || "", start: Date.now(), cur: 0, rest: 0,
      items: d.items.map(function (it) { var s = []; for (var i = 0; i < Math.max(1, it.sets || 1); i++) { s.push({ reps: null, kg: null, done: false }); } if (it.drops > 0) { s[s.length - 1].drops = []; for (var j = 0; j < Math.min(3, it.drops); j++) { s[s.length - 1].drops.push({ reps: null, kg: null, done: false }); } } return { ex: it.ex, reps: it.reps || "", kg: it.kg == null ? null : it.kg, rest: it.rest || 90, link: !!it.link, sets: s }; }) };
    pickDay = null; saveLive();
  }
  /* Suggestion for a set: last time's numbers, else the plan; a missing weight is taken from the nearest set above. */
  function setPh(it, i) {
    var last = lastSets(it.ex), r = (last && (last[i] || last[last.length - 1])) || { reps: firstNum(it.reps), kg: it.kg };
    if (r.kg == null) { for (var k = i - 1; k >= 0; k--) { if (it.sets[k] && it.sets[k].kg) { return { reps: r.reps, kg: it.sets[k].kg }; } } }
    return r;
  }
  /* Drop n takes n times the chosen share (Settings, default 25%) off the set's original weight. */
  function dropPct() { var v = Math.round(Number(S().dropPct)); return v >= 5 && v <= 50 ? v : 25; }
  /* The weight drops are taken from: this set's weight, else its suggestion, else the nearest set above with a weight. */
  function baseKg(it, i) {
    var s = it.sets[i]; if (s && s.kg) { return s.kg; }
    var ph = setPh(it, i); if (ph.kg) { return ph.kg; }
    for (var k = i - 1; k >= 0; k--) { if (it.sets[k].kg) { return it.sets[k].kg; } }
    return null;
  }
  function dropPh(it, i, j) {
    var s = it.sets[i], ph = setPh(it, i), base = baseKg(it, i), k = base ? r25(base * (1 - (j + 1) * dropPct() / 100)) : null;
    return { reps: s.reps != null ? s.reps : ph.reps, kg: k > 0 ? k : null };
  }
  /* After a whole set (with its drops) is done: inside a superset go straight to the next exercise that still has a set left; after the last one rest, then go back to the first. */
  /* Drops always go on the last set, so they stay at the end of the exercise. */
  function lastHasDrop(it) { var z = it.sets[it.sets.length - 1]; return !!(z && z.drops && z.drops.length); }
  function dropTarget(it) { return Math.max(0, it.sets.length - 1); }
  function afterSet(it) {
    var g = grp(live.items, live.cur), j;
    if (g.b > g.a) {
      for (j = live.cur + 1; j <= g.b; j++) { if (live.items[j].sets.some(function (z) { return !z.done; })) { live.cur = j; live.rest = 0; window.scrollTo(0, 0); return; } }
      live.rest = Date.now() + (it.rest || 90) * 1000;
      for (j = g.a; j <= g.b; j++) { if (live.items[j].sets.some(function (z) { return !z.done; })) { if (j !== live.cur) { live.cur = j; window.scrollTo(0, 0); } return; } }
      return;
    }
    live.rest = Date.now() + (it.rest || 90) * 1000;
  }
  function curItem() { return live && live.items[Math.min(live.cur, live.items.length - 1)]; }
  function readSetInputs() {
    var it = curItem(); if (!it) { return; }
    it.sets.forEach(function (s, i) {
      var r = document.getElementById("g-r-" + i), k = document.getElementById("g-k-" + i);
      if (r) { var rv = A.num(r.value); s.reps = isFinite(rv) ? rv : null; }
      if (k) { var kv = A.num(k.value); s.kg = isFinite(kv) ? kv : null; }
      (s.drops || []).forEach(function (d, j) {
        var dr = document.getElementById("g-dr-" + i + "-" + j), dk = document.getElementById("g-dk-" + i + "-" + j);
        if (dr) { var a1 = A.num(dr.value); d.reps = isFinite(a1) ? a1 : null; }
        if (dk) { var a2 = A.num(dk.value); d.kg = isFinite(a2) ? a2 : null; }
      });
    });
  }
  /* Moving or removing an exercise breaks the superset links around it, so a pair never silently changes partner. */
  function unlinkAt(items, i) { [i - 1, i, i + 1].forEach(function (k) { if (items[k]) { delete items[k].link; } }); }
  function newPlan(name) {
    var p = { id: uid("p"), name: name, days: [{ id: uid("d"), name: t("g_newday_name", { n: 1 }), items: [] }] };
    plans.plans.push(p); if (!plans.active) { plans.active = p.id; } savePlans(); return p;
  }
  function act(a, el) {
    if (a.indexOf("g-") !== 0) { return false; }
    var id = el.getAttribute("data-id"), i = Number(el.getAttribute("data-i"));
    if (a !== "g-rmex" && a !== "g-discard" && a !== "g-delplan" && a !== "g-delday") { sure = ""; }
    var p = plan(editPlan), d = dayOf(p, editDay), it;
    switch (a) {
      case "g-resume": A.go("gym-live"); return true;
      case "g-leave": readSetInputs(); saveLive(); A.go("gym"); return true;
      case "g-pickday": pickDay = id; break;
      case "g-start": var ap = activePlan(), ad = dayOf(ap, id); if (ap && ad && ad.items.length) { startDay(ap, ad); A.go("gym-live"); } return true;
      case "g-activate": plans.active = id; savePlans(); pickDay = null; break;
      case "g-plans": A.go("gym-plans"); return true;
      case "g-lib": pickFor = null; libBack = "gym"; A.go("gym-lib"); return true;
      case "g-jump": readSetInputs(); live.cur = i; saveLive(); A.render(); window.scrollTo(0, 0); return true;
      case "g-prev": readSetInputs(); live.cur = Math.max(0, live.cur - 1); saveLive(); A.render(); window.scrollTo(0, 0); return true;
      case "g-next": readSetInputs(); live.cur = Math.min(live.items.length - 1, live.cur + 1); saveLive(); A.render(); window.scrollTo(0, 0); return true;
      case "g-done":
        readSetInputs(); it = curItem(); var s = it.sets[i]; if (!s) { return true; }
        if (!s.done) {
          var ph = setPh(it, i);
          if (s.reps == null) { s.reps = ph.reps; } if (s.kg == null) { s.kg = ph.kg; }
          s.done = true; s.at = Date.now();
          if (finished(s)) { afterSet(it); } else { live.rest = 0; }
        } else { s.done = false; }
        break;
      case "g-ddone":
        readSetInputs(); it = curItem(); var ds = it.sets[i], dj = Number(el.getAttribute("data-j")), dd = ds && ds.drops && ds.drops[dj]; if (!dd) { return true; }
        if (!dd.done) {
          var dph = dropPh(it, i, dj); if (dd.reps == null) { dd.reps = dph.reps; } if (dd.kg == null) { dd.kg = dph.kg; }
          dd.done = true; if (!ds.done) { var sph = setPh(it, i); if (ds.reps == null) { ds.reps = sph.reps; } if (ds.kg == null) { ds.kg = sph.kg; } ds.done = true; ds.at = Date.now(); }
          if (finished(ds)) { afterSet(it); }
        } else { dd.done = false; }
        break;
      case "g-drop": readSetInputs(); it = curItem(); if (it.sets[i]) { it.sets[i].drops = (it.sets[i].drops || []).concat([{ reps: null, kg: null, done: false }]); live.rest = 0; } break;
      case "g-rmdrop": readSetInputs(); it = curItem(); var rs = it.sets[i]; if (rs && rs.drops) { rs.drops.splice(Number(el.getAttribute("data-j")), 1); if (!rs.drops.length) { delete rs.drops; } } break;
      case "g-sslive": readSetInputs(); it = curItem(); if (live.cur < live.items.length - 1) { it.link = !it.link; } break;
      case "g-plink": if (d && d.items[i] && i < d.items.length - 1) { d.items[i].link = !d.items[i].link; savePlans(); } break;
      case "g-dropm": case "g-dropp": if (d && d.items[i]) { d.items[i].drops = Math.max(0, Math.min(3, (d.items[i].drops || 0) + (a === "g-dropp" ? 1 : -1))); savePlans(); } break;
      case "g-addset": readSetInputs(); it = curItem(); var pv = it.sets[it.sets.length - 1], ns = { reps: pv ? pv.reps : null, kg: pv ? pv.kg : null, done: false };
        /* drops belong at the very end: planned drops nobody has started move down to the new last set */
        if (pv && pv.drops && !pv.drops.some(function (q) { return q.done; })) { ns.drops = pv.drops; delete pv.drops; }
        it.sets.push(ns); break;
      case "g-rmset": readSetInputs(); it = curItem(); var ls = it.sets[it.sets.length - 1];
        /* the last row goes first: a drop if the last set has one, otherwise the set */
        if (ls && ls.drops && ls.drops.length) { ls.drops.pop(); if (!ls.drops.length) { delete ls.drops; } } else if (ls) { it.sets.pop(); } break;
      case "g-rest30": live.rest = Math.max(live.rest, Date.now()) + 30000; break;
      case "g-restskip": live.rest = 0; break;
      case "g-rmex":
        if (sure !== "rmex") { sure = "rmex"; break; }
        sure = ""; unlinkAt(live.items, live.cur); live.items.splice(live.cur, 1); live.cur = Math.max(0, Math.min(live.cur, live.items.length - 1));
        if (!live.items.length) { live = null; saveLive(); A.go("gym"); return true; }
        break;
      case "g-finish": readSetInputs(); saveLive(); A.go("gym-done"); return true;
      case "g-hw": hWant = !hWant; LS.set("mt.gym.hwant", hWant); break;
      case "g-hok": case "g-hagain": var hs = sess.filter(function (x) { return x.id === id; })[0]; if (hs && hs.health) { hs.health.state = a === "g-hok" ? "queued" : "wait"; hs.synced = false; saveSessions(); pushSession(hs); A.pushHealth(); } break;
      case "g-backlive": A.go("gym-live"); return true;
      case "g-discard": if (sure !== "discard") { sure = "discard"; break; } sure = ""; live = null; saveLive(); A.go("gym"); return true;
      case "g-save":
        var out = { id: live.id, plan: live.plan, planName: live.planName, day: live.day, dayName: live.dayName, dayNameEn: live.dayNameEn || "", start: live.start, end: Date.now(),
          items: live.items.map(function (x) { var o = { ex: x.ex, sets: x.sets.filter(function (z) { return z.done; }).map(function (z) { var r = { reps: z.reps, kg: z.kg }, dz = (z.drops || []).filter(function (q) { return q.done; }).map(function (q) { return { reps: q.reps, kg: q.kg }; }); if (dz.length) { r.drops = dz; } return r; }) }; if (x.link) { o.link = true; } return o; }).filter(function (x) { return x.sets.length; }) };
        if (!out.items.length) { return true; }
        if (hWant) { out.health = { state: "wait" }; }
        sess.push(out); saveSessions(); pushSession(out); live = null; saveLive(); A.go("gym"); if (out.health) { A.pushHealth(); } return true;
      case "g-addex":
        if (view() === "gym-live") { readSetInputs(); saveLive(); pickFor = { kind: "live", label: liveDay(live) }; libBack = "gym-live"; }
        else if (d) { pickFor = { kind: "day", label: nm(d) }; libBack = "gym-day"; }
        q = ""; A.go("gym-lib"); return true;
      case "g-fm": fGroup = id || ""; break;
      case "g-fe": fEquip = id || ""; break;
      case "g-ex": if (pickFor) { return pick(id); } exId = id; A.go("gym-ex"); return true;
      case "g-pick": return pick(id);
      case "g-newplan": editPlan = newPlan(t("g_newplan_name")).id; A.go("gym-plan"); return true;
      case "g-plan": editPlan = id; A.go("gym-plan"); return true;
      case "g-day": editDay = id; A.go("gym-day"); return true;
      case "g-addday": if (p) { var nd = { id: uid("d"), name: t("g_newday_name", { n: p.days.length + 1 }), items: [] }; p.days.push(nd); savePlans(); editDay = nd.id; A.go("gym-day"); } return true;
      case "g-dayup": case "g-daydown": if (p) { var j = a === "g-dayup" ? i - 1 : i + 1; if (j >= 0 && j < p.days.length) { var tmp = p.days[i]; p.days[i] = p.days[j]; p.days[j] = tmp; savePlans(); } } break;
      case "g-dupplan": if (p) { var cp = JSON.parse(JSON.stringify(p)); cp.id = uid("p"); cp.name = t("g_copy", { n: nm(p) }); delete cp.by; delete cp.name_en; delete cp.name_ar; cp.days.forEach(function (x) { x.id = uid("d"); }); plans.plans.push(cp); savePlans(); editPlan = cp.id; } break;
      case "g-delplan":
        if (sure !== "delplan") { sure = "delplan"; break; }
        sure = ""; plans.plans = plans.plans.filter(function (x) { return x.id !== editPlan; }); if (plans.active === editPlan) { plans.active = plans.plans.length ? plans.plans[0].id : null; } savePlans(); A.go("gym-plans"); return true;
      case "g-delday":
        if (sure !== "delday") { sure = "delday"; break; }
        sure = ""; if (p) { p.days = p.days.filter(function (x) { return x.id !== editDay; }); savePlans(); } A.go("gym-plan"); return true;
      case "g-up": case "g-down": if (d) { var k = a === "g-up" ? i - 1 : i + 1; if (k >= 0 && k < d.items.length) { unlinkAt(d.items, Math.min(i, k)); var tt = d.items[i]; d.items[i] = d.items[k]; d.items[k] = tt; savePlans(); } } break;
      case "g-rm": if (d) { unlinkAt(d.items, i); d.items.splice(i, 1); savePlans(); } break;
      case "g-setm": case "g-setp": if (d && d.items[i]) { d.items[i].sets = Math.max(1, Math.min(10, (d.items[i].sets || 1) + (a === "g-setp" ? 1 : -1))); savePlans(); } break;
      default: return false;
    }
    saveLive(); A.render(); return true;
  }
  function pick(id) {
    if (!pickFor) { return true; }
    if (pickFor.kind === "live" && live) {
      live.items.push({ ex: id, reps: "", kg: null, rest: 90, sets: [{ reps: null, kg: null, done: false }, { reps: null, kg: null, done: false }, { reps: null, kg: null, done: false }] });
      live.cur = live.items.length - 1; saveLive(); pickFor = null; A.go("gym-live"); return true;
    }
    var d = dayOf(plan(editPlan), editDay);
    if (d) { d.items.push({ ex: id, sets: 3, reps: "8-12", kg: null, rest: 90 }); savePlans(); }
    pickFor = null; A.go("gym-day"); return true;
  }

  /* inputs: plan names, plan items and the library search change the model without a full re-render */
  function input(e) {
    var el = e.target; if (!el) { return false; }
    if (el.id === "g-q") { q = el.value; var L = document.getElementById("g-list"); if (L) { L.innerHTML = libList(); } return true; }
    if (el.hasAttribute && el.hasAttribute("data-gset") && live) {
      readSetInputs(); saveLive();
      var it = curItem(); if (it) { it.sets.forEach(function (z, i) { var sk = document.getElementById("g-k-" + i), sp = setPh(it, i); if (sk) { sk.placeholder = sp.kg == null ? "" : sp.kg; } (z.drops || []).forEach(function (dq, j) { var ph = dropPh(it, i, j), a = document.getElementById("g-dk-" + i + "-" + j), b = document.getElementById("g-dr-" + i + "-" + j); if (a) { a.placeholder = ph.kg == null ? "" : ph.kg; } if (b) { b.placeholder = ph.reps == null ? "" : ph.reps; } }); }); }
      return true;
    }
    return false;
  }
  function change(e) {
    var el = e.target; if (!el) { return false; }
    var p = plan(editPlan), d = dayOf(p, editDay);
    if (el.id === "g-pname" && p) { var v = el.value.trim(); if (v) { setNm(p, v); savePlans(); } return true; }
    if (el.id === "g-dname" && d) { var w = el.value.trim(); if (w) { setNm(d, w); savePlans(); } return true; }
    if (el.hasAttribute && el.hasAttribute("data-gitem") && d) {
      var it = d.items[Number(el.getAttribute("data-gitem"))], k = el.getAttribute("data-k"); if (!it) { return true; }
      if (k === "reps") { it.reps = el.value.trim().slice(0, 12); }
      else if (k === "kg") { var n = A.num(el.value); it.kg = isFinite(n) && n >= 0 ? n : null; }
      else if (k === "rest") { it.rest = Number(el.value) || 90; }
      savePlans(); return true;
    }
    return false;
  }

  return { onMinutes: onMinutes, hList: hList, hSet: hSet, strings: STR, icons: ICONS, render: render, act: act, input: input, change: change, sync: sync, isView: function (v) { return v === "gym" || v.indexOf("gym-") === 0; } };
};
