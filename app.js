/* متابعتي: app shell: look, language, settings, food, sync with the private data repo. Training lives in gym.js. */
(function () {
  "use strict";
  var VERSION = "0.7.6";
  var OWNER = "amr-f-ramadan", REPO = "health-sync";
  var API = "https://api.github.com/repos/" + OWNER + "/" + REPO + "/contents/";
  var THEMES = ["aurora", "ocean", "sunset", "oasis", "graphite"];
  var THEME_BASE = { aurora: ["#070b1a", "#eef3fb"], ocean: ["#04121c", "#eaf6f8"], sunset: ["#170714", "#fbf0f1"], oasis: ["#06140d", "#eef6ee"], graphite: ["#0c0d10", "#e9ebef"] };
  var SWATCH = {
    aurora: "radial-gradient(circle at 80% 10%, #2f6bff, transparent 60%), radial-gradient(circle at 10% 100%, #ff8a4c, transparent 60%), #1a1140",
    ocean: "radial-gradient(circle at 80% 10%, #00a7c4, transparent 60%), radial-gradient(circle at 10% 100%, #19e3b1, transparent 60%), #06263a",
    sunset: "radial-gradient(circle at 80% 10%, #f0446a, transparent 60%), radial-gradient(circle at 10% 100%, #ff9e3d, transparent 60%), #3a0f30",
    oasis: "radial-gradient(circle at 80% 10%, #17a565, transparent 60%), radial-gradient(circle at 10% 100%, #c8e05a, transparent 60%), #0b2a1c",
    graphite: "radial-gradient(circle at 80% 10%, #e9ebef, transparent 60%), #5b6270"
  };

  var T = {
    ar: {
      app: "متابعتي", today: "النهارده", tab_today: "اليوم", tab_food: "الأكل", tab_gym: "التمرين", tab_weight: "الوزن",
      settings: "الإعدادات", back: "ارجع", add: "سجّل", kcal: "سعرة",
      burn_today: "حرق نشط النهارده", of_goal: "من هدف {n}", week: "حرق الأسبوع من الساعة", avg: "متوسط {n}",
      best: "أعلى يوم", weekavg: "متوسط الأسبوع", synced: "اتزامن {t}", syncing: "بيتزامن", offline: "من غير نت", link: "اربط البيانات",
      need_link_h: "اربط التطبيق ببياناتك", need_link_p: "حط مفتاح الوصول مرة واحدة من الإعدادات، وبعدها أرقام الساعة هتظهر هنا مع كل فتحة.", open_settings: "افتح الإعدادات",
      no_data: "لسه مفيش ملف من الساعة. افتح التطبيق من أيقونته عشان المزامنة تشتغل.",
      err_auth: "المفتاح مش مقبول. راجعه من الإعدادات.", err_net: "مش قادر أوصل للبيانات دلوقتي. الأرقام دي آخر نسخة محفوظة.",
      soon_food_h: "تسجيل الأكل", soon_food_p: "الوصف الحر، التسجيل بالجرام، ووجباتك المحفوظة جايين في المرحلة التانية.",
      soon_gym_h: "التمرين والمكتبة", soon_gym_p: "خطة اليوم، التمرين المباشر، ومكتبة الـ 190 تمرين جايين في المرحلة التالتة.",
      soon_weight_h: "الوزن", soon_weight_p: "تسجيل الوزن وكتابته في Health جاي في المرحلة الرابعة.",
      s_lang: "اللغة", s_mode: "المظهر", m_auto: "مع الجهاز", m_light: "نهاري", m_dark: "ليلي",
      s_theme: "الثيم", th_aurora: "شفق", th_ocean: "محيط", th_sunset: "غروب", th_oasis: "واحة", th_graphite: "جرافيت",
      s_layout: "شكل شاشة اليوم", l_arc: "قوس", l_bar: "شريط",
      s_week: "أول يوم في الأسبوع", w_auto: "تلقائي", w_sat: "السبت", w_sun: "الأحد", w_mon: "الاتنين", w_note: "التلقائي ماشي مع لغة ومنطقة الموبايل: الأسبوع بيبدأ يوم {d}.", w_note_x: "الموبايل ما بلّغش بداية الأسبوع، فالتلقائي بيبدأ يوم {d} حسب لغة التطبيق.",
      s_goal: "هدف الحرق النشط في اليوم", s_link: "الربط ببياناتك", repo_lbl: "مستودع البيانات", keep_note: "لو الموبايل عرض يحفظ المفتاح في كلمات السر ووافقت، هيعرض يملاه لوحده لو مسحت التطبيق ورجعته.", token_ph: "مفتاح الوصول", save: "احفظ", clear: "امسح",
      link_on: "التطبيق مربوط. المفتاح محفوظ على الجهاز ده بس.", link_off: "الصق مفتاح الوصول بتاع مستودع البيانات. بيتحفظ على الجهاز ده بس.",
      s_sync: "المزامنة مع Health", last_file: "آخر ملف من الساعة", none: "مفيش",
      cal_open: "اختار اليوم", cal_prev: "الشهر اللي قبله", cal_next: "الشهر اللي بعده", cal_has: "فيه أكل متسجل", cal_hold: "واقف مستني تقدير", f_day: "اللي اتسجل في اليوم ده", f_empty_day: "مفيش أكل متسجل في اليوم ده.",
      h_sent_note: "اليوم ده اتبعت لـ Health ({k} سعر). التعديل هنا مش هيوصل هناك.", h_grace_note: "هيتبعت لـ Health النهارده بعد 12 الضهر. كمّل اللي ناقص قبلها.", h_hold_note: "اليوم واقف ومش هيتبعت لـ Health لحد ما الوجبات اللي من غير تقدير تتقدّر أو تتمسح.", h_grace: "امبارح مستني لبعد 12 الضهر عشان تلحق تكمّله", h_now: "ابعته دلوقتي",
      h_title: "الأكل في Health", h_note: "لما اليوم يخلص، مجموعه بيتبعت لـ Health مرة واحدة: سعرات وبروتين وكارب ودهون. بيتكتب مع أول مزامنة من الأيقونة بعد كده.", h_last: "آخر يوم اتبعت", h_wait: "أيام مستنية دورها", h_kcal: "{k} سعر",
      h_held: "{d}: فيه {n} وجبة من غير تقدير، فاليوم واقف.", h_anyway: "ابعت من غيرهم", h_unsure: "{d}: الإرسال اتقطع ومش معروف وصل ولا لأ. بص في Health الأول.", h_again: "ابعت تاني", h_arrived: "وصل، سيبه", h_err: "آخر محاولة ما اتبعتش: {m}",
      eaten: "أكلت", left: "باقي لك", of_target: "من {n}", of_n: "من {n}", protein: "بروتين", g: "جم", remove: "امسح", pending_n: "فيه {n} وجبة مكتوبة بالوصف ومستنية تقدير السعرات.",
      f_text: "وصف حر", f_grams: "بالجرام", f_meals: "وجباتي", f_what: "أكلت إيه؟", f_text_ph: "مثلا: طبق كشري وسط وكوباية عصير قصب", f_kcal_opt: "سعرات (لو عارفها)", f_prot_opt: "بروتين جم (لو عارفه)",
      f_text_note: "لو سبت الأرقام فاضية، الوجبة هتتسجل وتفضل مستنية تقدير.", it_split: "قسّمها لبنود", it_rm: "شيل {n}", v_talk: "اتكلم", v_stop: "وقّف {s}", v_busy: "بحوّل كلامك لكتابة…", v_need_gem: "تحويل الكلام لكتابة محتاج مفتاح Gemini في الإعدادات.", v_denied: "التطبيق مش واخد إذن الميكروفون. اسمحله من إعدادات الموبايل وجرّب تاني.", v_nosup: "الموبايل مش سامح بالتسجيل من التطبيق ده.", v_fail: "معرفتش أحوّل الكلام: {m}", v_empty: "مسمعتش كلام واضح، جرّب تاني.", ph_add: "صورة", ph_rm: "شيل الصورة", ph_alt: "صورة الوجبة", ph_meal: "وجبة من صورة", ph_note: "الصورة بتتبعت للتقدير بس ومش بتتحفظ في أي حتة.", ph_bad: "معرفتش أفتح الصورة دي.", ph_nokey: "التقدير من صورة محتاج مفتاح ذكاء اصطناعي في الإعدادات.", f_search: "دوّر على صنف", f_loading: "بيحمّل قايمة الأصناف", f_hint: "اكتب حرفين أو أكتر. القايمة فيها {n} صنف.", f_none: "مفيش صنف بالاسم ده.",
      f_per100: "{k} سعرة و {p} جم بروتين لكل 100 جم", f_grams_lbl: "الكمية بالجرام", f_prev: "{k} سعرة، {p} جم بروتين", f_add: "ضيف للطبق", f_plate: "الطبق", f_logplate: "سجّل الطبق", f_mealname: "اسم الوجبة لو عايز تحفظها", f_savemeal: "احفظ الطبق كوجبة",
      f_today: "اللي اتسجل النهارده", f_empty: "لسه ما سجلتش أكل النهارده.", f_meal: "وجبة محفوظة", f_pending: "مستني تقدير", f_logged: "اتسجل.", f_logged_pending: "اتسجل، ومستني تقدير السعرات.", f_mealsaved: "الوجبة اتحفظت في وجباتي.", f_nomeals: "لسه مفيش وجبات محفوظة. كوّن طبق من تبويب بالجرام واحفظه.",
      s_targets: "أهداف اليوم", s_targets_note: "سيب السعرات والبروتين فاضيين لحد ما الخطة تتحدد.", s_kcal: "هدف السعرات", s_prot: "هدف البروتين بالجرام",
      macros: "بروتين {p} جم، كارب {c} جم، دهون {f} جم", s_ai: "مفاتيح AI", ai_key: "المفتاح", ai_intro: "الوجبات المكتوبة بالوصف بتتقدّر بأول مفتاح في القايمة، ولو فشل التطبيق بيجرّب اللي بعده. وصف الوجبة بيتبعت للخدمة اللي بتقدّر، والمفاتيح محفوظة على الجهاز ده بس.", ai_claude: "Claude API", ai_gemini: "Gemini API", ai_on: "المفتاح محفوظ.", ai_off_claude: "الصق مفتاح Claude API من حساب Console.", ai_off_gemini: "الصق مفتاح Gemini API بتاعك.",
      ai_fb: "{f} ما ردّش، فالتقدير ده جه من {m}. السبب اللي رجع:", ai_resting: "كل الموديلات خلص رصيدها، بجرب الأول تاني", ai_skipped: "موديل اتعدّى عشان الرصيد خلص", s_gym: "التمرين", s_gym_sub: "الدروب سيت: {p}% من الوزن الأصلي كل مرة", s_drop: "الدروب سيت", s_drop_note: "كل دروب بينزل النسبة دي من وزن المجموعة الأصلي: الأول بينزل {p}%، التاني {p2}%، وهكذا. ده الاقتراح بس، وتقدر تكتب أي وزن.", s_drop_lbl: "النزلة في كل دروب", s_drop_ex: "مثال من {w} كجم: {list}", ai_test: "جرّب المفتاح", ai_testing: "بيجرّب", ai_ok: "المفتاح شغال. الموديل المستخدم: {m}", ai_fail: "المفتاح ما اشتغلش: {m}", ai_working: "بيقدّر", ai_do: "قدّر", ai_tag: "تقدير {m}:", f_logged_ai: "اتسجل، وبيتقدّر دلوقتي.",
      s_look: "المظهر واللغة", s_look_sub: "اللغة، نهاري وليلي، الثيم، شكل اليوم", s_goals_sub: "السعرات، البروتين، الحرق", s_data: "البيانات والمزامنة", s_data_on: "التطبيق مربوط", s_data_off: "لسه مش مربوط",
      ai_count: "{n} مفتاح", ai_empty: "لسه مفيش مفاتيح. ضيف واحد من تحت.", ai_add: "ضيف مفتاح", ai_name: "الاسم", ai_save: "احفظ وجرّب", ai_try: "جرّب", ai_up: "قدّمه", ai_first: "الأول",
      ai_t_claude: "Claude", ai_t_gemini: "Gemini", ai_t_openai: "متوافق مع OpenAI", ai_base: "عنوان الخدمة", ai_model: "اسم الموديل", ai_openai_note: "النوع ده لأي خدمة بتستخدم نفس شكل OpenAI. محتاج عنوان الخدمة واسم الموديل، وبعض الخدمات بتمنع الاتصال من المتصفح.",
      version: "النسخة {v}"
    },
    en: {
      app: "Motabaeti", today: "Today", tab_today: "Today", tab_food: "Food", tab_gym: "Training", tab_weight: "Weight",
      settings: "Settings", back: "Back", add: "Log", kcal: "kcal",
      burn_today: "Active burn today", of_goal: "of a {n} goal", week: "Weekly burn from your watch", avg: "avg {n}",
      best: "Best day", weekavg: "Weekly average", synced: "Synced {t}", syncing: "Syncing", offline: "Offline", link: "Link data",
      need_link_h: "Link the app to your data", need_link_p: "Add your access key once in Settings. After that your watch numbers show here every time you open the app.", open_settings: "Open Settings",
      no_data: "No file from the watch yet. Open the app from its icon so the sync runs.",
      err_auth: "The key was not accepted. Check it in Settings.", err_net: "Can't reach your data right now. These numbers are the last saved copy.",
      soon_food_h: "Food logging", soon_food_p: "Free text, logging by grams and your saved meals arrive in stage two.",
      soon_gym_h: "Training and library", soon_gym_p: "Today's plan, live workout and the 190-exercise library arrive in stage three.",
      soon_weight_h: "Weight", soon_weight_p: "Logging weight and writing it to Health arrives in stage four.",
      s_lang: "Language", s_mode: "Appearance", m_auto: "Auto", m_light: "Light", m_dark: "Dark",
      s_theme: "Theme", th_aurora: "Aurora", th_ocean: "Ocean", th_sunset: "Sunset", th_oasis: "Oasis", th_graphite: "Graphite",
      s_layout: "Today screen style", l_arc: "Arc", l_bar: "Bar",
      s_week: "First day of the week", w_auto: "Auto", w_sat: "Saturday", w_sun: "Sunday", w_mon: "Monday", w_note: "Auto follows the phone's language and region: the week starts on {d}.", w_note_x: "The phone did not report a first day, so Auto starts on {d}, following the app language.",
      s_goal: "Daily active burn goal", s_link: "Link to your data", repo_lbl: "Data repository", keep_note: "If the phone offers to save the key in Passwords and you accept, it can fill it in again after you delete and re-add the app.", token_ph: "Access key", save: "Save", clear: "Remove",
      link_on: "The app is linked. The key is stored on this device only.", link_off: "Paste the access key for your data repository. It is stored on this device only.",
      s_sync: "Sync with Health", last_file: "Latest file from the watch", none: "None",
      cal_open: "Choose the day", cal_prev: "Previous month", cal_next: "Next month", cal_has: "Food logged", cal_hold: "On hold, waiting for an estimate", f_day: "Logged on this day", f_empty_day: "Nothing logged on this day.",
      h_sent_note: "This day was sent to Health ({k} kcal). Changes made here will not reach it.", h_grace_note: "It goes to Health today after 12 noon. Add what is missing before then.", h_hold_note: "This day is on hold and will not go to Health until the meals without an estimate are estimated or removed.", h_grace: "Yesterday waits until after 12 noon so you can complete it", h_now: "Send it now",
      h_title: "Food in Health", h_note: "When a day ends its totals go to Health once: energy, protein, carbs and fat. They are written on the next sync from the icon.", h_last: "Last day sent", h_wait: "Days waiting their turn", h_kcal: "{k} kcal",
      h_held: "{d}: {n} meal(s) have no estimate, so the day is on hold.", h_anyway: "Send without them", h_unsure: "{d}: sending was interrupted and it is unknown whether it arrived. Check Health first.", h_again: "Send again", h_arrived: "It arrived, leave it", h_err: "Last attempt was not sent: {m}",
      eaten: "Eaten", left: "Left", of_target: "of {n}", of_n: "of {n}", protein: "Protein", g: "g", remove: "Remove", pending_n: "{n} free-text meal(s) are waiting for a calorie estimate.",
      f_text: "Free text", f_grams: "By grams", f_meals: "My meals", f_what: "What did you eat?", f_text_ph: "For example: a medium plate of koshari and a glass of juice", f_kcal_opt: "Calories (if known)", f_prot_opt: "Protein g (if known)",
      f_text_note: "If you leave the numbers empty, the meal is logged and waits for an estimate.", it_split: "Split into items", it_rm: "Remove {n}", v_talk: "Speak", v_stop: "Stop {s}", v_busy: "Turning your words into text…", v_need_gem: "Speech to text needs a Gemini key in Settings.", v_denied: "The app has no microphone permission. Allow it in the phone settings and try again.", v_nosup: "The phone does not allow recording in this app.", v_fail: "Could not turn the speech into text: {m}", v_empty: "No clear speech heard, try again.", ph_add: "Photo", ph_rm: "Remove photo", ph_alt: "Meal photo", ph_meal: "Meal from a photo", ph_note: "The photo is only sent for the estimate and is not saved anywhere.", ph_bad: "Could not open that photo.", ph_nokey: "Estimating from a photo needs an AI key in Settings.", f_search: "Search for a food", f_loading: "Loading the food list", f_hint: "Type two letters or more. The list has {n} foods.", f_none: "No food with that name.",
      f_per100: "{k} kcal and {p} g protein per 100 g", f_grams_lbl: "Amount in grams", f_prev: "{k} kcal, {p} g protein", f_add: "Add to plate", f_plate: "Plate", f_logplate: "Log the plate", f_mealname: "Meal name, if you want to save it", f_savemeal: "Save plate as a meal",
      f_today: "Logged today", f_empty: "Nothing logged today yet.", f_meal: "saved meal", f_pending: "waiting for estimate", f_logged: "Logged.", f_logged_pending: "Logged, waiting for a calorie estimate.", f_mealsaved: "Meal saved to My meals.", f_nomeals: "No saved meals yet. Build a plate in By grams and save it.",
      s_targets: "Daily targets", s_targets_note: "Leave calories and protein empty until the plan is set.", s_kcal: "Calorie target", s_prot: "Protein target in grams",
      macros: "Protein {p} g, carbs {c} g, fat {f} g", s_ai: "AI keys", ai_key: "Key", ai_intro: "Free-text meals are estimated with the first key in the list. If it fails, the app tries the next one. The meal text is sent to the service that estimates it, and keys are stored on this device only.", ai_claude: "Claude API", ai_gemini: "Gemini API", ai_on: "Key saved.", ai_off_claude: "Paste a Claude API key from your Console account.", ai_off_gemini: "Paste your Gemini API key.",
      ai_fb: "{f} did not answer, so this estimate came from {m}. The reason it gave:", ai_resting: "every model is out of quota, trying the first one again", ai_skipped: "models skipped, out of quota", s_gym: "Training", s_gym_sub: "Drop sets: {p}% of the original weight each time", s_drop: "Drop sets", s_drop_note: "Each drop takes this share off the set's original weight: the first drop {p}%, the second {p2}%, and so on. It is only a suggestion; you can type any weight.", s_drop_lbl: "Drop per step", s_drop_ex: "Example from {w} kg: {list}", ai_test: "Test the key", ai_testing: "Testing", ai_ok: "The key works. Model in use: {m}", ai_fail: "The key did not work: {m}", ai_working: "Estimating", ai_do: "Estimate", ai_tag: "{m} estimate:", f_logged_ai: "Logged, estimating now.",
      s_look: "Appearance and language", s_look_sub: "Language, light and dark, theme, Today style", s_goals_sub: "Calories, protein, burn", s_data: "Data and sync", s_data_on: "The app is linked", s_data_off: "Not linked yet",
      ai_count: "{n} key(s)", ai_empty: "No keys yet. Add one below.", ai_add: "Add a key", ai_name: "Name", ai_save: "Save and test", ai_try: "Test", ai_up: "Move up", ai_first: "first",
      ai_t_claude: "Claude", ai_t_gemini: "Gemini", ai_t_openai: "OpenAI-compatible", ai_base: "Service address", ai_model: "Model name", ai_openai_note: "This type is for any service that uses the OpenAI format. It needs the service address and a model name, and some services block calls from a browser.",
      version: "Version {v}"
    }
  };

  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  var DEF = { lang: "ar", mode: "auto", theme: "aurora", layout: "arc", week: "auto", goal: 800, kcalTarget: 0, protTarget: 0, dropPct: 25, updatedAt: 0 };
  var S = Object.assign({}, DEF, LS.get("mt.settings", {}));
  var data = LS.get("mt.daily", null);      // { file, rows:[{day,kcal}], at }
  var view = "today", syncState = "idle", syncErr = "";
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var root = document.documentElement;
  function $(id) { return document.getElementById(id); }
  function t(k, vars) { var s = (T[S.lang] || T.ar)[k] || k; if (vars) { Object.keys(vars).forEach(function (n) { s = s.replace("{" + n + "}", vars[n]); }); } return s; }
  function esc(x) { return String(x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function token() { return LS.get("mt.token", ""); }
  function nf(n) { return isFinite(n) ? Math.round(n).toLocaleString("en-US") : "?"; }
  function locale() { return S.lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB"; }

  var ICON = {
    down: '<path d="M6 9l6 6 6-6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
    cam: '<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.4-2h4.6l1.4 2h1.8A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.5" r="3.5"/>',
    stop: '<rect x="7" y="7" width="10" height="10" rx="2"/>',
    today: '<path d="M4 19V10M10 19V5M16 19v-7M21 19H3"/>',
    food: '<path d="M7 3v18M4.5 3v5a2.5 2.5 0 0 0 5 0V3M17 21V3c-2.2 2-3.2 5-3.2 8.5H17"/>',
    gym: '<path d="M3 9v6M6.5 6v12M17.5 6v12M21 9v6M6.5 12h11"/>',
    weight: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 9.5a5 5 0 0 1 7 0M12 9.5l1.5-2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    back: '<path d="M9 5l7 7-7 7"/>', cloud: '<path d="M7 18a4 4 0 0 1-.6-8 5.5 5.5 0 0 1 10.7 1.2A3.4 3.4 0 0 1 17 18z"/>',
    alert: '<path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'
  };
  function svg(n, size, sw) {
    return '<svg aria-hidden="true" width="' + (size || 24) + '" height="' + (size || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round">' + ICON[n] + "</svg>";
  }

  /* ---------- real screen height ---------- */
  function standalone() { return window.navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches); }
  function fit() {
    var h = Math.max(window.innerHeight || 0, standalone() && window.screen ? Math.min(screen.height, screen.width > screen.height ? screen.width : screen.height) : 0);
    if (h) { root.style.setProperty("--app-h", h + "px"); }
  }

  /* ---------- look and language ---------- */
  function applyLook() {
    var dark = S.mode === "dark" || (S.mode !== "light" && (!media || media.matches));
    root.setAttribute("data-theme", THEMES.indexOf(S.theme) >= 0 ? S.theme : "aurora");
    root.setAttribute("data-mode", dark ? "dark" : "light");
    root.lang = S.lang; root.dir = S.lang === "ar" ? "rtl" : "ltr";
    document.title = t("app");
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) { m.setAttribute("content", (THEME_BASE[S.theme] || THEME_BASE.aurora)[dark ? 0 : 1]); }
  }
  function dropPct() { var v = Math.round(Number(S.dropPct)); return v >= 5 && v <= 50 ? v : 25; }
  function dropEx(p) { var w = 40, out = []; for (var j = 1; j <= 3; j++) { var k = Math.round(w * (1 - j * p / 100) / 2.5) * 2.5; if (k > 0) { out.push(k); } } return t("s_drop_ex", { w: w, list: out.join(sepList()) }); }
  function sepList() { return S.lang === "ar" ? "، " : ", "; }
  function saveSettings(remote) {
    S.updatedAt = Date.now(); LS.set("mt.settings", S); applyLook(); render();
    if (remote !== false) { pushSettingsSoon(); }
  }

  /* ---------- data repo ---------- */
  function gh(path, opt) {
    opt = opt || {};
    return fetch(API + path, {
      method: opt.method || "GET", cache: "no-store", body: opt.body,
      headers: { "Accept": opt.raw ? "application/vnd.github.raw+json" : "application/vnd.github+json", "Authorization": "Bearer " + token(), "X-GitHub-Api-Version": "2022-11-28" }
    });
  }
  function b64(str) { return btoa(unescape(encodeURIComponent(str))); }
  /* a sync file holds one block per metric: "metric=<name> values=<one per line> samples=<one date per line>" */
  function metricBlock(txt, name) {
    var parts = String(txt).split("successfully downloaded")[0].split(/metric=/);
    for (var i = 1; i < parts.length; i++) { var nm = parts[i].match(/^(\S+)/); if (nm && nm[1] === name) { return parts[i]; } }
    return null;
  }
  function minuteStamp(s) {
    var d = dayDate(s), m = String(s).split(" at ")[1]; if (!d || !m) { return null; }
    var tm = m.match(/(\d{1,2})[:.](\d{2})(?:[:.]\d{2})?\s*([AaPp]\.?\s?[Mm]\.?)?/); if (!tm) { return null; }
    var h = Number(tm[1]); if (tm[3]) { var pm = /p/i.test(tm[3]); h = h % 12 + (pm ? 12 : 0); }
    d.setHours(h, Number(tm[2]), 0, 0); return d.getTime();
  }
  function parseMinutes(txt) {
    var b = metricBlock(txt, "active_min"), m = b && b.match(/values=([\s\S]*?)\s*samples=([\s\S]*)$/);
    if (!m) { return []; }
    var vals = m[1].trim().split(/\r?\n/), dates = m[2].trim().split(/\r?\n/), out = [];
    vals.forEach(function (v, i) { var k = Number(String(v).trim()), ts = minuteStamp(dates[i] || ""); if (ts != null && isFinite(k)) { out.push({ t: ts, k: k }); } });
    return out;
  }
  function parseDaily(txt) {
    var blk = /metric=/.test(txt) ? metricBlock(txt, "active_kcal") : String(txt);
    var m = blk && String(blk).split("successfully downloaded")[0].match(/values=([\s\S]*?)\s*samples=([\s\S]*)$/);
    if (!m) { return null; }
    var vals = m[1].trim().split(/\r?\n/).map(function (x) { return Number(x.trim()); });
    var dates = m[2].trim().split(/\r?\n/).map(function (x) { return x.trim().split(" at ")[0]; });
    return vals.map(function (v, i) { return { day: dates[i] || "", kcal: v }; });
  }
  var MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  function dayDate(s) {
    var m = String(s).match(/(\d{1,2})\.?\s+([A-Za-z]{3})[a-z]*\.?\s+(\d{4})/);
    if (!m || !(m[2].toLowerCase() in MONTHS)) { return null; }
    return new Date(Number(m[3]), MONTHS[m[2].toLowerCase()], Number(m[1]));
  }
  function fileTime(name) {
    var m = String(name).match(/^(\d{4})-(\d{2})-(\d{2})_(\d{2})(\d{2})(\d{2})?\./);
    return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0)) : null;
  }
  var reading = false;
  var waitFrom = 0, waitOpen = 0, waitUntil = 0, pollTimer = 0, pruneTimer = 0, lastList = null, pruning = false;
  function freshFile() { /* a name with seconds is compared to the moment the app opened; an older name carries the minute only */
    var ft = data && fileTime(data.file); if (!ft) { return false; }
    return ft.getTime() >= (/_\d{6}\./.test(data.file) ? waitOpen - 5000 : waitFrom);
  }
  function waiting() { return Date.now() < waitUntil && !freshFile(); }
  function expectSync() {
    if (!token()) { return; }
    var n = new Date(); waitOpen = n.getTime(); n.setSeconds(0, 0); waitFrom = n.getTime(); waitUntil = waitOpen + 40000;
    clearTimeout(pruneTimer); pruneTimer = setTimeout(pruneDaily, 50000);
    clearTimeout(pollTimer);
    (function poll() { readLatest(); pollTimer = setTimeout(function () { if (waiting()) { poll(); } else { waitUntil = 0; renderHeadOnly(); } }, 3000); })();
  }
  /* Sync files older than 14 days are removed; every file already carries the last 7 days, and the newest file always stays. */
  function pruneDaily() {
    if (pruning || !token() || !lastList || Date.now() - (LS.get("mt.prune", 0) || 0) < 6 * 3600 * 1000) { return; }
    var cut = new Date(); cut.setDate(cut.getDate() - 14); var ck = dkey(cut);
    var files = lastList.filter(function (e) { return e && e.sha && /^\d{4}-\d{2}-\d{2}_\d{4,6}\.json$/.test(e.name); }).sort(function (a, b) { return a.name < b.name ? -1 : 1; });
    var old = files.slice(0, -1).filter(function (e) { return e.name.slice(0, 10) < ck; }).slice(0, 25);
    LS.set("mt.prune", Date.now());
    if (!old.length) { return; }
    pruning = true;
    (function next(i) {
      if (i >= old.length) { pruning = false; return; }
      gh("daily/" + old[i].name, { method: "DELETE", body: JSON.stringify({ message: "cleanup: sync file older than 14 days", sha: old[i].sha }) })
        .then(function (r) { if (r.ok || r.status === 404) { next(i + 1); } else { pruning = false; } }).catch(function () { pruning = false; });
    })(0);
  }
  function readLatest() {
    if (!token() || reading) { return; }
    var before = data && data.file;
    reading = true; syncState = "busy"; renderHeadOnly();
    gh("daily").then(function (r) {
      if (r.status === 401 || r.status === 403) { throw { auth: true }; }
      if (r.status === 404) { return []; }
      if (!r.ok) { throw { message: "HTTP " + r.status }; }
      return r.json();
    }).then(function (list) {
      lastList = Array.isArray(list) ? list : null;
      var names = (Array.isArray(list) ? list : []).map(function (e) { return e.name; }).filter(function (n) { return /^\d{4}-\d{2}-\d{2}_\d{4,6}\.json$/.test(n); }).sort();
      if (!names.length) { data = null; LS.del("mt.daily"); return null; }
      var last = names[names.length - 1];
      if (data && data.file === last) { return null; }
      return gh("daily/" + last, { raw: true }).then(function (r) { if (!r.ok) { throw { message: "HTTP " + r.status }; } return r.text(); }).then(function (txt) {
        var rows = parseDaily(txt);
        if (rows && rows.length) { data = { file: last, rows: rows, at: Date.now() }; LS.set("mt.daily", data); }
        var ft = fileTime(last); if (G && G.onMinutes && ft) { G.onMinutes(parseMinutes(txt), ft.getTime()); }
      });
    }).then(function () { syncState = "ok"; syncErr = ""; }).catch(function (e) {
      syncState = "err"; syncErr = e && e.auth ? "auth" : "net";
    }).then(function () { reading = false; if ((data && data.file) !== before || syncState === "err") { softRender(); } else { renderHeadOnly(); } });
  }
  function putJson(path, obj, message) {
    return gh(path).then(function (r) {
      if (r.status === 200) { return r.json().then(function (j) { return j.sha; }); }
      if (r.status === 404) { return null; }
      throw { message: "HTTP " + r.status };
    }).then(function (sha) {
      var body = { message: message, content: b64(JSON.stringify(obj)) };
      if (sha) { body.sha = sha; }
      return gh(path, { method: "PUT", body: JSON.stringify(body) });
    }).then(function (r) { if (!r.ok) { throw { message: "HTTP " + r.status }; } });
  }
  var pushTimer = 0;
  function pushSettingsSoon() {
    if (!token()) { return; }
    clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      putJson("app/settings.json", { lang: S.lang, mode: S.mode, theme: S.theme, layout: S.layout, week: S.week, goal: S.goal, kcalTarget: S.kcalTarget, protTarget: S.protTarget, dropPct: S.dropPct, updatedAt: S.updatedAt }, "app: settings").catch(function () {});
    }, 2500);
  }
  function pullSettings() {
    if (!token()) { return; }
    gh("app/settings.json", { raw: true }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (j && j.updatedAt > (S.updatedAt || 0)) {
        ["lang", "mode", "theme", "layout", "week", "goal", "kcalTarget", "protTarget", "dropPct"].forEach(function (k) { if (j[k] !== undefined) { S[k] = j[k]; } });
        S.updatedAt = j.updatedAt; LS.set("mt.settings", S); applyLook(); softRender();
      }
    }).catch(function () {});
  }

  /* ---------- food ---------- */
  var foods = LS.get("mt.foods", null), meals = LS.get("mt.meals", { items: [], updatedAt: 0 }), day = null;
  var openE = {}, foodMode = "text", pick = -1, plate = [], foodMsg = "", fDraft = "", fPhoto = null, rec = null, recBusy = false, pics = {};
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function dkey(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function todayKey() { return dkey(new Date()); }
  function shiftKey(k, n) { var d = new Date(k + "T12:00:00"); d.setDate(d.getDate() + n); return dkey(d); }
  function num(x) { var n = parseFloat(String(x == null ? "" : x).replace(",", ".")); return isFinite(n) ? n : NaN; }
  function has(x) { return typeof x === "number" && isFinite(x); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function loadDay() { var k = todayKey(); if (!day || day.date !== k) { day = LS.get("mt.food." + k, { date: k, entries: [], updatedAt: 0 }); } return day; }
  /* The food tab can show an earlier day; everything it adds, removes or estimates goes to the day on screen. */
  var viewDate = "", other = null;
  function curDay() {
    if (!viewDate || viewDate >= todayKey()) { viewDate = ""; return loadDay(); }
    if (!other || other.date !== viewDate) { other = LS.get("mt.food." + viewDate, { date: viewDate, entries: [], updatedAt: 0 }); }
    return other;
  }
  function storeDay(d) { LS.set("mt.food." + d.date, d); if (day && day.date === d.date) { day = d; } if (other && other.date === d.date) { other = d; } }
  function dayTotals(d) { var s = { kcal: 0, p: 0, c: 0, f: 0, pending: 0, n: 0 }; ((d && d.entries) || []).forEach(function (x) { if (has(x.kcal)) { s.kcal += x.kcal; s.p += x.p || 0; s.c += x.c || 0; s.f += x.f || 0; s.n++; } else { s.pending++; } }); return s; }
  function totals() { return dayTotals(loadDay()); }
  var dayTimer = {}, mealTimer = 0;
  /* the typed or spoken description is only needed until the estimate comes back; it is never kept after that */
  function saveDay(d) {
    d = d || day;
    d.entries.forEach(function (x) { if (x.said && has(x.kcal)) { delete x.said; } });
    var kept = LS.get("mt.food." + d.date, null); if (kept && kept.health && !d.health) { d.health = kept.health; } /* never lose the mark that a day went to Health */
    d.updatedAt = Date.now(); storeDay(d);
    clearTimeout(dayTimer[d.date]); dayTimer[d.date] = setTimeout(function () { putJson("app/food/" + d.date + ".json", d, "app: food " + d.date).catch(function () {}); }, 1500);
  }
  function pullDay(date) {
    if (!token()) { return; }
    gh("app/food/" + date + ".json", { raw: true }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      var d = LS.get("mt.food." + date, null);
      if (j && j.date === date && j.updatedAt > ((d && d.updatedAt) || 0)) { if (d && d.health && !j.health) { j.health = d.health; } storeDay(j); if (other && other.date === date) { other = j; } softRender(); }
    }).catch(function () {});
  }
  function saveMeals() { meals.updatedAt = Date.now(); LS.set("mt.meals", meals); clearTimeout(mealTimer); mealTimer = setTimeout(function () { putJson("app/meals.json", meals, "app: meals").catch(function () {}); }, 1500); }
  function pullFood() {
    if (!token()) { return; }
    var d = loadDay();
    gh("app/food/" + d.date + ".json", { raw: true }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (j && j.date === d.date && j.updatedAt > (d.updatedAt || 0)) { if (d.health && !j.health) { j.health = d.health; } storeDay(j); day = j; softRender(); }
      else if (d.entries.length && (!j || (j.updatedAt || 0) < d.updatedAt)) { putJson("app/food/" + d.date + ".json", d, "app: food " + d.date).catch(function () {}); }
    }).catch(function () {});
    gh("app/meals.json", { raw: true }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (j && j.updatedAt > (meals.updatedAt || 0)) { meals = j; LS.set("mt.meals", j); softRender(); }
    }).catch(function () {});
    if (!foods) {
      gh("app/foods.json", { raw: true }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (j && j.items) { foods = j; LS.set("mt.foods", j); softRender(); }
      }).catch(function () {});
    }
  }
  function norm(s) { return String(s || "").toLowerCase().replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim(); }
  function fname(it) { return S.lang === "ar" ? (it[1] || it[0]) : it[0]; }
  function search(q) {
    var n = norm(q), out = [];
    if (!foods || n.length < 2) { return out; }
    for (var i = 0; i < foods.items.length && out.length < 8; i++) { var it = foods.items[i]; if (norm(it[1]).indexOf(n) >= 0 || norm(it[0]).indexOf(n) >= 0 || norm(it[2]).indexOf(n) >= 0) { out.push(i); } }
    return out;
  }
  function resultsHtml(q) {
    if (!foods) { return '<p class="note">' + t("f_loading") + "</p>"; }
    if (pick >= 0) {
      var it = foods.items[pick];
      return '<div class="pick"><strong>' + esc(fname(it)) + '</strong><p class="note num">' + t("f_per100", { k: it[4], p: it[5] }) + '</p><label class="note" for="fg">' + t("f_grams_lbl") + '</label><input class="field num" id="fg" inputmode="decimal" value="100"><p class="note num" id="fprev">' + prevText(100) + '</p><div class="btns"><button type="button" class="btn press" data-act="addplate">' + t("f_add") + '</button><button type="button" class="btn ghost press" data-act="unpick">' + t("back") + "</button></div></div>";
    }
    var res = search(q);
    if (norm(q).length < 2) { return '<p class="note">' + t("f_hint", { n: foods.items.length }) + "</p>"; }
    if (!res.length) { return '<p class="note">' + t("f_none") + "</p>"; }
    return '<ul class="list">' + res.map(function (i) { var it = foods.items[i]; return '<li><button type="button" class="rowbtn press" data-act="pick" data-i="' + i + '"><span>' + esc(fname(it)) + '</span><span class="note num">' + it[4] + " " + t("kcal") + "</span></button></li>"; }).join("") + "</ul>";
  }
  function prevText(g) { var it = foods.items[pick]; if (!it || !(g > 0)) { return ""; } return t("f_prev", { k: nf(it[4] * g / 100), p: r1(it[5] * g / 100) }); }
  function plateHtml() {
    if (!plate.length) { return ""; }
    var k = 0, p = 0;
    var rows = plate.map(function (x, i) { k += x.kcal; p += x.p; return '<li class="row"><span>' + esc(x.name) + ' <span class="note num">' + nf(x.grams) + " " + t("g") + '</span></span><span class="side2"><strong class="num">' + nf(x.kcal) + '</strong><button type="button" class="x press" aria-label="' + t("remove") + '" data-act="rmplate" data-i="' + i + '">' + svg("x", 18, 2.4) + "</button></span></li>"; }).join("");
    return '<section class="card g"><div class="row" style="min-height:0;align-items:baseline"><h2>' + t("f_plate") + '</h2><span class="note num">' + nf(k) + " " + t("kcal") + ", " + r1(p) + " " + t("g") + " " + t("protein") + '</span></div><ul class="list">' + rows + '</ul><button type="button" class="btn press" data-act="logplate">' + t("f_logplate") + '</button><label class="note" for="mname">' + t("f_mealname") + '</label><input class="field" id="mname" type="text" autocomplete="off"><button type="button" class="btn ghost press" data-act="savemeal">' + t("f_savemeal") + "</button></section>";
  }
  function logHtml(d) {
    d = d || loadDay();
    var e = d.entries, isToday = d.date === todayKey(), title = t(isToday ? "f_today" : "f_day");
    if (!e.length) { return '<section class="card g"><h2>' + title + '</h2><p class="sub">' + t(isToday ? "f_empty" : "f_empty_day") + "</p></section>"; }
    var s = dayTotals(d);
    var rows = e.slice().reverse().map(function (x) {
      var sub = x.kind === "g" ? nf(x.grams) + " " + t("g") : x.kind === "meal" ? t("f_meal") : "";
      var val = has(x.kcal) ? '<strong class="num">' + nf(x.kcal) + "</strong>" : estimating[x.id] ? '<span class="note">' + t("ai_working") + "</span>" : anyKey() ? '<button type="button" class="mini press" data-act="estimate" data-id="' + esc(x.id) + '">' + t("ai_do") + "</button>" : '<span class="note warn">' + t("f_pending") + "</span>";
      var items = x.items && x.items.length ? '<ul class="items">' + x.items.map(function (q, k) { return '<li><span>' + esc(q.n) + (q.q ? ' <span class="note">' + esc(q.q) + "</span>" : "") + '</span><span class="side2"><span class="num">' + nf(q.k) + '</span><button type="button" class="x sm press" aria-label="' + esc(t("it_rm", { n: q.n })) + '" data-act="rmitem" data-id="' + esc(x.id) + '" data-k="' + k + '">' + svg("x", 14, 2.4) + "</button></span></li>"; }).join("") + "</ul>" : "";
      var resplit = x.kind === "text" && x.est && !(x.items && x.items.length) && !estimating[x.id] ? '<button type="button" class="mini ghost press" data-act="estimate" data-id="' + esc(x.id) + '">' + t("it_split") + "</button>" : "";
      /* details (items, the AI's assumptions) stay folded until the meal's name is tapped; an error always shows */
      var det = items + (x.est && x.note ? '<div class="note">' + t("ai_tag", { m: x.est }) + " " + esc(x.note) + "</div>" : "") + resplit + (x.est && x.fb ? '<div class="note warn">' + fbNote(x) + "</div>" : "");
      var open = !!(det && openE[x.id]);
      var extra = (open ? '<div class="edet" id="det-' + esc(x.id) + '">' + det + "</div>" : "") + (x.err && !has(x.kcal) ? '<div class="note warn">' + esc(x.err) + "</div>" : "");
      var label = esc(x.name) + (sub ? ' <span class="note num">' + sub + "</span>" : "");
      var nameEl = det ? '<button type="button" class="ename press" data-act="etoggle" data-id="' + esc(x.id) + '" aria-expanded="' + open + '"><span>' + label + "</span>" + '<span class="chev2">' + svg("down", 16, 2.4) + "</span></button>" : "<span>" + label + "</span>";
      return '<li><div class="row">' + nameEl + '<span class="side2">' + val + '<button type="button" class="x press" aria-label="' + t("remove") + '" data-act="rmentry" data-id="' + esc(x.id) + '">' + svg("x", 18, 2.4) + "</button></span></div>" + extra + "</li>";
    }).join("");
    return '<section class="card g"><div class="row" style="min-height:0;align-items:baseline"><h2>' + title + '</h2><span class="note num">' + nf(s.kcal) + " " + t("kcal") + '</span></div><ul class="list">' + rows + '</ul><p class="note num">' + t("macros", { p: r1(s.p), c: r1(s.c), f: r1(s.f) }) + "</p></section>";
  }
  /* Why an earlier AI key was skipped; names and the provider's English message are isolated so they do not scramble the Arabic sentence. */
  /* ---------- voice and photo for the free-text meal ---------- */
  function mediaRow() {
    var secs = rec ? Math.floor((Date.now() - rec.start) / 1000) : 0, clock = Math.floor(secs / 60) + ":" + ("0" + secs % 60).slice(-2);
    var mic = rec ? '<button type="button" class="btn sm press recon" data-act="recstop"><span class="rdot"></span>' + t("v_stop", { s: '<span class="num" id="recclock" dir="ltr">' + clock + "</span>" }) + "</button>"
      : '<button type="button" class="btn sm ghost press" data-act="recstart"' + (recBusy ? " disabled" : "") + ">" + svg("mic", 17, 2) + " " + t("v_talk") + "</button>";
    var cam = '<label class="btn sm ghost press" for="fphoto">' + svg("cam", 17, 2) + " " + t("ph_add") + '</label><input type="file" id="fphoto" class="vh" accept="image/*" tabindex="-1">';
    var thumb = fPhoto ? '<div class="pthumb"><img src="' + fPhoto.url + '" alt="' + esc(t("ph_alt")) + '"><button type="button" class="circ g press" data-act="phrm" aria-label="' + esc(t("ph_rm")) + '">' + svg("x", 16, 2.6) + '</button><p class="note">' + t("ph_note") + "</p></div>" : "";
    return '<div class="media">' + mic + cam + "</div>" + (recBusy ? '<p class="note" role="status">' + t("v_busy") + "</p>" : "") + thumb;
  }
  function geminiKeys() { return ai.filter(function (p) { return p.type === "gemini"; }); }
  function recStart() {
    if (!geminiKeys().length) { foodMsg = t("v_need_gem"); render(); return; }
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !Ctx) { foodMsg = t("v_nosup"); render(); return; }
    var ctx = new Ctx(); /* made inside the tap, or iOS keeps it silent */
    navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } }).then(function (stream) {
      if (ctx.resume) { ctx.resume(); }
      var src = ctx.createMediaStreamSource(stream), node = ctx.createScriptProcessor(4096, 1, 1), bufs = [];
      node.onaudioprocess = function (ev) { bufs.push(new Float32Array(ev.inputBuffer.getChannelData(0))); };
      src.connect(node); node.connect(ctx.destination);
      rec = { ctx: ctx, stream: stream, src: src, node: node, bufs: bufs, rate: ctx.sampleRate, start: Date.now() };
      rec.tick = setInterval(function () {
        if (!rec) { return; } var s2 = Math.floor((Date.now() - rec.start) / 1000), c = $("recclock");
        if (c) { c.textContent = Math.floor(s2 / 60) + ":" + ("0" + s2 % 60).slice(-2); }
        if (s2 >= 120) { recStop(); }
      }, 500);
      render();
    }).catch(function (e) { try { ctx.close(); } catch (x) {} foodMsg = t(e && (e.name === "NotAllowedError" || e.name === "SecurityError") ? "v_denied" : "v_nosup"); render(); });
  }
  function recStop() {
    if (!rec) { return; }
    var r = rec; rec = null; clearInterval(r.tick);
    try { r.src.disconnect(); r.node.disconnect(); } catch (e) {}
    r.stream.getTracks().forEach(function (tr) { tr.stop(); }); try { r.ctx.close(); } catch (e) {}
    var wav = toWav(r.bufs, r.rate, 16000);
    if (wav.byteLength < 16000) { foodMsg = t("v_empty"); render(); return; }
    recBusy = true; render(); transcribe(abToB64(wav));
  }
  /* 16 kHz mono 16-bit WAV: every Gemini model reads it, whatever format the phone records in */
  function toWav(bufs, rate, out) {
    var len = bufs.reduce(function (a, b) { return a + b.length; }, 0), all = new Float32Array(len), o = 0;
    bufs.forEach(function (b) { all.set(b, o); o += b.length; });
    var ratio = rate / out, n = Math.floor(len / ratio), pcm = new Int16Array(n);
    for (var i = 0; i < n; i++) { var a = Math.floor(i * ratio), b = Math.min(len, Math.floor((i + 1) * ratio)), sum = 0; for (var j = a; j < b; j++) { sum += all[j]; } var v = b > a ? sum / (b - a) : 0; v = Math.max(-1, Math.min(1, v)); pcm[i] = v < 0 ? v * 0x8000 : v * 0x7fff; }
    var buf = new ArrayBuffer(44 + pcm.length * 2), dv = new DataView(buf);
    function str(off, s3) { for (var k = 0; k < s3.length; k++) { dv.setUint8(off + k, s3.charCodeAt(k)); } }
    str(0, "RIFF"); dv.setUint32(4, 36 + pcm.length * 2, true); str(8, "WAVE"); str(12, "fmt "); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, out, true); dv.setUint32(28, out * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); str(36, "data"); dv.setUint32(40, pcm.length * 2, true);
    new Int16Array(buf, 44).set(pcm); return buf;
  }
  function abToB64(buf) { var u = new Uint8Array(buf), s4 = ""; for (var i = 0; i < u.length; i += 0x8000) { s4 += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); } return btoa(s4); }
  function transcribe(b64) {
    var keys = geminiKeys(), errs = [];
    var prompt = "Transcribe this voice note word for word. The speaker usually talks in Egyptian Arabic and sometimes uses English words. Write the Egyptian Arabic in Arabic letters exactly as it is spoken (do not turn it into Modern Standard Arabic), keep English words in Latin letters, and write numbers as digits. Leave out filler sounds and hesitations (like آآ or ممم), false starts and words repeated by mistake, but keep every food, drink, amount and detail. Reply with the transcript only, with no quotes and no other text. If there is no speech, reply with an empty message.";
    function attempt(i) {
      if (i >= keys.length) { return Promise.reject({ message: errs.join(" / ") }); }
      return run(keys[i], function (model) {
        return api(keys[i], "models/" + encodeURIComponent(model) + ":generateContent", { contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: "audio/wav", data: b64 } }] }] }).then(findText);
      }).then(function (res) { return res.v; }).catch(function (e) { errs.push(keys[i].name + ": " + String((e && e.message) || "network").slice(0, 160)); return attempt(i + 1); });
    }
    attempt(0).then(function (txt) {
      txt = String(txt || "").trim();
      if (!txt) { foodMsg = t("v_empty"); return; }
      fDraft = (fDraft ? fDraft.replace(/\s+$/, "") + " " : "") + txt;
    }).catch(function (e) { foodMsg = t("v_fail", { m: e.message }); }).then(function () { recBusy = false; render(); var ta = $("ftext"); if (ta && fDraft) { ta.scrollTop = ta.scrollHeight; } });
  }
  function readPhoto(file) {
    if (!file) { return; }
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function () {
      var max = 1280, w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, max / Math.max(w, h));
      var cv = document.createElement("canvas"); cv.width = Math.round(w * k); cv.height = Math.round(h * k);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
      var data = cv.toDataURL("image/jpeg", 0.82);
      fPhoto = { url: data, b64: data.split(",")[1], mime: "image/jpeg" }; foodMsg = ""; render();
    };
    img.onerror = function () { URL.revokeObjectURL(url); foodMsg = t("ph_bad"); render(); };
    img.src = url;
  }
  function fbNote(x) {
    var v = { f: x.fb.split(":")[0], why: x.fb.slice(x.fb.indexOf(":") + 1).trim(), m: x.est };
    return esc(t("ai_fb", { f: "\u0001f", m: "\u0001m" })).replace(/\u0001(f|m)/g, function (_, k) { return '<bdi dir="auto">' + esc(v[k]) + "</bdi>"; }) + '<span class="why" dir="auto">' + esc(v.why) + "</span>";
  }
  function foodView() {
    var cd = curDay(), past = cd.date !== todayKey();
    var dateStr = new Date(cd.date + "T12:00:00").toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" });
    var chip = '<button type="button" class="chip g press' + (past ? " on" : "") + '" data-act="calopen" aria-haspopup="dialog" aria-label="' + t("cal_open") + '">' + svg("cal", 17, 2) + "<span>" + (past ? esc(new Date(cd.date + "T12:00:00").toLocaleDateString(locale(), { day: "numeric", month: "short" })) : t("today")) + "</span></button>";
    var h = head(dateStr, t("tab_food"), token() ? chip : "");
    if (!token()) { return h + '<section class="card hero g"><h2>' + t("need_link_h") + '</h2><p class="sub">' + t("need_link_p") + '</p><button type="button" class="btn press" data-go="set-data">' + t("open_settings") + "</button></section>"; }
    var tabs = '<div class="seg c3" role="group">' + [["text", t("f_text")], ["grams", t("f_grams")], ["meals", t("f_meals")]].map(function (o) { return '<button type="button" class="press" data-act="fmode" data-val="' + o[0] + '" aria-pressed="' + (foodMode === o[0]) + '">' + o[1] + "</button>"; }).join("") + "</div>";
    var body;
    if (foodMode === "text") {
      body = '<section class="card g"><label for="ftext"><strong>' + t("f_what") + '</strong></label><textarea class="field area" id="ftext" rows="3" placeholder="' + t("f_text_ph") + '">' + esc(fDraft) + "</textarea>" + mediaRow() + '<div class="grid2"><div><label class="note" for="fk">' + t("f_kcal_opt") + '</label><input class="field num" id="fk" inputmode="decimal"></div><div><label class="note" for="fp">' + t("f_prot_opt") + '</label><input class="field num" id="fp" inputmode="decimal"></div></div><p class="note">' + t("f_text_note") + '</p><button type="button" class="btn press" data-act="logtext"' + (rec || recBusy ? " disabled" : "") + ">" + t("add") + "</button></section>";
    } else if (foodMode === "grams") {
      body = '<section class="card g"><label class="note" for="fq">' + t("f_search") + '</label><input class="field" id="fq" type="search" autocomplete="off"' + (pick >= 0 ? ' style="display:none"' : "") + '><div id="fres">' + resultsHtml("") + "</div></section>" + plateHtml();
    } else {
      var ms = meals.items || [];
      body = '<section class="card g"><h2>' + t("f_meals") + "</h2>" + (ms.length ? '<ul class="list">' + ms.map(function (m, i) { return '<li class="row"><button type="button" class="rowbtn press" data-act="logmeal" data-i="' + i + '"><span>' + esc(m.name) + '</span><span class="note num">' + nf(m.kcal) + " " + t("kcal") + ", " + r1(m.p) + " " + t("g") + '</span></button><button type="button" class="x press" aria-label="' + t("remove") + '" data-act="rmmeal" data-i="' + i + '">' + svg("x", 18, 2.4) + "</button></li>"; }).join("") + "</ul>" : '<p class="sub">' + t("f_nomeals") + "</p>") + "</section>";
    }
    var st = "";
    if (past) {
      var tot = dayTotals(cd);
      if (cd.health && !cd.health.none) { st = t("h_sent_note", { k: nf(cd.health.kcal) }); }
      else if (!cd.health && tot.pending && !cd.sendAnyway) { st = t("h_hold_note"); }
      else if (!cd.health && tot.n && !graceOver(cd)) { st = t("h_grace_note"); }
    }
    return h + (st ? '<p class="note warn" style="padding:0 6px">' + esc(st) + "</p>" : "") + tabs + (foodMsg ? '<p class="note ok" role="status" style="padding:0 6px">' + esc(foodMsg) + "</p>" : "") + body + logHtml(cd) + calHtml();
  }
  /* ---------- first day of the week: the user's choice, or what the phone's region says (0 = Sunday ... 6 = Saturday) ---------- */
  var FIX = { sat: 6, sun: 0, mon: 1 };
  function deviceWeek() {
    var loc = "";
    try { loc = (navigator.languages && navigator.languages[0]) || navigator.language || Intl.DateTimeFormat().resolvedOptions().locale || ""; } catch (e) {}
    try {
      var L = new Intl.Locale(loc), info = typeof L.getWeekInfo === "function" ? L.getWeekInfo() : L.weekInfo; /* firstDay: 1 = Monday ... 7 = Sunday */
      if (info && info.firstDay >= 1 && info.firstDay <= 7) { return { day: info.firstDay % 7, loc: loc }; }
    } catch (e) {}
    return { day: null, loc: loc };
  }
  function weekStart() {
    if (FIX.hasOwnProperty(S.week)) { return FIX[S.week]; }
    var d = deviceWeek().day; return d === null ? (S.lang === "ar" ? 6 : 1) : d;
  }
  function dayName(n) { return new Date(2023, 0, 1 + n, 12).toLocaleDateString(locale(), { weekday: "long" }); } /* 1 Jan 2023 was a Sunday */
  var AR_SHORT = ["أحد", "اتنين", "تلات", "أربع", "خميس", "جمعة", "سبت"];
  function dayShort(n) { return S.lang === "ar" ? AR_SHORT[n] : new Date(2023, 0, 1 + n, 12).toLocaleDateString(locale(), { weekday: "short" }); }

  /* ---------- calendar: choose the day the food tab shows ---------- */
  var calOpen = false, calMonth = "", calStill = false;
  function monthMarks(ym) {
    var m = {}, today = todayKey();
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || "";
        if (k.indexOf("mt.food." + ym) !== 0) { continue; }
        var d = LS.get(k, null); if (!d || !d.entries || !d.entries.length) { continue; }
        m[d.date] = (d.date < today && !d.health && !d.sendAnyway && dayTotals(d).pending) ? "hold" : "has";
      }
    } catch (e) {}
    return m;
  }
  function calHtml() {
    if (!calOpen) { return ""; }
    var today = todayKey(), sel = curDay().date, ym = calMonth || sel.slice(0, 7);
    var y = +ym.slice(0, 4), mo = +ym.slice(5, 7) - 1, first = new Date(y, mo, 1, 12), n = new Date(y, mo + 1, 0).getDate();
    var start = weekStart();
    var lead = (first.getDay() - start + 7) % 7, marks = monthMarks(ym), i, wk = "", cells = "", any = { has: 0, hold: 0 };
    for (i = 0; i < 7; i++) { wk += "<span>" + esc(dayShort((start + i) % 7)) + "</span>"; }
    for (i = 0; i < lead; i++) { cells += "<span></span>"; }
    for (i = 1; i <= n; i++) {
      var k = ym + "-" + pad(i), mk = marks[k]; if (mk) { any[mk]++; }
      cells += '<button type="button" class="cday press' + (k === sel ? " sel" : "") + (k === today ? " tod" : "") + '" data-act="calpick" data-d="' + k + '"' + (k > today ? " disabled" : "") + ' aria-pressed="' + (k === sel) + '" aria-label="' + esc(new Date(k + "T12:00:00").toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" })) + (mk ? ", " + t(mk === "hold" ? "cal_hold" : "cal_has") : "") + '">' + nf(i) + (mk ? '<i class="dot' + (mk === "hold" ? " hold" : "") + '"></i>' : "") + "</button>";
    }
    var legend = (any.has || any.hold) ? '<p class="legend">' + (any.has ? '<span><i class="dot"></i>' + t("cal_has") + "</span>" : "") + (any.hold ? '<span><i class="dot hold"></i>' + t("cal_hold") + "</span>" : "") + "</p>" : "";
    var still = calStill ? ' style="animation:none"' : "";
    return '<div class="scrim" data-act="calclose"' + still + '></div><section class="cal g"' + still + ' role="dialog" aria-modal="true" aria-label="' + t("cal_open") + '">' +
      '<div class="calhead"><button type="button" class="circ press flip" data-act="calprev" aria-label="' + t("cal_prev") + '">' + svg("back", 20, 2.4) + '</button><h2 aria-live="polite">' + esc(first.toLocaleDateString(locale(), { month: "long", year: "numeric" })) + '</h2><button type="button" class="circ press flop" data-act="calnext" aria-label="' + t("cal_next") + '"' + (ym >= today.slice(0, 7) ? " disabled" : "") + ">" + svg("back", 20, 2.4) + "</button></div>" +
      '<div class="wk" aria-hidden="true">' + wk + '</div><div class="grid">' + cells + "</div>" + legend +
      (sel !== today || ym !== today.slice(0, 7) ? '<button type="button" class="btn ghost press" data-act="calpick" data-d="' + today + '">' + t("today") + "</button>" : "") + "</section>";
  }
  function calFocus() { var f = document.querySelector(calOpen ? ".cal .cday.sel:not(:disabled), .cal .cday.tod" : '[data-act="calopen"]'); if (f && f.focus) { f.focus(); } }
  function addEntry(x) { var d = curDay(); x.id = "e" + Date.now() + Math.floor(Math.random() * 1000); x.t = (d.date === todayKey() ? new Date() : new Date(d.date + "T12:00:00")).toISOString(); d.entries.push(x); saveDay(d); return x.id; }
  function foodAct(act, el) {
    foodMsg = "";
    if (act === "fmode") { foodMode = el.getAttribute("data-val"); pick = -1; }
    else if (act === "calopen") { calOpen = true; calMonth = curDay().date.slice(0, 7); render(); calFocus(); return true; }
    else if (act === "calclose") { calOpen = false; render(); calFocus(); return true; }
    else if (act === "calprev" || act === "calnext") { var cm = new Date(+calMonth.slice(0, 4), +calMonth.slice(5, 7) - 1 + (act === "calprev" ? -1 : 1), 1, 12); calMonth = dkey(cm).slice(0, 7); calStill = true; render(); calStill = false; var nb = document.querySelector('[data-act="' + act + '"]:not(:disabled)') || document.querySelector('[data-act="calprev"]'); if (nb) { nb.focus(); } return true; }
    else if (act === "calpick") {
      var pd = el.getAttribute("data-d"); if (pd > todayKey()) { return true; }
      viewDate = pd === todayKey() ? "" : pd; calOpen = false; pick = -1;
      if (viewDate) { pullDay(viewDate); }
      render(); calFocus(); window.scrollTo(0, 0); return true;
    }
    else if (act === "recstart") { fDraft = $("ftext") ? $("ftext").value : fDraft; recStart(); return true; }
    else if (act === "recstop") { fDraft = $("ftext") ? $("ftext").value : fDraft; recStop(); return true; }
    else if (act === "phrm") { fDraft = $("ftext") ? $("ftext").value : fDraft; fPhoto = null; }
    else if (act === "logtext") {
      var txt = ($("ftext").value || "").trim(); if (!txt && !fPhoto) { return; }
      if (fPhoto && !anyKey()) { fDraft = $("ftext").value; foodMsg = t("ph_nokey"); render(); return true; }
      var k = num($("fk").value), p = num($("fp").value), photo = fPhoto;
      var en = { kind: "text", name: (txt || t("ph_meal")).slice(0, 200), kcal: isFinite(k) ? k : null, p: isFinite(p) ? p : 0, c: 0, f: 0 };
      if (txt && !isFinite(k)) { en.said = txt.slice(0, 600); }
      if (photo) { en.photo = true; if (!txt) { en.named = false; } }
      var last = addEntry(en), ld = curDay();
      if (photo) { pics[last] = photo; }
      fDraft = ""; fPhoto = null;
      foodMsg = t(isFinite(k) ? "f_logged" : anyKey() ? "f_logged_ai" : "f_logged_pending");
      if (!isFinite(k) && anyKey()) { setTimeout(function () { estimate(last, ld); }, 50); }
    }
    else if (act === "pick") { pick = Number(el.getAttribute("data-i")); }
    else if (act === "unpick") { pick = -1; }
    else if (act === "addplate") {
      var g = num($("fg").value), it = foods.items[pick]; if (!(g > 0) || !it) { return; }
      plate.push({ name: fname(it), en: it[0], grams: g, kcal: r1(it[4] * g / 100), p: r1(it[5] * g / 100), c: r1(it[6] * g / 100), f: r1(it[7] * g / 100) }); pick = -1;
    }
    else if (act === "rmplate") { plate.splice(Number(el.getAttribute("data-i")), 1); }
    else if (act === "logplate") { plate.forEach(function (x) { addEntry({ kind: "g", name: x.name, en: x.en, grams: x.grams, kcal: x.kcal, p: x.p, c: x.c, f: x.f }); }); plate = []; foodMsg = t("f_logged"); }
    else if (act === "savemeal") {
      var nm = ($("mname").value || "").trim(); if (!nm || !plate.length) { return; }
      var m = { id: "m" + Date.now(), name: nm.slice(0, 60), items: plate.slice(), kcal: 0, p: 0, c: 0, f: 0 };
      plate.forEach(function (x) { m.kcal += x.kcal; m.p += x.p; m.c += x.c; m.f += x.f; });
      m.kcal = r1(m.kcal); m.p = r1(m.p); m.c = r1(m.c); m.f = r1(m.f);
      meals.items = (meals.items || []).concat([m]); saveMeals(); foodMsg = t("f_mealsaved");
    }
    else if (act === "logmeal") { var mm = meals.items[Number(el.getAttribute("data-i"))]; if (mm) { addEntry({ kind: "meal", name: mm.name, kcal: mm.kcal, p: mm.p, c: mm.c, f: mm.f }); foodMsg = t("f_logged"); } }
    else if (act === "rmmeal") { meals.items.splice(Number(el.getAttribute("data-i")), 1); saveMeals(); }
    else if (act === "etoggle") { var oid = el.getAttribute("data-id"); if (openE[oid]) { delete openE[oid]; } else { openE[oid] = true; } }
    else if (act === "rmitem") {
      var dd = view === "food" ? curDay() : loadDay(), ee = dd.entries.filter(function (z) { return z.id === el.getAttribute("data-id"); })[0], kk = Number(el.getAttribute("data-k"));
      if (ee && ee.items && ee.items[kk]) { ee.items.splice(kk, 1); if (ee.items.length) { sumItems(ee); saveDay(dd); } else { dd.entries = dd.entries.filter(function (z) { return z !== ee; }); saveDay(dd); } }
    }
    else if (act === "estimate") { estimate(el.getAttribute("data-id"), view === "food" ? curDay() : loadDay()); return true; }
    else if (act === "rmentry") { var rd = view === "food" ? curDay() : loadDay(), id = el.getAttribute("data-id"); rd.entries = rd.entries.filter(function (x) { return x.id !== id; }); saveDay(rd); }
    else { return false; }
    render(); return true;
  }

  /* ---------- Health: a finished day goes to the phone's inbox once, as day totals ----------
     The Shortcut cannot delete from Health, so a day is sent only after it is over, and never twice:
     the day is marked before the request leaves; if the request is cut off the day is left as "unsure" for the user to decide. */
  var healthBusy = false, healthErr = "";
  function closedDays() {
    var out = [], today = todayKey();
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var m = /^mt\.food\.(\d{4}-\d{2}-\d{2})$/.exec(localStorage.key(i) || "");
        if (m && m[1] < today) { var d = LS.get("mt.food." + m[1], null); if (d && d.date === m[1] && d.entries && d.entries.length) { out.push(d); } }
      }
    } catch (e) {}
    return out.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  }
  function healthState() {
    var st = { ready: [], held: [], unsure: [], grace: [], last: null };
    closedDays().forEach(function (d) {
      var s = dayTotals(d);
      if (d.health) {
        if (d.health.state === "sending") { st.unsure.push(d); }
        else if (!d.health.none && (!st.last || d.date > st.last.date)) { st.last = d; }
      } else if (s.pending && !d.sendAnyway) { st.held.push({ d: d, n: s.pending }); }
      else if (s.n) { (graceOver(d) ? st.ready : st.grace).push(d); }
    });
    return st;
  }
  /* Yesterday is held until 12 noon so a late meal can still be added before the day goes to Health, which cannot be corrected later. */
  function graceOver(d) { return !!d.sendNow || d.date < shiftKey(todayKey(), -1) || new Date().getHours() >= 12; }
  function keepDay(d) { d.updatedAt = Date.now(); storeDay(d); return putJson("app/food/" + d.date + ".json", d, "app: food " + d.date).catch(function () {}); }
  function inboxId(j) { try { return JSON.parse(decodeURIComponent(escape(atob(String(j.content || "").replace(/\s/g, ""))))).id || ""; } catch (e) { return ""; } }
  function pushHealth() {
    if (!token() || healthBusy) { return; }
    var st = healthState(), d = st.ready[0];
    if (!d) { pushWorkout(); return; }
    var s = dayTotals(d), body = { id: "food-" + d.date, t: d.date + " 21:00", kcal: Math.round(s.kcal), p: r1(s.p), c: r1(s.c), f: r1(s.f) };
    if (![body.kcal, body.p, body.c, body.f].every(has)) { return; }
    healthBusy = true;
    gh("inbox/pending.json").then(function (r) {
      if (r.status === 200) { throw { skip: true }; }
      if (r.status !== 404) { throw { skip: true, message: "HTTP " + r.status }; }
      d.health = { state: "sending", at: Date.now(), kcal: body.kcal, p: body.p, c: body.c, f: body.f, skipped: s.pending };
      storeDay(d);
      return gh("inbox/pending.json", { method: "PUT", body: JSON.stringify({ message: "inbox: food " + d.date, content: b64(JSON.stringify(body)) }) }).then(function (r2) {
        if (!r2.ok) { delete d.health; storeDay(d); throw { skip: true, message: "HTTP " + r2.status }; }
        d.health.state = "queued"; healthErr = "";
        return keepDay(d);
      });
    }).catch(function (e) { if (e && e.message) { healthErr = e.message; } else if (!(e && e.skip)) { healthErr = "network"; } })
      .then(function () { healthBusy = false; softRender(); });
  }
  /* A finished workout goes through the same single inbox slot: kind "workout" sends it to the health-workout shortcut via health-route. */
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function stamp(ms) { var d = new Date(ms); return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate()) + " " + two(d.getHours()) + ":" + two(d.getMinutes()); }
  function pushWorkout() {
    if (!G || !token() || healthBusy) { return; }
    var w = G.hList("wait")[0]; if (!w || !w.start || !w.end) { return; }
    var body = { id: "workout-" + w.id, kind: "workout", t: stamp(w.start), min: Math.max(1, Math.round((w.end - w.start) / 60000)) };
    healthBusy = true;
    gh("inbox/pending.json").then(function (r) {
      if (r.status !== 404) { throw { skip: true, message: r.status === 200 ? "" : "HTTP " + r.status }; }
      G.hSet(w, "sending");
      return gh("inbox/pending.json", { method: "PUT", body: JSON.stringify({ message: "inbox: workout " + w.id, content: b64(JSON.stringify(body)) }) }).then(function (r2) {
        if (!r2.ok) { G.hSet(w, "wait"); throw { skip: true, message: "HTTP " + r2.status }; }
        G.hSet(w, "queued"); healthErr = "";
      });
    }).catch(function (e) { if (e && e.message) { healthErr = e.message; } else if (!(e && e.skip)) { healthErr = "network"; } })
      .then(function () { healthBusy = false; softRender(); });
  }
  function checkUnsure() {
    if (token() && G && !healthBusy && G.hList("sending").length) {
      gh("inbox/pending.json").then(function (r) { return r.status === 200 ? r.json() : null; }).then(function (j) {
        var id = j ? inboxId(j) : "";
        G.hList("sending").forEach(function (w) { G.hSet(w, id === "workout-" + w.id ? "queued" : "unsure"); });
        softRender();
      }).catch(function () {});
    }
    if (!token()) { return; }
    var u = healthState().unsure; if (!u.length) { return; }
    gh("inbox/pending.json").then(function (r) { return r.status === 200 ? r.json() : null; }).then(function (j) {
      var id = j ? inboxId(j) : "";
      u.forEach(function (d) { if (id === "food-" + d.date) { d.health.state = "queued"; keepDay(d); } });
      softRender();
    }).catch(function () {});
  }
  function healthAct(act, el) {
    if (act !== "hanyway" && act !== "hagain" && act !== "harrived" && act !== "hnow") { return false; }
    var date = el.getAttribute("data-d"), d = closedDays().filter(function (x) { return x.date === date; })[0];
    if (!d) { return true; }
    if (act === "hanyway") { if (dayTotals(d).n) { d.sendAnyway = true; } else { d.health = { state: "queued", none: true, at: Date.now(), skipped: dayTotals(d).pending }; } }
    else if (act === "hagain") { delete d.health; }
    else if (act === "hnow") { d.sendNow = true; }
    else { d.health.state = "queued"; }
    keepDay(d); render(); pushHealth();
    return true;
  }
  function dayLabel(k) { var d = new Date(k + "T12:00:00"); return isNaN(d) ? k : d.toLocaleDateString(locale(), { weekday: "short", day: "numeric", month: "short" }); }
  function healthCard() {
    var st = healthState();
    var h = '<p class="note">' + t("h_note") + '</p><div class="row"><span>' + t("h_last") + '</span><span class="sub num">' + (st.last ? esc(dayLabel(st.last.date)) + ", " + t("h_kcal", { k: nf(st.last.health.kcal) }) : t("none")) + "</span></div>";
    if (st.ready.length) { h += '<div class="row"><span>' + t("h_wait") + '</span><span class="sub num">' + st.ready.length + "</span></div>"; }
    st.grace.forEach(function (d) { h += '<p class="note">' + esc(t("h_grace")) + '</p><button type="button" class="btn ghost press" data-act="hnow" data-d="' + d.date + '">' + t("h_now") + "</button>"; });
    st.held.forEach(function (x) { h += '<p class="note warn">' + esc(t("h_held", { d: dayLabel(x.d.date), n: x.n })) + '</p><button type="button" class="btn ghost press" data-act="hanyway" data-d="' + x.d.date + '">' + t("h_anyway") + "</button>"; });
    st.unsure.forEach(function (d) { h += '<p class="note warn">' + esc(t("h_unsure", { d: dayLabel(d.date) })) + '</p><div class="btns"><button type="button" class="btn ghost press" data-act="harrived" data-d="' + d.date + '">' + t("h_arrived") + '</button><button type="button" class="btn ghost press" data-act="hagain" data-d="' + d.date + '">' + t("h_again") + "</button></div>"; });
    if (healthErr) { h += '<p class="note warn" role="status">' + esc(t("h_err", { m: healthErr })) + "</p>"; }
    return h;
  }

  /* ---------- estimate free-text meals with the person's own keys, tried in list order ---------- */
  var GEM = "https://generativelanguage.googleapis.com/v1beta/", CLA = "https://api.anthropic.com/v1/", aiMsg = {}, estimating = {}, addType = "claude";
  var ai = LS.get("mt.ai", null);
  if (!ai) {
    ai = [];
    if (LS.get("mt.ckey", "")) { ai.push({ id: "p" + Date.now(), name: "Claude", type: "claude", key: LS.get("mt.ckey", "") }); }
    if (LS.get("mt.gkey", "")) { ai.push({ id: "p" + (Date.now() + 1), name: "Gemini", type: "gemini", key: LS.get("mt.gkey", "") }); }
    LS.set("mt.ai", ai); LS.del("mt.ckey"); LS.del("mt.gkey"); LS.del("mt.cmodel"); LS.del("mt.gmodel");
  }
  function saveAi() { LS.set("mt.ai", ai); }
  function anyKey() { return ai.length > 0; }
  function call(url, headers, body) {
    return fetch(url, { method: body ? "POST" : "GET", cache: "no-store", headers: headers, body: body ? JSON.stringify(body) : undefined })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { throw { message: (j.error && (j.error.message || j.error)) || ("HTTP " + r.status), status: r.status, code: String((j.error && (j.error.status || j.error.type)) || ""), detail: j.error && j.error.details ? JSON.stringify(j.error.details).slice(0, 2000) : "" }; } return j; }); });
  }
  function api(p, path, body) {
    if (p.type === "claude") { return call(CLA + path, { "x-api-key": p.key, "anthropic-version": "2023-06-01", "content-type": "application/json", "anthropic-dangerous-direct-browser-access": "true" }, body); }
    if (p.type === "gemini") { return call(GEM + path, { "x-goog-api-key": p.key, "Content-Type": "application/json" }, body); }
    return call(String(p.base || "https://api.openai.com/v1").replace(/\/+$/, "") + "/" + path, { "Authorization": "Bearer " + p.key, "Content-Type": "application/json" }, body);
  }
  function rank(n) { var m = n.match(/(\d+)(?:[.-](\d)(?!\d))?/); return m ? parseFloat(m[1] + "." + (m[2] || "0")) : 0; }
  /* every key gets a list of models to try, best first. When a model is out of quota or busy, the request goes to the next model of the same key, then to the next key.
     A model that ran out of quota rests: until the daily reset (midnight Pacific time, when Google resets free-tier daily quotas) if the error names a daily limit, otherwise for a minute. */
  function lite(n) { return /lite/.test(n) ? 1 : 0; }
  function chainOf(p) {
    if (p.model) { return Promise.resolve([p.model]); }
    if (p.type === "openai") { return Promise.reject({ message: "model name is missing" }); }
    if (p.chain && p.chain.length && Date.now() - (p.chainAt || 0) < 864e5) { return Promise.resolve(p.chain); }
    var fallback = p.type === "claude" ? ["claude-haiku-5-5"] : ["gemini-3.5-flash", "gemini-2.5-flash", "gemini-2.5-flash-lite"];
    var list = p.type === "claude"
      ? api(p, "models?limit=100").then(function (j) { return (j.data || []).map(function (m) { return String(m.id || ""); }).filter(function (n) { return /haiku/.test(n); }); })
      : api(p, "models?pageSize=200").then(function (j) { return (j.models || []).filter(function (m) { return !m.supportedGenerationMethods || m.supportedGenerationMethods.indexOf("generateContent") >= 0; }).map(function (m) { return String(m.name || "").replace(/^models\//, ""); }).filter(function (n) { return /^gemini-[\d.]+-flash/.test(n) && !/image|tts|audio|live|embedding|native/.test(n); }); });
    return list.then(function (names) {
      names.sort(function (a, b) { return rank(b) - rank(a) || lite(a) - lite(b) || a.length - b.length; });
      if (!names.length) { return fallback; }
      p.chain = names.slice(0, 8); p.chainAt = Date.now(); delete p.auto; saveAi(); return p.chain;
    }).catch(function () { return fallback; });
  }
  function coolKey(p, m) { return p.id + "|" + m; }
  function cooling() { var c = LS.get("mt.ai.cool", {}), now = Date.now(), out = {}; Object.keys(c).forEach(function (k) { if (c[k] > now) { out[k] = c[k]; } }); return out; }
  function nextPacificMidnight() {
    var now = new Date(), f = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hour12: false, hour: "numeric", minute: "numeric", second: "numeric" }).formatToParts(now);
    var g = function (k) { return Number((f.filter(function (x) { return x.type === k; })[0] || {}).value) || 0; };
    var passed = ((g("hour") % 24) * 3600 + g("minute") * 60 + g("second")) * 1000;
    return now.getTime() + 864e5 - passed + 60000;
  }
  function rest(p, m, err) {
    var c = cooling(), msg = String((err && err.message) || "") + " " + String((err && err.detail) || "");
    c[coolKey(p, m)] = /per ?day|PerDay|daily/i.test(msg) ? nextPacificMidnight() : Date.now() + 60000;
    LS.set("mt.ai.cool", c);
  }
  function quota(e) { return !!e && (e.status === 429 || /RESOURCE_EXHAUSTED|rate_limit|quota/i.test(String(e.code) + " " + String(e.message))); }
  function busy(e) { return !!e && (e.status === 503 || e.status === 500 || e.status === 529 || /UNAVAILABLE|overloaded|INTERNAL/i.test(String(e.code) + " " + String(e.message))); }
  function gone(e) { return !!e && (e.status === 404 || /NOT_FOUND|not_found_error/i.test(String(e.code))); }
  /* run(p, fn): fn(model) does one request. Resolves { v: answer, model, skipped: ["model: reason", ...] } */
  function run(p, fn) {
    return chainOf(p).then(function (names) {
      var c = cooling(), skipped = [], tried = 0;
      var order = names.filter(function (m) { return !c[coolKey(p, m)]; });
      if (!order.length) { order = names.slice(0, 1); skipped.push(t("ai_resting")); }
      function step(k) {
        if (k >= order.length) { return Promise.reject({ message: skipped.join(" / ") || "no model" }); }
        var m = order[k]; tried++;
        return fn(m).then(function (v) { return { v: v, model: m, skipped: skipped }; }, function (e) {
          var why = String((e && e.message) || "network").slice(0, 140);
          if (quota(e)) { rest(p, m, e); skipped.push(m + ": " + why); return step(k + 1); }
          if (busy(e)) { skipped.push(m + ": " + why); return step(k + 1); }
          if (gone(e) && !p.model) { p.chain = (p.chain || []).filter(function (x) { return x !== m; }); saveAi(); skipped.push(m + ": " + why); return step(k + 1); }
          throw { message: (skipped.length ? skipped.join(" / ") + " / " : "") + m + ": " + why };
        });
      }
      return step(0);
    });
  }
  function findText(o) {
    if (!o || typeof o === "string") { return ""; }
    if (Array.isArray(o)) { return o.map(findText).join(""); }
    var out = typeof o.text === "string" ? o.text : "";
    Object.keys(o).forEach(function (k) { if (k !== "text" && typeof o[k] === "object") { out += findText(o[k]); } });
    return out;
  }
  function ask(p, prompt, img) {
    return run(p, function (model) {
      if (p.type === "claude") { return api(p, "messages", { model: model, max_tokens: 600, messages: [{ role: "user", content: img ? [{ type: "image", source: { type: "base64", media_type: img.mime, data: img.b64 } }, { type: "text", text: prompt }] : prompt }] }).then(findText); }
      if (p.type === "gemini") { return api(p, "models/" + encodeURIComponent(model) + ":generateContent", { contents: [{ parts: img ? [{ inline_data: { mime_type: img.mime, data: img.b64 } }, { text: prompt }] : [{ text: prompt }] }] }).then(findText); }
      return api(p, "chat/completions", { model: model, messages: [{ role: "user", content: img ? [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: "data:" + img.mime + ";base64," + img.b64 } }] : prompt }] }).then(function (j) { var c = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content; return typeof c === "string" ? c : findText(c); });
    });
  }
  function sumItems(e) { ["k", "p", "c", "f"].forEach(function (k) { var v = r1(e.items.reduce(function (a, q) { return a + (Number(q[k]) || 0); }, 0)); e[k === "k" ? "kcal" : k] = v; }); }
  function estimate(id, d) {
    d = d || loadDay();
    var e = d.entries.filter(function (x) { return x.id === id; })[0], provs = ai.slice();
    if (!e || !provs.length || estimating[id]) { return; }
    estimating[id] = true; delete e.err; softRender();
    var img = pics[id] || null, desc = e.named === false ? "" : (e.said || e.name);
    if (!e.said && e.named !== false) { e.said = e.name; }
    var en = S.lang === "en", LN = en ? "English" : "Egyptian Arabic";
    var shape = "Reply with JSON only, no markdown and no extra text, in exactly this shape: {\"title\": \"a short name for the whole meal in " + LN + ", 2 to 5 words, like " + (en ? "Eggs and potato breakfast" : "فطار بيض وبطاطس") + "\", \"items\": [{\"name\": \"the food in " + LN + "\", \"qty\": \"the amount in " + LN + ", like " + (en ? "4 eggs or a small plate or 150 g" : "4 بيضات or طبق صغير or 150 جرام") + "\", \"kcal\": number, \"protein_g\": number, \"carbs_g\": number, \"fat_g\": number}], \"assumptions\": \"one short sentence in " + LN + " naming the sizes you assumed\"}. Write every text field in " + LN + " even if the person wrote or spoke another language. Make one item per separate food or drink the person had (each egg dish, bread, cheese, drink and so on is its own item; oil or sugar used in a food belongs to that food). Ignore filler words, hesitations and repeated words in the description.";
    var prompt = img ? "You estimate nutrition for one meal shown in the attached photo. The person ate what is in the photo" + (desc ? " and described it (in Egyptian Arabic or English) like this: " + desc + ". Trust the description for anything the photo cannot show, such as hidden ingredients, oil, sugar or how much of the plate they ate." : ".") + " Use typical Egyptian home or restaurant portions to judge sizes. " + shape
      : "You estimate nutrition for one meal that a person describes in Egyptian Arabic or English, often spoken and transcribed. Use typical Egyptian home or restaurant portions when sizes are not given. " + shape + " Meal: " + desc;
    var errs = [];
    function attempt(i) {
      if (i >= provs.length) { return Promise.reject({ message: errs.join(" / ") }); }
      return ask(provs[i], prompt, img).then(function (res) {
        var txt = res.v; res.skipped.forEach(function (x) { errs.push(provs[i].name + " " + x); });
        var m = String(txt).match(/\{[\s\S]*\}/), o = m ? JSON.parse(m[0]) : null;
        var its = o && Array.isArray(o.items) ? o.items.filter(function (q) { return q && q.name && has(Number(q.kcal)); }).slice(0, 20).map(function (q) {
          return { n: String(q.name).slice(0, 60), q: String(q.qty || "").slice(0, 40), k: r1(Number(q.kcal)), p: r1(Number(q.protein_g) || 0), c: r1(Number(q.carbs_g) || 0), f: r1(Number(q.fat_g) || 0) };
        }) : [];
        if (!its.length && !(o && has(Number(o.kcal)))) { throw { message: "no numbers in the reply" }; }
        if (its.length) { e.items = its; sumItems(e); } else { delete e.items; e.kcal = r1(Number(o.kcal)); e.p = r1(Number(o.protein_g) || 0); e.c = r1(Number(o.carbs_g) || 0); e.f = r1(Number(o.fat_g) || 0); }
        var ttl = o.title || o.name; if (ttl) { e.name = String(ttl).slice(0, 120); } delete e.named; delete e.said;
        e.est = provs[i].name + " (" + res.model + ")"; e.note = String(o.assumptions || "").slice(0, 240); if (errs.length) { e.fb = errs.join(" / ").slice(0, 300); } else { delete e.fb; } saveDay(d);
      }).catch(function (err) { errs.push(provs[i].name + ": " + String((err && err.message) || "network").slice(0, 160)); return attempt(i + 1); });
    }
    attempt(0).then(function () { delete pics[id]; }).catch(function (err) { e.err = err.message; storeDay(d); }).then(function () { delete estimating[id]; softRender(); });
  }
  function testKey(id) {
    var p = ai.filter(function (x) { return x.id === id; })[0]; if (!p) { return; }
    aiMsg[id] = { cls: "", key: "ai_testing" }; delete p.auto; delete p.chain; delete p.chainAt; render();
    ask(p, "Reply with the single word: ok").then(function (res) { aiMsg[id] = { cls: "ok", key: "ai_ok", vars: { m: res.model + (res.skipped.length ? " (" + res.skipped.length + " " + t("ai_skipped") + ")" : "") } }; })
      .catch(function (e) { aiMsg[id] = { cls: "warn", key: "ai_fail", vars: { m: String((e && e.message) || "network").slice(0, 200) } }; }).then(render);
  }
  function aiView() {
    var back = '<button type="button" class="circ g press bk" aria-label="' + t("back") + '" data-go="settings">' + svg("back", 20, 2.4) + "</button>";
    var list = ai.length ? '<ul class="list">' + ai.map(function (p, i) {
      var m = aiMsg[p.id];
      return '<li><div class="row"><span><strong>' + esc(p.name) + '</strong> <span class="note">' + [p.name.toLowerCase() === t("ai_t_" + p.type).toLowerCase() ? "" : t("ai_t_" + p.type), i === 0 && ai.length > 1 ? t("ai_first") : ""].filter(Boolean).join(", ") + '</span></span><span class="side2">' + (i > 0 ? '<button type="button" class="mini ghost press" data-act="aiup" data-id="' + p.id + '">' + t("ai_up") + "</button>" : "") + '<button type="button" class="mini press" data-act="aitest" data-id="' + p.id + '">' + t("ai_try") + '</button><button type="button" class="x press" aria-label="' + t("remove") + '" data-act="airm" data-id="' + p.id + '">' + svg("x", 18, 2.4) + "</button></span></div>" + (m ? '<div class="note ' + m.cls + '" role="status">' + esc(t(m.key, m.vars)) + "</div>" : "") + "</li>";
    }).join("") + "</ul>" : '<p class="sub">' + t("ai_empty") + "</p>";
    var types = '<div class="seg c3" role="group">' + ["claude", "gemini", "openai"].map(function (ty) { return '<button type="button" class="press" data-act="aitype" data-val="' + ty + '" aria-pressed="' + (addType === ty) + '">' + t("ai_t_" + ty) + "</button>"; }).join("") + "</div>";
    var extra = addType === "openai" ? '<label class="note" for="aibase">' + t("ai_base") + '</label><input class="field" id="aibase" type="url" dir="ltr" autocapitalize="off" spellcheck="false" placeholder="https://api.openai.com/v1"><label class="note" for="aimodel">' + t("ai_model") + '</label><input class="field" id="aimodel" type="text" dir="ltr" autocapitalize="off" spellcheck="false">' : "";
    var defName = addType === "claude" ? "Claude" : addType === "gemini" ? "Gemini" : "";
    return head(t("settings"), t("s_ai"), back) +
      '<section class="card g"><p class="note">' + t("ai_intro") + "</p>" + list + "</section>" +
      '<section class="card g"><h2>' + t("ai_add") + "</h2>" + types + '<form id="aiadd" autocomplete="on" style="display:flex;flex-direction:column;gap:10px"><label class="note" for="ainame">' + t("ai_name") + '</label><input class="field" id="ainame" name="username" type="text" autocomplete="username" value="' + defName + '">' + '<label class="note" for="aikey">' + t("ai_key") + '</label><input class="field" id="aikey" name="password" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" dir="ltr">' + extra + '<button type="submit" class="btn press">' + t("ai_save") + "</button></form>" + (addType === "openai" ? '<p class="note">' + t("ai_openai_note") + "</p>" : "") + "</section>";
  }
  function aiAct(act, el) {
    var id = el.getAttribute("data-id"), i = -1;
    ai.forEach(function (p, k) { if (p.id === id) { i = k; } });
    if (act === "aitype") { addType = el.getAttribute("data-val"); }
    else if (act === "aitest") { testKey(id); return true; }
    else if (act === "airm" && i >= 0) { ai.splice(i, 1); delete aiMsg[id]; saveAi(); }
    else if (act === "aiup" && i > 0) { var x = ai[i]; ai[i] = ai[i - 1]; ai[i - 1] = x; saveAi(); }
    else { return false; }
    render(); return true;
  }
  function aiAdd() {
    var name = ($("ainame").value || "").trim(), key = ($("aikey").value || "").trim();
    if (!key) { return; }
    var p = { id: "p" + Date.now(), name: (name || t("ai_t_" + addType)).slice(0, 30), type: addType, key: key };
    if (addType === "openai") { var b = ($("aibase").value || "").trim(), m = ($("aimodel").value || "").trim(); if (b) { p.base = b; } if (m) { p.model = m; } }
    ai.push(p); saveAi(); if (document.activeElement && document.activeElement.blur) { document.activeElement.blur(); }
    testKey(p.id);
  }

  /* ---------- views ---------- */
  function head(sub, title, side) {
    return '<header class="head"><div><p>' + esc(sub) + "</p><h1>" + esc(title) + '</h1></div><div class="side">' + (side || "") + "</div></header>";
  }
  function syncChip() {
    if (!token()) { return '<button type="button" class="chip g press" data-go="set-data">' + svg("cloud", 16, 2.2) + "<span>" + t("link") + "</span></button>"; }
    if (waiting() || (syncState === "busy" && !data)) { return '<div class="chip g" role="status"><i class="spin" aria-hidden="true"></i><span>' + t("syncing") + "</span></div>"; }
    if (syncState === "err" && syncErr !== "auth") { return '<div class="chip g">' + svg("alert", 16, 2.2) + "<span>" + t("offline") + "</span></div>"; }
    var ft = data && fileTime(data.file);
    if (!ft) { return ""; }
    var hm = ft.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    return '<div class="chip g">' + svg("check", 16, 2.6) + '<span class="num">' + t("synced", { t: hm }) + "</span></div>";
  }
  function todayView() {
    var now = new Date();
    var dateStr = now.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" });
    var side = '<span id="chip">' + syncChip() + "</span>";
    var h = head(dateStr, t("today"), side);
    if (!token()) {
      return h + '<section class="card hero g"><h2>' + t("need_link_h") + '</h2><p class="sub">' + t("need_link_p") + '</p><button type="button" class="btn press" data-go="set-data">' + t("open_settings") + "</button></section>" + soon("food");
    }
    var warn = syncState === "err" ? '<section class="card g"><p class="note warn">' + t(syncErr === "auth" ? "err_auth" : "err_net") + "</p></section>" : "";
    if (!data || !data.rows || !data.rows.length) {
      return h + warn + '<section class="card hero g"><p class="sub">' + t("no_data") + "</p></section>" + soon("food");
    }
    var rows = data.rows.slice(-7), last = rows[rows.length - 1];
    var todayK = isFinite(last.kcal) ? last.kcal : 0, goal = Math.max(1, Number(S.goal) || 800), p = Math.min(1, todayK / goal);
    var valid = rows.filter(function (r) { return isFinite(r.kcal); });
    var past = data.rows.slice(0, -1).filter(function (r) { return isFinite(r.kcal); });
    var avg = past.length ? past.reduce(function (a, r) { return a + r.kcal; }, 0) / past.length : 0;
    var best = valid.reduce(function (a, r) { return Math.max(a, r.kcal); }, 0);
    var max = Math.max(1, best);
    var ft = totals(), kt = Number(S.kcalTarget) || 0, pt = Number(S.protTarget) || 0;
    var fp = kt ? Math.min(1, ft.kcal / kt) : 0, big = kt ? Math.max(0, kt - ft.kcal) : ft.kcal;
    var lbl1 = t(kt ? "left" : "eaten"), lbl2 = kt ? t("kcal") + " " + t("of_target", { n: nf(kt) }) : t("kcal");
    var hero;
    if (S.layout === "bar") {
      hero = '<section class="card hero g barhero"><div class="row" style="align-items:flex-end;min-height:0"><div><span class="big num">' + nf(big) + '</span> <span class="sub">' + lbl1 + '</span></div><span class="note num">' + lbl2 + '</span></div><div class="track" role="img" aria-label="' + lbl1 + " " + nf(big) + '"><i style="background:var(--eat);width:' + Math.round(fp * 100) + '%"></i></div><p class="note num">' + t("eaten") + " " + nf(ft.kcal) + " " + t("kcal") + "</p></section>";
    } else {
      hero = '<section class="card hero g"><div class="arcbox"><svg role="img" aria-label="' + lbl1 + " " + nf(big) + '" viewBox="0 0 322 160"><path d="M 291 150 A 130 130 0 0 0 31 150" fill="none" stroke="var(--track)" stroke-width="16" stroke-linecap="round"/>' + (fp > 0.005 ? '<path class="arc-p" d="M 291 150 A 130 130 0 0 0 31 150" fill="none" stroke="var(--eat)" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + (fp * 408.4).toFixed(1) + ' 409"/>' : "") + '</svg><div class="mid"><div class="lbl">' + lbl1 + '</div><div class="big num">' + nf(big) + '</div><div class="lbl num">' + lbl2 + "</div></div></div></section>";
    }
    var pbar = pt ? '<div class="track thin"><i style="background:var(--prot);width:' + Math.round(Math.min(1, ft.p / pt) * 100) + '%"></i></div>' : "";
    var tiles = '<div class="grid2"><section class="tile g"><div class="k">' + t("protein") + '</div><div class="v num">' + nf(ft.p) + " <small>" + (pt ? t("of_n", { n: nf(pt) }) + " " : "") + t("g") + "</small></div>" + pbar + '</section><section class="tile g"><div class="k">' + t("burn_today") + '</div><div class="v num">' + nf(todayK) + " <small>" + t("of_n", { n: nf(goal) }) + '</small></div><div class="track thin"><i style="width:' + Math.round(p * 100) + '%"></i></div></section></div>';
    var pend = ft.pending ? '<section class="card g"><p class="note warn">' + t("pending_n", { n: ft.pending }) + "</p></section>" : "";
    var byDay = {}; data.rows.forEach(function (r) { var d = dayDate(r.day); if (d && isFinite(r.kcal)) { byDay[dkey(d)] = r.kcal; } });
    var off = (now.getDay() - weekStart() + 7) % 7, wmax = 1, wd = [];
    for (var wi = 0; wi < 7; wi++) { var dd = new Date(now.getFullYear(), now.getMonth(), now.getDate() - off + wi, 12), kk = dkey(dd); wd.push({ k: kk, n: dd.getDay(), v: byDay[kk], fut: wi > off, now: wi === off }); if (has(byDay[kk])) { wmax = Math.max(wmax, byDay[kk]); } }
    var bars = wd.map(function (w) {
      var hgt = w.fut ? 3 : has(w.v) ? Math.max(3, Math.round(w.v / wmax * 64)) : 3;
      var lab = dayName(w.n) + (w.fut ? "" : ": " + (has(w.v) ? nf(w.v) + " " + t("kcal") : "-"));
      return '<div class="' + (w.now ? "now" : w.fut ? "fut" : "") + '" role="img" aria-label="' + esc(lab) + '"><i style="height:' + hgt + 'px"></i><span>' + esc(dayShort(w.n)) + "</span></div>";
    }).join("");
    var week = '<section class="card g"><div class="row" style="min-height:0;align-items:baseline"><h2>' + t("week") + '</h2><span class="note num">' + t("avg", { n: nf(avg) }) + '</span></div><div class="week">' + bars + "</div></section>";
    return h + warn + hero + tiles + pend + week + logHtml();
  }
  function soon(k) { return '<section class="card g"><h2>' + t("soon_" + k + "_h") + '</h2><p class="sub">' + t("soon_" + k + "_p") + "</p></section>"; }
  function simpleView(k, title) {
    var dateStr = new Date().toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" });
    return head(dateStr, title) + soon(k);
  }
  function seg(name, opts, cur, cols) {
    return '<div class="seg c' + cols + '" role="group">' + opts.map(function (o) { return '<button type="button" class="press" data-set="' + name + '" data-val="' + o[0] + '" aria-pressed="' + (cur === o[0]) + '">' + esc(o[1]) + "</button>"; }).join("") + "</div>";
  }
  function settingsView() {
    if (view === "set-ai") { return aiView(); }
    var main = view === "settings";
    var back = '<button type="button" class="circ g press bk" aria-label="' + t("back") + '" data-go="' + (main ? backTo : "settings") + '">' + svg("back", 20, 2.4) + "</button>";
    var c = function (h, body) { return '<section class="card g"><h2>' + h + "</h2>" + body + "</section>"; };
    if (main) {
      var row = function (go, title, sub) { return '<li><button type="button" class="rowbtn press" data-go="' + go + '"><span><strong>' + title + '</strong><span class="note" style="display:block">' + sub + '</span></span><span class="chev">' + svg("back", 18, 2.4) + "</span></button></li>"; };
      return head(t("app"), t("settings"), back) + '<section class="card g" style="padding-block:6px"><ul class="list first">' +
        row("set-look", t("s_look"), t("s_look_sub")) + row("set-goals", t("s_targets"), t("s_goals_sub")) + row("set-gym", t("s_gym"), t("s_gym_sub", { p: dropPct() })) + row("set-ai", t("s_ai"), t("ai_count", { n: ai.length })) + row("set-data", t("s_data"), t(token() ? "s_data_on" : "s_data_off")) +
        '</ul></section><p class="note num" style="text-align:center">' + t("version", { v: VERSION }) + " (" + window.innerHeight + "/" + (window.screen ? screen.height : "?") + (standalone() ? "s" : "b") + ")</p>";
    }
    if (view === "set-look") {
      var sw = THEMES.map(function (th) { return '<button type="button" class="press" data-set="theme" data-val="' + th + '" aria-pressed="' + (S.theme === th) + '"><i style="background:' + SWATCH[th] + '">' + svg("check", 20, 3) + "</i>" + t("th_" + th) + "</button>"; }).join("");
      var arcArt = '<svg aria-hidden="true" width="96" height="52" viewBox="0 0 96 52" fill="none" stroke-linecap="round"><path d="M 84 46 A 36 36 0 0 0 12 46" stroke="var(--track)" stroke-width="8"/><path d="M 84 46 A 36 36 0 0 0 12 46" stroke="var(--eat)" stroke-width="8" stroke-dasharray="70 113"/></svg>';
      var barArt = '<span aria-hidden="true" style="display:block;width:96px;height:52px;padding-top:20px"><span style="display:block;height:12px;border-radius:6px;background:var(--track)"><span style="display:block;width:62%;height:12px;border-radius:6px;background:var(--eat)"></span></span></span>';
      return head(t("settings"), t("s_look"), back) +
        c(t("s_lang"), seg("lang", [["ar", "العربية"], ["en", "English"]], S.lang, 2)) +
        c(t("s_mode"), seg("mode", [["auto", t("m_auto")], ["light", t("m_light")], ["dark", t("m_dark")]], S.mode, 3)) +
        c(t("s_week"), seg("week", [["auto", t("w_auto")], ["sat", dayName(6)], ["sun", dayName(0)], ["mon", dayName(1)]], S.week, 4) + (function () { var dw = deviceWeek(); return S.week === "auto" ? '<p class="note">' + esc(dw.day === null ? t("w_note_x", { d: dayName(weekStart()) }) : t("w_note", { d: dayName(dw.day), loc: "\u2066" + dw.loc.replace(/-/g, "\u2011") + "\u2069" })) + "</p>" : ""; })()) +
        c(t("s_theme"), '<div class="sw" role="group">' + sw + "</div>") +
        c(t("s_layout"), '<div class="grid2 lay" role="group"><button type="button" class="press" data-set="layout" data-val="arc" aria-pressed="' + (S.layout === "arc") + '">' + arcArt + t("l_arc") + '</button><button type="button" class="press" data-set="layout" data-val="bar" aria-pressed="' + (S.layout === "bar") + '">' + barArt + t("l_bar") + "</button></div>");
    }
    if (view === "set-gym") {
      var dp = dropPct();
      return head(t("settings"), t("s_gym"), back) +
        c(t("s_drop"), '<p class="note" id="dropnote">' + esc(t("s_drop_note", { p: dp, p2: dp * 2 })) + '</p><label class="row" for="dropPct"><span>' + t("s_drop_lbl") + '</span><strong class="num" id="dropval" dir="ltr">' + dp + '%</strong></label><input type="range" class="range" id="dropPct" min="5" max="50" step="5" value="' + dp + '"><p class="note num" id="dropex">' + esc(dropEx(dp)) + "</p>");
    }
    if (view === "set-goals") {
      return head(t("settings"), t("s_targets"), back) +
        c(t("s_targets"), '<p class="note">' + t("s_targets_note") + '</p><label class="note" for="kcalTarget">' + t("s_kcal") + '</label><input class="field num" id="kcalTarget" inputmode="numeric" value="' + esc(S.kcalTarget || "") + '"><label class="note" for="protTarget">' + t("s_prot") + '</label><input class="field num" id="protTarget" inputmode="numeric" value="' + esc(S.protTarget || "") + '"><label class="note" for="goal">' + t("s_goal") + '</label><input class="field num" id="goal" inputmode="numeric" value="' + esc(S.goal) + '">');
    }
    var linked = !!token(), ft = data && fileTime(data.file);
    var last = ft ? ft.toLocaleString(locale(), { weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }) : t("none");
    return head(t("settings"), t("s_data"), back) +
      c(t("s_link"), '<p class="note' + (linked ? " ok" : "") + '">' + t(linked ? "link_on" : "link_off") + '</p><form id="linkform" autocomplete="on" style="display:flex;flex-direction:column;gap:10px"><label class="note" for="tokuser">' + t("repo_lbl") + '</label><input class="field" id="tokuser" name="username" type="text" autocomplete="username" value="' + OWNER + "/" + REPO + '" readonly dir="ltr"><label class="note" for="tok">' + t("token_ph") + '</label><input class="field" id="tok" name="password" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" dir="ltr"><div class="btns"><button type="submit" class="btn press">' + t("save") + '</button><button type="button" class="btn ghost press" data-act="cleartok"' + (linked ? "" : " disabled") + ">" + t("clear") + '</button></div></form><p class="note">' + t("keep_note") + "</p>") +
      c(t("s_sync"), '<div class="row"><span>' + t("last_file") + '</span><span class="sub num">' + esc(last) + "</span></div>") +
      (linked ? c(t("h_title"), healthCard()) : "");
  }
  function renderTabs() {
    var tabs = [["today", "today"], ["food", "food"], ["gym", "gym"], ["weight", "weight"]];
    $("tabs").setAttribute("aria-label", t("app"));
    var curTab = G && G.isView(view) ? "gym" : view;
    $("tabs").innerHTML = tabs.map(function (x) { return '<button type="button" class="press" data-go="' + x[0] + '"' + (curTab === x[0] ? ' aria-current="page"' : "") + ">" + svg(x[1], 22) + "<span>" + t("tab_" + x[0]) + "</span></button>"; }).join("");
    $("fab").innerHTML = svg("gear", 28, 1.8); $("fab").setAttribute("aria-label", t("settings"));
  }
  function renderHeadOnly() { var c = $("chip"); if (c) { c.innerHTML = syncChip(); } }
  function render() {
    var isSet = view === "settings" || view.indexOf("set-") === 0;
    var isGym = !!G && G.isView(view);
    var html = view === "today" ? todayView() : isSet ? settingsView() : view === "food" ? foodView() : isGym ? G.render(view) : simpleView("weight", t("tab_weight"));
    ["today", "food", "gym", "weight", "settings"].forEach(function (v) {
      var el = $("v-" + v);
      if (v === view || (isSet && v === "settings") || (isGym && v === "gym")) { el.innerHTML = html; el.classList.add("on"); } else { el.classList.remove("on"); el.innerHTML = ""; }
    });
    document.body.classList.toggle("sheet", isSet);
    renderTabs();
  }
  var renderLater = false;
  function softRender() { var a = document.activeElement; if (calOpen || (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA"))) { renderLater = true; return; } render(); }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && calOpen) { calOpen = false; render(); calFocus(); } });
  document.addEventListener("focusout", function () { if (renderLater) { renderLater = false; setTimeout(softRender, 60); } });
  var backTo = "today";
  function go(v) { if (v === view) { return; } if (v === "settings" && view !== "settings" && view.indexOf("set-") !== 0) { backTo = view; } if (v !== "food") { viewDate = ""; } calOpen = false; view = v; render(); window.scrollTo(0, 0); }

  /* ---------- self-update: a Home Screen app is resumed, not reloaded, so it has to check for a new version itself.
     The new version is downloaded whole, checked and saved first, and only then the page reloads, so the reload never waits on the network. ---------- */
  var updating = false, SHELL = ["./", "index.html", "app.css", "app.js", "gym.js", "exercises.json", "manifest.webmanifest", "icon-180.png", "icon-512.png"];
  function checkUpdate() {
    if (updating || !window.caches || (location.protocol !== "https:" && location.hostname !== "127.0.0.1")) { return; }
    fetch("version.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.v || j.v === VERSION) { try { sessionStorage.removeItem("mt.upd"); } catch (e) {} return; }
      var tried = ""; try { tried = sessionStorage.getItem("mt.upd") || ""; } catch (e) {}
      if (tried === j.v) { return; }
      updating = true;
      var mark = "?fresh=" + Date.now(); /* the worker lets these through to the network */
      return Promise.all(SHELL.map(function (u) { return fetch(u + mark, { cache: "reload" }).then(function (r) { if (!r.ok) { throw new Error("HTTP " + r.status); } return [u, r]; }); })).then(function (got) {
        var js = got.filter(function (x) { return x[0] === "app.js"; })[0][1].clone();
        return js.text().then(function (src) {
          if (src.indexOf('var VERSION = "' + j.v + '"') < 0 || !got.filter(function (x) { return x[0] === "gym.js"; })[0]) { throw new Error("not published everywhere yet"); }
          return caches.open("mt-shell");
        }).then(function (c) { return Promise.all(got.map(function (x) { return c.put(x[0], x[1]); })); });
      }).then(function () {
        var a = document.activeElement;
        if (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA")) { updating = false; return; }
        try { sessionStorage.setItem("mt.upd", j.v); } catch (e) {}
        location.reload();
      });
    }).catch(function () { updating = false; });
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-go],[data-set],[data-act]") : null;
    if (!el || el.disabled) { return; }
    if (el.hasAttribute("data-go")) { go(el.getAttribute("data-go")); return; }
    if (el.hasAttribute("data-set")) {
      var k = el.getAttribute("data-set"), v = el.getAttribute("data-val");
      if (S[k] !== v) { S[k] = v; saveSettings(); }
      return;
    }
    var act = el.getAttribute("data-act");
    if (G && G.act(act, el)) { return; }
    if (foodAct(act, el)) { return; }
    if (act === "savetok") {
      saveToken();
    } else if (act === "cleartok") {
      LS.del("mt.token"); LS.del("mt.daily"); data = null; syncState = "idle"; render();
    } else if (healthAct(act, el)) { return; }
    else if (aiAct(act, el)) { return; }
  });
  function saveToken() {
    var val = ($("tok").value || "").trim();
    if (val) { LS.set("mt.token", val); syncState = "idle"; if (document.activeElement && document.activeElement.blur) { document.activeElement.blur(); } render(); expectSync(); pullSettings(); pullFood(); checkUnsure(); pushHealth(); }
  }
  document.addEventListener("submit", function (e) {
    if (e.target && e.target.id === "linkform") { e.preventDefault(); saveToken(); }
    else if (e.target && e.target.id === "aiadd") { e.preventDefault(); aiAdd(); }
  });
  document.addEventListener("input", function (e) {
    if (G && G.input(e)) { return; }
    var id = e.target && e.target.id;
    if (id === "ftext") { fDraft = e.target.value; }
    else if (id === "fq") { $("fres").innerHTML = resultsHtml(e.target.value); }
    else if (id === "fg") { $("fprev").textContent = prevText(num(e.target.value)); }
    else if (id === "dropPct") { var dv = Number(e.target.value); $("dropval").textContent = dv + "%"; $("dropex").textContent = dropEx(dv); $("dropnote").textContent = t("s_drop_note", { p: dv, p2: dv * 2 }); }
  });
  document.addEventListener("change", function (e) {
    if (G && G.change(e)) { return; }
    var id = e.target && e.target.id;
    if (id === "fphoto") { fDraft = $("ftext") ? $("ftext").value : fDraft; readPhoto(e.target.files && e.target.files[0]); e.target.value = ""; return; }
    if (id === "goal") {
      var n = Math.round(num(e.target.value));
      if (isFinite(n) && n >= 100 && n <= 3000) { S.goal = n; saveSettings(); } else { e.target.value = S.goal; }
    } else if (id === "dropPct") {
      var dpv = Math.round(Number(e.target.value)); if (dpv >= 5 && dpv <= 50) { S.dropPct = dpv; saveSettings(); }
    } else if (id === "kcalTarget" || id === "protTarget") {
      var v = Math.round(num(e.target.value)); S[id] = isFinite(v) && v > 0 && v < 10000 ? v : 0; saveSettings();
    }
  });
  if (media) { var onScheme = function () { if (S.mode === "auto") { applyLook(); } }; if (media.addEventListener) { media.addEventListener("change", onScheme); } else if (media.addListener) { media.addListener(onScheme); } }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") { checkUpdate(); if (day && day.date !== todayKey()) { render(); } pullFood(); expectSync(); checkUnsure(); pushHealth(); if (G) { G.sync(); } } });

  /* training module (gym.js) gets the shared helpers */
  var G = window.MTGym ? window.MTGym({
    S: S, t: t, esc: esc, svg: svg, nf: nf, LS: LS, gh: gh, putJson: putJson, token: token, head: head, locale: locale, num: num,
    render: render, softRender: softRender, go: go, pushHealth: function () { pushHealth(); }, getView: function () { return view; }
  }) : null;
  if (G) { Object.assign(T.ar, G.strings.ar); Object.assign(T.en, G.strings.en); Object.assign(ICON, G.icons); }

  window.addEventListener("resize", fit); window.addEventListener("orientationchange", fit);
  /* No zooming (the user asked for this): iOS ignores user-scalable=no, so pinch is blocked through its gesture events, and two-finger moves never scale the page. */
  ["gesturestart", "gesturechange", "gestureend"].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false }); });
  document.addEventListener("touchmove", function (e) { if (e.touches && e.touches.length > 1) { e.preventDefault(); } }, { passive: false });
  fit(); applyLook(); render(); checkUpdate(); expectSync(); pullSettings(); pullFood(); checkUnsure(); pushHealth(); if (G) { G.sync(); }
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "127.0.0.1")) { navigator.serviceWorker.register("sw.js").catch(function () {}); }
})();
