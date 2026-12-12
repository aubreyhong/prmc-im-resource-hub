/* PRMC IM Resource Hub — renders the page from links-config.js. No build step. */
(function () {
  "use strict";
  var cfg = window.HUB_CONFIG;
  if (!cfg) { document.body.textContent = "links-config.js failed to load."; return; }

  var ICONS = {
    calendar: '<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 3v3M16 3v3"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    cap: '<path d="M2 9.5 12 4.5l10 5-10 5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9.5V15"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.8M18 14.4c1.9.8 3 2.9 3 5.6"/>',
    bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  function svg(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.file) + "</svg>";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isReal(url) { return typeof url === "string" && /^https:\/\//i.test(url.trim()); }

  /* Build one link element: real https link (new tab) or pending button (toast). */
  function linkHTML(l, withDesc) {
    var inner =
      '<span class="label">' + esc(l.label) + (withDesc && l.description ? '<span class="desc">' + esc(l.description) + "</span>" : "") + "</span>" +
      '<span class="right">' + (l.badge ? '<span class="badge">' + esc(l.badge) + "</span>" : "") +
      (isReal(l.url) ? "" : '<span class="pending">Pending</span>') + svg("arrow").replace("<svg", '<svg class="arrow"') + "</span>";
    if (l.view) {
      return '<button class="link" type="button" data-view="' + esc(l.view) + '">' + inner.replace(/<span class="pending">Pending<\/span>/, "") + "</button>";
    }
    if (isReal(l.url)) {
      return '<a class="link" href="' + esc(l.url.trim()) + '" target="_blank" rel="noopener noreferrer">' + inner + "</a>";
    }
    return '<button class="link" type="button" data-pending="1">' + inner + "</button>";
  }

  /* Announcement */
  var an = document.getElementById("announce");
  if (cfg.announcement && cfg.announcement.text) {
    var a = cfg.announcement;
    an.innerHTML = svg("bell").replace("<svg", '<svg style="width:16px;height:16px"') + (a.tag ? '<span class="tag">' + esc(a.tag) + "</span>" : "") +
      (a.jumpTo ? '<a data-jump="' + esc(a.jumpTo) + '">' + esc(a.text) + "</a>" : "<span>" + esc(a.text) + "</span>");
    an.hidden = false;
  }

  /* Brand + nav */
  document.getElementById("brand-mark").innerHTML = svg("grid");
  document.getElementById("gate-mark").innerHTML = svg("grid");

  /* ------------------------------------------------------------------
     Site-wide passcode gate. The passcode lives in HUB_CONFIG.sitePasscode
     (links-config.js). Unlocking is remembered in sessionStorage for this
     browser tab only; "Lock" clears it. Client-side convenience gate only.
     ------------------------------------------------------------------ */
  var GATE_KEY = "prmcHubUnlocked";
  var root = document.documentElement;
  var gateForm = document.getElementById("gate-form");
  var gateInput = document.getElementById("gate-input");
  var gateError = document.getElementById("gate-error");
  var lockBtn = document.getElementById("lock-btn");
  var gateOn = typeof cfg.sitePasscode === "string" && cfg.sitePasscode.length > 0;
  if (!gateOn) lockBtn.hidden = true;

  function showError(msg) {
    gateError.textContent = msg; gateError.hidden = false;
    gateInput.setAttribute("aria-invalid", "true");
    gateInput.classList.remove("shake"); void gateInput.offsetWidth; gateInput.classList.add("shake");
  }
  function unlock() {
    try { sessionStorage.setItem(GATE_KEY, "1"); } catch (e) {}
    root.classList.remove("locked");
    gateInput.value = ""; gateError.hidden = true; gateInput.removeAttribute("aria-invalid");
    window.scrollTo(0, 0);
    route();
  }
  function lock() {
    try { sessionStorage.removeItem(GATE_KEY); } catch (e) {}
    if (!modal.hidden) modal.hidden = true;
    root.classList.add("locked");
    try { document.getElementById("sv-iframe").removeAttribute("src"); } catch (e) {}
    window.scrollTo(0, 0);
    gateInput.value = ""; gateError.hidden = true; gateInput.removeAttribute("aria-invalid");
    setTimeout(function () { gateInput.focus(); }, 0);
  }
  gateForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = gateInput.value;
    if (!v) { showError("Please enter the passcode."); gateInput.focus(); return; }
    if (v === cfg.sitePasscode) { unlock(); return; }
    showError("That passcode doesn't match. Please try again.");
    gateInput.select();
  });
  gateInput.addEventListener("input", function () {
    if (!gateError.hidden) { gateError.hidden = true; gateInput.removeAttribute("aria-invalid"); }
  });
  lockBtn.addEventListener("click", lock);
  if (root.classList.contains("locked")) { setTimeout(function () { gateInput.focus({ preventScroll: true }); }, 0); }
  document.getElementById("nav").innerHTML =
    '<a href="#top" data-nav="top" class="on">Home</a>' +
    cfg.categories.map(function (c) { return '<a href="#cat-' + esc(c.id) + '" data-jump="' + esc(c.id) + '">' + esc(c.title) + "</a>"; }).join("");

  /* Hero */
  document.getElementById("kicker").textContent = cfg.hero.kicker;
  /* Hero secondary button: jump to a category, open a real URL, or show "pending". */
  var h2 = cfg.hero.secondaryButton || cfg.hero.scheduleButton || { label: "View announcements", jumpTo: "education" };
  var portal = document.getElementById("hero2-btn");
  portal.textContent = h2.label || "View announcements";
  if (isReal(h2.url)) {
    portal.href = h2.url.trim(); portal.target = "_blank"; portal.rel = "noopener noreferrer";
  } else if (h2.jumpTo) {
    portal.setAttribute("data-jump", h2.jumpTo);
  } else { portal.setAttribute("data-pending", "1"); portal.setAttribute("role", "button"); }

  var tileIds = ["schedules", "policies", "forms", "education"];
  document.getElementById("tiles").innerHTML = tileIds.map(function (id) {
    var c = cfg.categories.filter(function (x) { return x.id === id; })[0];
    return c ? '<button class="tile" type="button" data-jump="' + esc(id) + '">' + svg(c.icon) + esc(c.title) + "</button>" : "";
  }).join("");

  /* Cards */
  var total = 0;
  document.getElementById("grid").innerHTML = cfg.categories.map(function (c) {
    total += c.links.length;
    return '<article class="card" id="cat-' + esc(c.id) + '"><div class="card-head"><div class="ic tone-' + esc(c.tone) + '">' + svg(c.icon) +
      "</div><h3>" + esc(c.title) + '</h3></div><ul class="links">' +
      c.links.map(function (l) { return "<li>" + linkHTML(l, false) + "</li>"; }).join("") + "</ul></article>";
  }).join("");
  document.getElementById("count").textContent = cfg.categories.length + " categories · " + total + " resources";

  /* Footer */
  document.getElementById("footer-text").textContent = cfg.footer;

  /* Quick links modal */
  var modal = document.getElementById("modal");
  document.getElementById("quick-list").innerHTML = cfg.quickLinks.map(function (l) { return "<li>" + linkHTML(l, true) + "</li>"; }).join("");
  var lastFocus = null;
  function openModal() { lastFocus = document.activeElement; modal.hidden = false; var f = modal.querySelector(".link,.icon-btn"); if (f) f.focus(); }
  function closeModal() { modal.hidden = true; if (lastFocus) lastFocus.focus(); }
  document.getElementById("quick-btn").addEventListener("click", openModal);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  /* Toast */
  var toast = document.getElementById("toast"), tt;
  function showToast() {
    toast.innerHTML = "Link pending — add URL in <code>links-config.js</code>";
    toast.classList.add("show"); clearTimeout(tt);
    tt = setTimeout(function () { toast.classList.remove("show"); }, 3200);
  }

  /* Jump to + highlight a category card */
  function jump(id) {
    var el = document.getElementById("cat-" + id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("flash");
    setTimeout(function () { el.classList.remove("flash"); }, 1600);
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target : e.target.parentElement;
    if (t.closest("[data-close]")) { closeModal(); return; }
    var j = t.closest("[data-jump]");
    var vw = t.closest("[data-view]");
    if (vw) { e.preventDefault(); if (!modal.hidden) closeModal(); openView(vw.getAttribute("data-view")); return; }
    if (t.closest("[data-back]")) { e.preventDefault(); goHub(); return; }
    if (j && inSchedule()) { e.preventDefault(); var jid = j.getAttribute("data-jump"); goHub(); setTimeout(function () { jump(jid); }, 60); return; }
    if (j) { e.preventDefault(); jump(j.getAttribute("data-jump")); return; }
    if (t.closest("#browse-btn")) { document.getElementById("browse").scrollIntoView({ behavior: "smooth" }); return; }
    var p = t.closest("[data-pending]");
    if (p) { e.preventDefault(); showToast(); return; }
    var n = t.closest("[data-nav='top']");
    if (n && inSchedule()) { e.preventDefault(); goHub(); return; }
    if (n) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });
  /* ------------------------------------------------------------------
     Block & Rotation Schedule view (hash route: #block-schedule).
     Lives behind the same passcode gate: while <html> is "locked" every
     element except the gate is hidden, and nothing below loads the
     calendar until the gate is open.
     ------------------------------------------------------------------ */
  var bs = cfg.blockSchedule || { calendars: [] };
  var VIEW_HASH = "#block-schedule";
  var svEl = document.getElementById("schedule-view");
  var heroEl = document.getElementById("hero"), browseEl = document.getElementById("browse");
  var iframe = document.getElementById("sv-iframe");
  var calSel = document.getElementById("sv-cal"), calWrap = document.getElementById("sv-cal-wrap");
  var openBtn = document.getElementById("sv-open");
  var HUB_TITLE = document.title;
  var state = { tab: "", mode: "", cal: 0, built: false };
  var MODES = ["MONTH", "WEEK", "AGENDA"];
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function inSchedule() { return !svEl.hidden; }
  function calendars() { return (bs.calendars || []).filter(function (c) { return c && c.id; }); }
  function curCal() { return calendars()[state.cal] || null; }
  function embedUrl() {
    var c = curCal(); if (!c) return "";
    var p = [
      "height=700", "wkst=1", "ctz=" + encodeURIComponent(bs.timezone || "America/Los_Angeles"),
      "showTitle=0", "showNav=1", "showPrint=0", "showTabs=0", "showCalendars=0", "showTz=1",
      "mode=" + state.mode, "src=" + encodeURIComponent(c.id)
    ];
    if (c.color) p.push("color=" + encodeURIComponent(c.color));
    return "https://calendar.google.com/calendar/embed?" + p.join("&");
  }
  function openUrl() {
    var c = curCal(); if (!c) return "#";
    if (isReal(c.openUrl)) return c.openUrl.trim();
    var b64 = btoa(c.id).replace(/=+$/, "");
    return "https://calendar.google.com/calendar/u/0/r?cid=" + encodeURIComponent(b64);
  }
  function isPublic() { return bs.visibility === "public"; }

  function fmtDate(iso) { var p = iso.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2]); return { dow: DOW[d.getDay()], mon: MON[d.getMonth()], day: d.getDate(), year: d.getFullYear(), month: d.getMonth(), d: d }; }
  function fmtTime(hm) { var p = hm.split(":").map(Number), h = p[0] % 12 || 12; return h + (p[1] ? ":" + (p[1] < 10 ? "0" : "") + p[1] : "") + (p[0] < 12 ? " AM" : " PM"); }
  function todayISO() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }

  function buildStatic() {
    if (state.built) return; state.built = true;
    document.getElementById("sv-title").textContent = bs.title || "Block & Rotation Schedule";
    document.getElementById("sv-sub").textContent = "Live calendar and a safe local preview, in one place.";
    state.mode = MODES.indexOf(bs.defaultView) >= 0 ? bs.defaultView : "MONTH";
    state.tab = bs.defaultTab === "live" || bs.defaultTab === "snapshot" ? bs.defaultTab : (isPublic() ? "live" : "snapshot");
    var cals = calendars();
    calSel.innerHTML = cals.map(function (c, i) { return '<option value="' + i + '">' + esc(c.name || c.id) + "</option>"; }).join("");
    calWrap.hidden = cals.length < 2;
    calSel.addEventListener("change", function () { state.cal = +calSel.value || 0; renderLive(); });
    document.getElementById("sv-modes").addEventListener("click", function (e) {
      var b = e.target.closest("[data-mode]"); if (!b) return;
      state.mode = b.getAttribute("data-mode"); renderLive();
    });
    document.querySelector(".sv-tabs").addEventListener("click", function (e) {
      var b = e.target.closest("[data-tab]"); if (!b) return;
      state.tab = b.getAttribute("data-tab"); renderTabs();
    });
    var c0 = cals[0];
    document.getElementById("sv-note").innerHTML = isPublic()
      ? '<strong>Live calendar.</strong> This calendar is shared publicly, so it should load for anyone.'
      : '<strong>Signed in vs. signed out</strong>' +
        '<ul><li><b>Signed in</b> to a Google account with access to this calendar: the live calendar shows below.</li>' +
        '<li><b>Signed out</b> or no access: Google shows a sign-in page instead. Use the <b>Local Preview Snapshot</b> tab.</li></ul>';
    renderSnapshot();
  }

  function renderLive() {
    var c = curCal();
    document.querySelectorAll("#sv-modes [data-mode]").forEach(function (b) {
      var on = b.getAttribute("data-mode") === state.mode;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var url = embedUrl();
    iframe.setAttribute("data-src", url);
    if (state.tab === "live" && url && iframe.getAttribute("src") !== url) iframe.setAttribute("src", url);
    openBtn.href = openUrl();
    openBtn.hidden = !c;
    if (c) openBtn.title = "Opens " + (c.name || "calendar") + " in a new tab";
  }

  function renderTabs() {
    ["live", "snapshot"].forEach(function (k) {
      var on = state.tab === k;
      var t = document.getElementById("tab-" + k);
      t.classList.toggle("on", on); t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1;
      document.getElementById("panel-" + k).hidden = !on;
    });
    renderLive();
  }

  function renderSnapshot() {
    var s = window.HUB_SNAPSHOT, box = document.getElementById("sv-snap"), note = document.getElementById("sv-snap-note");
    note.innerHTML = '<strong>Preview only.</strong> This is a safe snapshot of program events (didactics, scholarly activity, Mini Med, retreat). ' +
      '<b>It does not list block or rotation assignments.</b> Use the live calendar for those.';
    if (!s || !s.events || !s.events.length) { box.innerHTML = '<p class="sv-empty">No snapshot available yet.</p>'; return; }
    var today = todayISO();
    var ev = s.events.filter(function (e) { return e.date >= today; });
    if (!ev.length) { box.innerHTML = '<p class="sv-empty">No upcoming events in this snapshot.</p>'; return; }
    var months = [], byMonth = {};
    ev.forEach(function (e) {
      var f = fmtDate(e.date), key = f.year + "-" + f.month;
      if (!byMonth[key]) { byMonth[key] = { label: ["January","February","March","April","May","June","July","August","September","October","November","December"][f.month] + " " + f.year, items: [] }; months.push(key); }
      byMonth[key].items.push({ e: e, f: f });
    });
    box.innerHTML = months.map(function (k) {
      var m = byMonth[k];
      return '<div class="sv-month"><h3>' + esc(m.label) + '</h3><ul class="sv-events">' + m.items.map(function (x) {
        var when = x.e.allDay ? "All day" : fmtTime(x.e.start) + " – " + fmtTime(x.e.end);
        return '<li><div class="sv-date"><span>' + x.f.dow + '</span><b>' + x.f.day + '</b></div><div class="sv-ev"><div class="sv-ev-t">' + esc(x.e.title) + '</div><div class="sv-ev-w">' + when + "</div></div></li>";
      }).join("") + "</ul></div>";
    }).join("") + '<p class="sv-foot">Snapshot of the program calendar as of ' + esc(s.generated || "") + ' · times are Pacific.</p>';
  }

  function showSchedule() {
    buildStatic();
    svEl.hidden = false; heroEl.hidden = true; browseEl.hidden = true;
    document.title = (bs.title || "Block & Rotation Schedule") + " · PRMC IM Resource Hub (Draft)";
    renderTabs();
    document.querySelectorAll("#nav a").forEach(function (a) { a.classList.remove("on"); });
    window.scrollTo(0, 0);
    document.getElementById("sv-title").focus({ preventScroll: true });
  }
  function showHub() {
    if (!inSchedule() && !heroEl.hidden) return;
    svEl.hidden = true; heroEl.hidden = false; browseEl.hidden = false;
    iframe.removeAttribute("src");
    document.title = HUB_TITLE;
    var home = document.querySelector("#nav a[data-nav='top']"); if (home) home.classList.add("on");
  }
  function route() {
    if (root.classList.contains("locked")) return;
    if (location.hash === VIEW_HASH) showSchedule(); else showHub();
  }
  function openView(name) { if (name === "block-schedule") { if (location.hash === VIEW_HASH) route(); else location.hash = VIEW_HASH; } }
  function goHub() { if (location.hash === VIEW_HASH) { history.pushState(null, "", location.pathname + location.search + "#top"); } route(); window.scrollTo(0, 0); }
  window.addEventListener("hashchange", route);
  route();

})();
