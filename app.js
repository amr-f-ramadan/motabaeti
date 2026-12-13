/* متابعتي: app shell (stage 1): look, language, settings, sync with the private data repo. */
(function () {
  "use strict";
  var VERSION = "0.1.2";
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
      best: "أعلى يوم", weekavg: "متوسط الأسبوع", synced: "اتزامن {t}", syncing: "بيحدّث", offline: "من غير نت", link: "اربط البيانات",
      need_link_h: "اربط التطبيق ببياناتك", need_link_p: "حط مفتاح الوصول مرة واحدة من الإعدادات، وبعدها أرقام الساعة هتظهر هنا مع كل فتحة.", open_settings: "افتح الإعدادات",
      no_data: "لسه مفيش ملف من الساعة. افتح التطبيق من أيقونته عشان المزامنة تشتغل.",
      err_auth: "المفتاح مش مقبول. راجعه من الإعدادات.", err_net: "مش قادر أوصل للبيانات دلوقتي. الأرقام دي آخر نسخة محفوظة.",
      soon_food_h: "تسجيل الأكل", soon_food_p: "الوصف الحر، التسجيل بالجرام، ووجباتك المحفوظة جايين في المرحلة التانية.",
      soon_gym_h: "التمرين والمكتبة", soon_gym_p: "خطة اليوم، التمرين المباشر، ومكتبة الـ 190 تمرين جايين في المرحلة التالتة.",
      soon_weight_h: "الوزن", soon_weight_p: "تسجيل الوزن وكتابته في Health جاي في المرحلة الرابعة.",
      s_lang: "اللغة", s_mode: "المظهر", m_auto: "مع الجهاز", m_light: "نهاري", m_dark: "ليلي",
      s_theme: "الثيم", th_aurora: "شفق", th_ocean: "محيط", th_sunset: "غروب", th_oasis: "واحة", th_graphite: "جرافيت",
      s_layout: "شكل شاشة اليوم", l_arc: "قوس", l_bar: "شريط",
      s_goal: "هدف الحرق النشط في اليوم", s_link: "الربط ببياناتك", repo_lbl: "مستودع البيانات", keep_note: "لو الموبايل عرض يحفظ المفتاح في كلمات السر ووافقت، هيعرض يملاه لوحده لو مسحت التطبيق ورجعته.", token_ph: "مفتاح الوصول", save: "احفظ", clear: "امسح",
      link_on: "التطبيق مربوط. المفتاح محفوظ على الجهاز ده بس.", link_off: "الصق مفتاح الوصول بتاع مستودع البيانات. بيتحفظ على الجهاز ده بس.",
      s_sync: "المزامنة مع Health", last_file: "آخر ملف من الساعة", none: "مفيش",
      test_btn: "اختبار: ابعت 1 مل ميه لـ Health", test_sending: "بيبعت", test_ok: "الطلب اتسجل. هيتكتب في Health مع أول مزامنة جاية.",
      test_busy: "فيه طلب لسه مستني المزامنة. افتح التطبيق من أيقونته وجرب تاني.", test_fail: "الطلب ما اتبعتش: {m}",
      version: "النسخة {v}"
    },
    en: {
      app: "Motabaeti", today: "Today", tab_today: "Today", tab_food: "Food", tab_gym: "Training", tab_weight: "Weight",
      settings: "Settings", back: "Back", add: "Log", kcal: "kcal",
      burn_today: "Active burn today", of_goal: "of a {n} goal", week: "Weekly burn from your watch", avg: "avg {n}",
      best: "Best day", weekavg: "Weekly average", synced: "Synced {t}", syncing: "Updating", offline: "Offline", link: "Link data",
      need_link_h: "Link the app to your data", need_link_p: "Add your access key once in Settings. After that your watch numbers show here every time you open the app.", open_settings: "Open Settings",
      no_data: "No file from the watch yet. Open the app from its icon so the sync runs.",
      err_auth: "The key was not accepted. Check it in Settings.", err_net: "Can't reach your data right now. These numbers are the last saved copy.",
      soon_food_h: "Food logging", soon_food_p: "Free text, logging by grams and your saved meals arrive in stage two.",
      soon_gym_h: "Training and library", soon_gym_p: "Today's plan, live workout and the 190-exercise library arrive in stage three.",
      soon_weight_h: "Weight", soon_weight_p: "Logging weight and writing it to Health arrives in stage four.",
      s_lang: "Language", s_mode: "Appearance", m_auto: "Auto", m_light: "Light", m_dark: "Dark",
      s_theme: "Theme", th_aurora: "Aurora", th_ocean: "Ocean", th_sunset: "Sunset", th_oasis: "Oasis", th_graphite: "Graphite",
      s_layout: "Today screen style", l_arc: "Arc", l_bar: "Bar",
      s_goal: "Daily active burn goal", s_link: "Link to your data", repo_lbl: "Data repository", keep_note: "If the phone offers to save the key in Passwords and you accept, it can fill it in again after you delete and re-add the app.", token_ph: "Access key", save: "Save", clear: "Remove",
      link_on: "The app is linked. The key is stored on this device only.", link_off: "Paste the access key for your data repository. It is stored on this device only.",
      s_sync: "Sync with Health", last_file: "Latest file from the watch", none: "None",
      test_btn: "Test: send 1 mL of water to Health", test_sending: "Sending", test_ok: "Request saved. It is written to Health on the next sync.",
      test_busy: "A request is still waiting for sync. Open the app from its icon and try again.", test_fail: "Request not sent: {m}",
      version: "Version {v}"
    }
  };

  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  var DEF = { lang: "ar", mode: "auto", theme: "aurora", layout: "arc", goal: 800, updatedAt: 0 };
  var S = Object.assign({}, DEF, LS.get("mt.settings", {}));
  var data = LS.get("mt.daily", null);      // { file, rows:[{day,kcal}], at }
  var view = "today", syncState = "idle", syncErr = "", testMsg = null;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var root = document.documentElement;
  function $(id) { return document.getElementById(id); }
  function t(k, vars) { var s = (T[S.lang] || T.ar)[k] || k; if (vars) { Object.keys(vars).forEach(function (n) { s = s.replace("{" + n + "}", vars[n]); }); } return s; }
  function esc(x) { return String(x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function token() { return LS.get("mt.token", ""); }
  function nf(n) { return isFinite(n) ? Math.round(n).toLocaleString("en-US") : "?"; }
  function locale() { return S.lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB"; }

  var ICON = {
    today: '<path d="M4 19V10M10 19V5M16 19v-7M21 19H3"/>',
    food: '<path d="M7 3v18M4.5 3v5a2.5 2.5 0 0 0 5 0V3M17 21V3c-2.2 2-3.2 5-3.2 8.5H17"/>',
    gym: '<path d="M3 9v6M6.5 6v12M17.5 6v12M21 9v6M6.5 12h11"/>',
    weight: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 9.5a5 5 0 0 1 7 0M12 9.5l1.5-2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    back: '<path d="M9 5l7 7-7 7"/>', cloud: '<path d="M7 18a4 4 0 0 1-.6-8 5.5 5.5 0 0 1 10.7 1.2A3.4 3.4 0 0 1 17 18z"/>',
    alert: '<path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/>'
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
  function parseDaily(txt) {
    var m = String(txt).split("successfully downloaded")[0].match(/values=([\s\S]*?)\s*samples=([\s\S]*)$/);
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
    var m = String(name).match(/^(\d{4})-(\d{2})-(\d{2})_(\d{2})(\d{2})/);
    return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) : null;
  }
  var reading = false;
  function readLatest() {
    if (!token() || reading) { return; }
    reading = true; syncState = "busy"; renderHeadOnly();
    gh("daily").then(function (r) {
      if (r.status === 401 || r.status === 403) { throw { auth: true }; }
      if (r.status === 404) { return []; }
      if (!r.ok) { throw { message: "HTTP " + r.status }; }
      return r.json();
    }).then(function (list) {
      var names = (Array.isArray(list) ? list : []).map(function (e) { return e.name; }).filter(function (n) { return /^\d{4}-\d{2}-\d{2}_\d{4,6}\.json$/.test(n); }).sort();
      if (!names.length) { data = null; LS.del("mt.daily"); return null; }
      var last = names[names.length - 1];
      if (data && data.file === last) { return null; }
      return gh("daily/" + last, { raw: true }).then(function (r) { if (!r.ok) { throw { message: "HTTP " + r.status }; } return r.text(); }).then(function (txt) {
        var rows = parseDaily(txt);
        if (rows && rows.length) { data = { file: last, rows: rows, at: Date.now() }; LS.set("mt.daily", data); }
      });
    }).then(function () { syncState = "ok"; syncErr = ""; }).catch(function (e) {
      syncState = "err"; syncErr = e && e.auth ? "auth" : "net";
    }).then(function () { reading = false; softRender(); });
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
      putJson("app/settings.json", { lang: S.lang, mode: S.mode, theme: S.theme, layout: S.layout, goal: S.goal, updatedAt: S.updatedAt }, "app: settings").catch(function () {});
    }, 2500);
  }
  function pullSettings() {
    if (!token()) { return; }
    gh("app/settings.json", { raw: true }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (j && j.updatedAt > (S.updatedAt || 0)) {
        ["lang", "mode", "theme", "layout", "goal"].forEach(function (k) { if (j[k] !== undefined) { S[k] = j[k]; } });
        S.updatedAt = j.updatedAt; LS.set("mt.settings", S); applyLook(); softRender();
      }
    }).catch(function () {});
  }
  function sendTest() {
    testMsg = { cls: "", key: "test_sending" }; render();
    gh("inbox/pending.json").then(function (r) {
      if (r.status === 200) { throw { busy: true }; }
      if (r.status !== 404) { throw { message: "HTTP " + r.status }; }
      return gh("inbox/pending.json", { method: "PUT", body: JSON.stringify({ message: "inbox: from app", content: b64(JSON.stringify({ id: "app-" + Date.now(), water_ml: 1 })) }) });
    }).then(function (r) {
      if (!r.ok) { throw { message: "HTTP " + r.status }; }
      testMsg = { cls: "ok", key: "test_ok" };
    }).catch(function (e) {
      testMsg = e && e.busy ? { cls: "warn", key: "test_busy" } : { cls: "warn", key: "test_fail", vars: { m: (e && e.message) || "network" } };
    }).then(render);
  }

  /* ---------- views ---------- */
  function head(sub, title, side) {
    return '<header class="head"><div><p>' + esc(sub) + "</p><h1>" + esc(title) + '</h1></div><div class="side">' + (side || "") + "</div></header>";
  }
  function syncChip() {
    if (!token()) { return '<button type="button" class="chip g press" data-go="settings">' + svg("cloud", 16, 2.2) + "<span>" + t("link") + "</span></button>"; }
    if (syncState === "busy") { return '<div class="chip g">' + svg("cloud", 16, 2.2) + "<span>" + t("syncing") + "</span></div>"; }
    if (syncState === "err" && syncErr !== "auth") { return '<div class="chip g">' + svg("alert", 16, 2.2) + "<span>" + t("offline") + "</span></div>"; }
    var ft = data && fileTime(data.file);
    if (!ft) { return ""; }
    var hm = ft.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    return '<div class="chip g">' + svg("check", 16, 2.6) + '<span class="num">' + t("synced", { t: hm }) + "</span></div>";
  }
  function todayView() {
    var now = new Date();
    var dateStr = now.toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" });
    var side = '<span id="chip">' + syncChip() + '</span><button type="button" class="circ g press" aria-label="' + t("settings") + '" data-go="settings">' + svg("gear", 22, 1.7) + "</button>";
    var h = head(dateStr, t("today"), side);
    if (!token()) {
      return h + '<section class="card hero g"><h2>' + t("need_link_h") + '</h2><p class="sub">' + t("need_link_p") + '</p><button type="button" class="btn press" data-go="settings">' + t("open_settings") + "</button></section>" + soon("food");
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
    var hero;
    if (S.layout === "bar") {
      hero = '<section class="card hero g barhero"><div class="row" style="align-items:flex-end;min-height:0"><div><span class="big num">' + nf(todayK) + '</span> <span class="sub">' + t("kcal") + '</span></div><span class="note num">' + t("of_goal", { n: nf(goal) }) + '</span></div><div class="track" role="img" aria-label="' + t("burn_today") + " " + nf(todayK) + '"><i style="width:' + Math.round(p * 100) + '%"></i></div><p class="note">' + t("burn_today") + "</p></section>";
    } else {
      hero = '<section class="card hero g"><div class="arcbox"><svg role="img" aria-label="' + t("burn_today") + " " + nf(todayK) + '" viewBox="0 0 322 160"><path d="M 291 150 A 130 130 0 0 0 31 150" fill="none" stroke="var(--track)" stroke-width="16" stroke-linecap="round"/>' + (p > 0.005 ? '<path class="arc-p" d="M 291 150 A 130 130 0 0 0 31 150" fill="none" stroke="var(--burn)" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + (p * 408.4).toFixed(1) + ' 409"/>' : "") + '</svg><div class="mid"><div class="lbl">' + t("burn_today") + '</div><div class="big num">' + nf(todayK) + '</div><div class="lbl num">' + t("kcal") + " " + t("of_goal", { n: nf(goal) }) + "</div></div></div></section>";
    }
    var tiles = '<div class="grid2"><section class="tile g"><div class="k">' + t("weekavg") + '</div><div class="v num">' + nf(avg) + " <small>" + t("kcal") + '</small></div></section><section class="tile g"><div class="k">' + t("best") + '</div><div class="v num">' + nf(best) + " <small>" + t("kcal") + "</small></div></section></div>";
    var bars = rows.map(function (r, i) {
      var d = dayDate(r.day), lbl = d ? d.toLocaleDateString(locale(), { weekday: "narrow" }) : "";
      var hgt = isFinite(r.kcal) ? Math.max(3, Math.round(r.kcal / max * 64)) : 3;
      return '<div' + (i === rows.length - 1 ? ' class="now"' : "") + '><i style="height:' + hgt + 'px" title="' + nf(r.kcal) + '"></i><span>' + esc(lbl) + "</span></div>";
    }).join("");
    var week = '<section class="card g"><div class="row" style="min-height:0;align-items:baseline"><h2>' + t("week") + '</h2><span class="note num">' + t("avg", { n: nf(avg) }) + '</span></div><div class="week">' + bars + "</div></section>";
    return h + warn + hero + tiles + week + soon("food");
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
    var back = '<button type="button" class="circ g press flip" aria-label="' + t("back") + '" data-go="today">' + svg("back", 20, 2.4) + "</button>";
    var sw = THEMES.map(function (th) { return '<button type="button" class="press" data-set="theme" data-val="' + th + '" aria-pressed="' + (S.theme === th) + '"><i style="background:' + SWATCH[th] + '">' + svg("check", 20, 3) + "</i>" + t("th_" + th) + "</button>"; }).join("");
    var arcArt = '<svg aria-hidden="true" width="96" height="52" viewBox="0 0 96 52" fill="none" stroke-linecap="round"><path d="M 84 46 A 36 36 0 0 0 12 46" stroke="var(--track)" stroke-width="8"/><path d="M 84 46 A 36 36 0 0 0 12 46" stroke="var(--burn)" stroke-width="8" stroke-dasharray="70 113"/></svg>';
    var barArt = '<span aria-hidden="true" style="display:block;width:96px;height:52px;padding-top:20px"><span style="display:block;height:12px;border-radius:6px;background:var(--track)"><span style="display:block;width:62%;height:12px;border-radius:6px;background:var(--burn)"></span></span></span>';
    var linked = !!token();
    var ft = data && fileTime(data.file);
    var last = ft ? ft.toLocaleString(locale(), { weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }) : t("none");
    var c = function (h, body) { return '<section class="card g"><h2>' + h + "</h2>" + body + "</section>"; };
    return head(t("app"), t("settings"), back) +
      c(t("s_lang"), seg("lang", [["ar", "العربية"], ["en", "English"]], S.lang, 2)) +
      c(t("s_mode"), seg("mode", [["auto", t("m_auto")], ["light", t("m_light")], ["dark", t("m_dark")]], S.mode, 3)) +
      c(t("s_theme"), '<div class="sw" role="group">' + sw + "</div>") +
      c(t("s_layout"), '<div class="grid2 lay" role="group"><button type="button" class="press" data-set="layout" data-val="arc" aria-pressed="' + (S.layout === "arc") + '">' + arcArt + t("l_arc") + '</button><button type="button" class="press" data-set="layout" data-val="bar" aria-pressed="' + (S.layout === "bar") + '">' + barArt + t("l_bar") + "</button></div>") +
      c('<label for="goal">' + t("s_goal") + "</label>", '<input class="field num" id="goal" type="number" inputmode="numeric" min="100" max="3000" step="50" value="' + esc(S.goal) + '">') +
      c(t("s_link"), '<p class="note' + (linked ? " ok" : "") + '">' + t(linked ? "link_on" : "link_off") + '</p><form id="linkform" autocomplete="on" style="display:flex;flex-direction:column;gap:10px"><label class="note" for="tokuser">' + t("repo_lbl") + '</label><input class="field" id="tokuser" name="username" type="text" autocomplete="username" value="' + OWNER + "/" + REPO + '" readonly dir="ltr"><label class="note" for="tok">' + t("token_ph") + '</label><input class="field" id="tok" name="password" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" dir="ltr"><div class="btns"><button type="submit" class="btn press">' + t("save") + '</button><button type="button" class="btn ghost press" data-act="cleartok"' + (linked ? "" : " disabled") + ">" + t("clear") + '</button></div></form><p class="note">' + t("keep_note") + "</p>") +
      c(t("s_sync"), '<div class="row"><span>' + t("last_file") + '</span><span class="sub num">' + esc(last) + '</span></div><button type="button" class="btn ghost press" data-act="test"' + (linked ? "" : " disabled") + ">" + t("test_btn") + "</button>" + (testMsg ? '<p class="note ' + testMsg.cls + '" role="status">' + esc(t(testMsg.key, testMsg.vars)) + "</p>" : "")) +
      '<p class="note num" style="text-align:center">' + t("version", { v: VERSION }) + " (" + window.innerHeight + "/" + (window.screen ? screen.height : "?") + (standalone() ? "s" : "b") + ")</p>";
  }
  function renderTabs() {
    var tabs = [["today", "today"], ["food", "food"], ["gym", "gym"], ["weight", "weight"]];
    $("tabs").setAttribute("aria-label", t("app"));
    $("tabs").innerHTML = tabs.map(function (x) { return '<button type="button" class="press" data-go="' + x[0] + '"' + (view === x[0] ? ' aria-current="page"' : "") + ">" + svg(x[1], 22) + "<span>" + t("tab_" + x[0]) + "</span></button>"; }).join("");
    $("fab").innerHTML = svg("plus", 28, 2.4); $("fab").setAttribute("aria-label", t("add"));
  }
  function renderHeadOnly() { var c = $("chip"); if (c) { c.innerHTML = syncChip(); } }
  function render() {
    var html = view === "today" ? todayView() : view === "settings" ? settingsView() : view === "food" ? simpleView("food", t("tab_food")) : view === "gym" ? simpleView("gym", t("tab_gym")) : simpleView("weight", t("tab_weight"));
    ["today", "food", "gym", "weight", "settings"].forEach(function (v) {
      var el = $("v-" + v);
      if (v === view) { el.innerHTML = html; el.classList.add("on"); } else { el.classList.remove("on"); el.innerHTML = ""; }
    });
    document.body.classList.toggle("sheet", view === "settings");
    renderTabs();
  }
  function softRender() { var a = document.activeElement; if (view === "settings" && a && a.tagName === "INPUT") { return; } render(); }
  function go(v) { if (v === view) { return; } view = v; testMsg = null; render(); window.scrollTo(0, 0); }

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
    if (act === "savetok") {
      saveToken();
    } else if (act === "cleartok") {
      LS.del("mt.token"); LS.del("mt.daily"); data = null; syncState = "idle"; render();
    } else if (act === "test") { sendTest(); }
  });
  function saveToken() {
    var val = ($("tok").value || "").trim();
    if (val) { LS.set("mt.token", val); syncState = "idle"; if (document.activeElement && document.activeElement.blur) { document.activeElement.blur(); } render(); readLatest(); pullSettings(); }
  }
  document.addEventListener("submit", function (e) { if (e.target && e.target.id === "linkform") { e.preventDefault(); saveToken(); } });
  document.addEventListener("change", function (e) {
    if (e.target && e.target.id === "goal") {
      var n = Math.round(Number(e.target.value));
      if (isFinite(n) && n >= 100 && n <= 3000) { S.goal = n; saveSettings(); } else { e.target.value = S.goal; }
    }
  });
  if (media) { var onScheme = function () { if (S.mode === "auto") { applyLook(); } }; if (media.addEventListener) { media.addEventListener("change", onScheme); } else if (media.addListener) { media.addListener(onScheme); } }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") { readLatest(); setTimeout(readLatest, 6000); } });

  window.addEventListener("resize", fit); window.addEventListener("orientationchange", fit);
  fit(); applyLook(); render(); readLatest(); pullSettings(); setTimeout(readLatest, 8000);
  if ("serviceWorker" in navigator && location.protocol === "https:") { navigator.serviceWorker.register("sw.js").catch(function () {}); }
})();
