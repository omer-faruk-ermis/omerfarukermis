/* Geri sayım sayacı — sayfa davranışı */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.getElementById(s); };
  var KEY = "cd-state", baseTitle = document.title, CIRC = 578.05;
  var st = { mode: "timer", total: 300, left: 300000, endAt: 0, run: false, done: false, label: "", to: "", title: "", sound: true, tone: "beep", vol: 70, auto: false };
  try { var s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && s.mode) st = Object.assign(st, s); } catch (e) {}

  /* URL parametreleri: ?t=300&b=Pomodoro&auto=1  ya da  ?to=2027-01-01T00:00&b=Yılbaşı */
  var q = new URLSearchParams(location.search), fromUrl = false;
  if (q.get("t") && +q.get("t") > 0) {
    var t = Math.min(359999, Math.round(+q.get("t")));
    st.mode = "timer"; st.total = t; st.left = t * 1000; st.run = false; st.done = false; st.label = (q.get("b") || "").slice(0, 60); fromUrl = true;
  } else if (q.get("to") && !isNaN(Date.parse(q.get("to")))) {
    st.mode = "date"; st.to = q.get("to").slice(0, 16); st.title = (q.get("b") || "").slice(0, 60); fromUrl = true;
  }
  var autoStart = fromUrl && q.get("auto") === "1";

  var dateLabel = document.createElement("div");
  dateLabel.className = "cd-label"; dateLabel.style.textAlign = "center"; dateLabel.style.fontSize = "var(--fs-sm)"; dateLabel.hidden = true;
  $("days").parentNode.insertBefore(dateLabel, $("days"));

  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function fmt(sec) {
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return h ? h + ":" + pad(m) + ":" + pad(s) : pad(m) + ":" + pad(s);
  }
  function inputsTotal() { return Math.max(0, (+$("h").value || 0) * 3600 + (+$("m").value || 0) * 60 + (+$("s").value || 0)); }
  function setInputs(t) { $("h").value = Math.floor(t / 3600); $("m").value = Math.floor(t % 3600 / 60); $("s").value = t % 60; }
  function leftMs() { return st.run ? Math.max(0, st.endAt - Date.now()) : st.left; }

  /* ---------- ses (WebAudio) ---------- */
  var ac = null, alarmTimer = 0, alarmCount = 0, blinkTimer = 0;
  function audio() {
    if (!ac) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { ac = new C(); } catch (e) { return null; } }
    if (ac.state === "suspended") ac.resume();
    return ac;
  }
  function note(c, t0, freq, dur, type, peak) {
    var o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    var v = Math.max(0.0001, peak * st.vol / 100);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.02);
  }
  function cycle() {
    var c = audio(); if (!c || !st.sound) return;
    var t0 = c.currentTime + 0.02;
    if (st.tone === "bell") { note(c, t0, 660, 0.9, "sine", 0.5); note(c, t0, 1320, 0.6, "sine", 0.18); note(c, t0 + 0.45, 880, 0.5, "sine", 0.3); }
    else if (st.tone === "soft") { note(c, t0, 523.25, 0.35, "triangle", 0.45); note(c, t0 + 0.3, 659.25, 0.5, "triangle", 0.45); }
    else { for (var i = 0; i < 3; i++) note(c, t0 + i * 0.16, 880, 0.1, "square", 0.22); }
  }
  function startAlarm() {
    stopAlarm(); alarmCount = 0; cycle();
    alarmTimer = setInterval(function () { if (++alarmCount > 59) return stopAlarm(); cycle(); }, 1000);
    try { navigator.vibrate && navigator.vibrate([300, 150, 300, 150, 300]); } catch (e) {}
    var on = false;
    blinkTimer = setInterval(function () { on = !on; document.title = on ? "⏰ Süre doldu!" : baseTitle; }, 800);
  }
  function stopAlarm() { clearInterval(alarmTimer); clearInterval(blinkTimer); alarmTimer = blinkTimer = 0; document.title = baseTitle; }

  /* ---------- çizim ---------- */
  var lastTitle = "";
  function paintTimer() {
    var ms = leftMs(), sec = Math.ceil(ms / 1000);
    if (st.run && ms <= 0) return finish();
    var tEl = $("time");
    tEl.textContent = fmt(sec);
    tEl.classList.toggle("is-long", sec >= 3600);
    var frac = st.total ? ms / (st.total * 1000) : 0;
    $("bar").style.strokeDashoffset = String(CIRC * (1 - Math.max(0, Math.min(1, frac))));
    $("cd").dataset.warn = st.run && (sec <= 10 || frac < 0.1) ? "1" : "0";
    var sub = st.done ? "Süre doldu" : st.run ? "Bitiş " + new Date(st.endAt).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }) : ms < st.total * 1000 ? "Duraklatıldı" : " ";
    $("sub").textContent = sub;
    $("label").textContent = st.label || "Zamanlayıcı";
    if (!st.done) { var tt = st.run ? fmt(sec) + " · Geri sayım" : baseTitle; if (tt !== lastTitle) { document.title = tt; lastTitle = tt; } }
  }
  var dateFired = false;
  function paintDate() {
    var target = st.to ? new Date(st.to).getTime() : NaN;
    if (isNaN(target)) { ["dd", "dh", "dm", "ds"].forEach(function (id) { $(id).textContent = id === "dd" ? "0" : "00"; }); dateLabel.textContent = "Tarih seç"; return; }
    var diff = target - Date.now(), past = diff < 0, sec = Math.floor(Math.abs(diff) / 1000);
    $("dd").textContent = new Intl.NumberFormat("tr-TR").format(Math.floor(sec / 86400));
    $("dh").textContent = pad(Math.floor(sec % 86400 / 3600));
    $("dm").textContent = pad(Math.floor(sec % 3600 / 60));
    $("ds").textContent = pad(sec % 60);
    var when = new Date(target).toLocaleString("tr-TR", { day: "numeric", month: "long", year: "numeric", weekday: "long", hour: "2-digit", minute: "2-digit" });
    dateLabel.textContent = (st.title ? st.title + " · " : "") + when + (past ? " · geçti" : "");
    $("cd").dataset.done = past ? "1" : "0";
    if (past && !dateFired && diff > -2000 && st.sound) { dateFired = true; startAlarm(); }
    var tt = past ? baseTitle : Math.floor(sec / 86400) + "g " + pad(Math.floor(sec % 86400 / 3600)) + ":" + pad(Math.floor(sec % 3600 / 60)) + ":" + pad(sec % 60) + " · " + (st.title || "Geri sayım");
    if (!alarmTimer && tt !== lastTitle) { document.title = tt; lastTitle = tt; }
  }
  function paint() { if (st.mode === "timer") paintTimer(); else paintDate(); }

  function ui() {
    var timer = st.mode === "timer";
    document.querySelectorAll("[data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === st.mode)); });
    $("timerSetup").hidden = !timer; $("dateSetup").hidden = timer;
    $("ringStage").hidden = !timer; $("days").hidden = timer; dateLabel.hidden = timer;
    $("ctrl").hidden = !timer; $("testBtn").hidden = false; $("presets").hidden = !timer;
    $("cd").dataset.done = timer && st.done ? "1" : $("cd").dataset.done;
    if (timer) $("cd").dataset.done = st.done ? "1" : "0";
    var sb = $("startBtn");
    sb.textContent = st.done ? "Alarmı durdur" : st.run ? "Duraklat" : leftMs() < st.total * 1000 && leftMs() > 0 ? "Devam" : "Başlat";
    sb.classList.toggle("btn--stop", st.run || st.done); sb.classList.toggle("btn--primary", !st.run && !st.done);
    $("soundBtn").textContent = st.sound ? "Ses açık" : "Ses kapalı";
    $("soundBtn").setAttribute("aria-pressed", String(st.sound));
    $("title").value = st.title; if (st.to) { $("date").value = st.to.slice(0, 10); $("clock").value = st.to.slice(11, 16) || "00:00"; }
    $("tone").value = st.tone; $("vol").value = st.vol; $("autoStart").checked = !!st.auto;
    shareUrl(); paint();
  }

  /* ---------- zamanlayıcı ---------- */
  var tracked = false;
  function start() {
    audio(); /* kullanıcı etkileşimiyle ses kilidini aç */
    if (st.done) { stopAlarm(); st.done = false; st.left = st.total * 1000; st.run = false; save(); ui(); return; }
    if (st.run) { st.left = leftMs(); st.run = false; save(); ui(); return; }
    if (st.left <= 0 || st.left === st.total * 1000) {
      var t = inputsTotal();
      if (!t) { UI.toast("Önce bir süre gir"); return; }
      if (t !== st.total) { st.total = t; st.label = st.label && st.left === st.total * 1000 ? st.label : ""; }
      st.total = t; st.left = t * 1000;
    }
    st.endAt = Date.now() + st.left; st.run = true; save(); ui(); loop();
    if (!tracked) { tracked = true; UI.track("tool_use", { tool: "geri-sayim", seconds: st.total }); }
  }
  function finish() {
    st.run = false; st.left = 0; st.done = true; save();
    $("time").textContent = fmt(0); $("bar").style.strokeDashoffset = String(CIRC);
    ui(); startAlarm();
  }
  function reset() { stopAlarm(); st.run = false; st.done = false; st.total = inputsTotal() || st.total; st.left = st.total * 1000; save(); ui(); }
  function plus() {
    if (st.done) { stopAlarm(); st.done = false; st.total = 60; st.left = 60000; st.endAt = Date.now() + 60000; st.run = true; save(); ui(); loop(); return; }
    if (st.run) st.endAt += 60000; else st.left += 60000;
    st.total += 60; setInputs(st.total); save(); paint();
  }
  var raf = 0, iv = 0;
  function loop() {
    if (raf) return;
    var f = function () { raf = 0; paint(); if ((st.mode === "timer" && st.run) || st.mode === "date") raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
  }
  /* arka planda rAF durur; bitişi kaçırmamak için yedek zamanlayıcı */
  iv = setInterval(function () { if (document.hidden) paint(); }, 500);

  /* ---------- tarih ---------- */
  function nextDate(month, day) {
    var n = new Date(), y = n.getFullYear(), d = new Date(y, month - 1, day, 0, 0);
    if (d <= n) d = new Date(y + 1, month - 1, day, 0, 0);
    return d;
  }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes()); }
  var DP = [["Yılbaşı", 1, 1], ["Sevgililer Günü", 2, 14], ["23 Nisan", 4, 23], ["19 Mayıs", 5, 19], ["30 Ağustos", 8, 30], ["29 Ekim", 10, 29]];
  $("datePresets").innerHTML = DP.map(function (p, i) { var d = nextDate(p[1], p[2]); return '<button type="button" class="chip" data-dp="' + i + '">' + p[0] + (i === 0 ? " " + d.getFullYear() : "") + "</button>"; }).join("");
  $("datePresets").addEventListener("click", function (e) {
    var b = e.target.closest("[data-dp]"); if (!b) return;
    var p = DP[+b.dataset.dp], d = nextDate(p[1], p[2]);
    st.to = iso(d); st.title = p[0] === "Yılbaşı" ? "Yılbaşı " + d.getFullYear() : p[0]; dateFired = false; save(); ui(); loop();
  });
  function readDate() {
    if (!$("date").value) return;
    st.to = $("date").value + "T" + ($("clock").value || "00:00"); dateFired = false; save(); shareUrl(); paint(); loop();
  }
  $("date").addEventListener("change", readDate); $("clock").addEventListener("change", readDate);
  $("title").addEventListener("input", function () { st.title = this.value.slice(0, 60); save(); shareUrl(); paint(); });

  /* ---------- paylaşım ---------- */
  function shareUrl() {
    var base = location.origin + location.pathname, p = new URLSearchParams();
    if (st.mode === "timer") { p.set("t", String(st.total || inputsTotal())); if (st.label) p.set("b", st.label); if (st.auto) p.set("auto", "1"); }
    else { if (st.to) p.set("to", st.to); if (st.title) p.set("b", st.title); }
    $("shareUrl").value = base + "?" + p.toString();
  }

  /* ---------- olaylar ---------- */
  document.querySelectorAll("[data-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      st.mode = b.dataset.mode;
      if (st.mode === "date" && !st.to) { var d = nextDate(1, 1); st.to = iso(d); st.title = "Yılbaşı " + d.getFullYear(); }
      save(); ui(); loop();
    });
  });
  ["h", "m", "s"].forEach(function (id) {
    $(id).addEventListener("input", function () {
      if (st.run) return;
      st.total = inputsTotal(); st.left = st.total * 1000; st.done = false; st.label = ""; stopAlarm(); save(); ui();
    });
  });
  $("presets").addEventListener("click", function (e) {
    var b = e.target.closest("[data-t]"); if (!b) return;
    stopAlarm(); st.total = +b.dataset.t; st.left = st.total * 1000; st.run = false; st.done = false; st.label = b.dataset.l || ""; setInputs(st.total); start();
  });
  $("startBtn").addEventListener("click", start);
  $("resetBtn").addEventListener("click", reset);
  $("plusBtn").addEventListener("click", plus);
  $("soundBtn").addEventListener("click", function () { st.sound = !st.sound; if (!st.sound) stopAlarm(); save(); ui(); });
  $("testBtn").addEventListener("click", function () { var was = st.sound; st.sound = true; cycle(); st.sound = was; });
  $("tone").addEventListener("change", function () { st.tone = this.value; save(); cycle(); });
  $("vol").addEventListener("change", function () { st.vol = +this.value; save(); cycle(); });
  $("autoStart").addEventListener("change", function () { st.auto = this.checked; save(); shareUrl(); });
  function copyShare() { shareUrl(); UI.copy($("shareUrl").value); }
  $("shareBtn").addEventListener("click", copyShare); $("shareCopy").addEventListener("click", copyShare);
  $("fsBtn").addEventListener("click", function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if ($("cd").requestFullscreen) $("cd").requestFullscreen().catch(function () {});
  });
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, textarea, select, a, summary")) return;
    if ((e.key === " " || e.code === "Space") && st.mode === "timer") { e.preventDefault(); if (!e.repeat) start(); }
    else if (e.key === "Escape" && alarmTimer) stopAlarm();
  });
  document.addEventListener("keyup", function (e) { if ((e.key === " " || e.code === "Space") && e.target.closest("button")) e.preventDefault(); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) paint(); });

  if (st.done) { st.done = false; st.left = st.total * 1000; }
  if (st.mode === "timer") setInputs(st.total);
  ui();
  if (st.run || st.mode === "date") loop();
  if (autoStart && st.mode === "timer") start();
});
