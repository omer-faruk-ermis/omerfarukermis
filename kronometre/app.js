/* Kronometre — sayfa davranışı */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.getElementById(s); };
  var KEY = "sw-state", baseTitle = document.title;
  var now = function () { return Date.now(); };
  /* durum: acc = durdurulmuş birikim (ms), start = çalışıyorsa başlangıç epoch ms, laps = toplam ms dizisi */
  var st = { acc: 0, start: 0, run: false, laps: [] };
  try { var s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && Array.isArray(s.laps)) st = s; } catch (e) {}

  var tickEls = [];
  (function () { var t = $("ticks"), h = ""; for (var i = 0; i < 60; i++) h += "<i></i>"; t.innerHTML = h; tickEls = Array.prototype.slice.call(t.children); })();

  function elapsed() { return st.acc + (st.run ? now() - st.start : 0); }
  function pad(n, l) { n = String(n); while (n.length < (l || 2)) n = "0" + n; return n; }
  /* ms → "mm:ss,cc" ya da "s:mm:ss,cc" */
  function fmt(ms, html) {
    ms = Math.max(0, Math.floor(ms));
    var h = Math.floor(ms / 3600000), m = Math.floor(ms % 3600000 / 60000), s = Math.floor(ms % 60000 / 1000), cs = Math.floor(ms % 1000 / 10);
    var main = (h ? h + ":" + pad(m) : pad(m)) + ":" + pad(s);
    return html ? main + "<small>," + pad(cs) + "</small>" : main + "," + pad(cs);
  }
  function fmtMs(ms) { /* tablo/CSV için milisaniyeli */
    ms = Math.max(0, Math.round(ms));
    var h = Math.floor(ms / 3600000), m = Math.floor(ms % 3600000 / 60000), s = Math.floor(ms % 60000 / 1000);
    return (h ? h + ":" + pad(m) : pad(m)) + ":" + pad(s) + "," + pad(ms % 1000, 3);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  var lastSec = -1, lastTitle = "";
  function paint() {
    var e = elapsed();
    $("time").innerHTML = fmt(e, true);
    var sec = Math.floor(e / 1000) % 60;
    if (sec !== lastSec || !st.run) {
      for (var i = 0; i < 60; i++) { tickEls[i].className = i < sec ? "on" : i === sec && (st.run || e > 0) ? "now" : ""; }
      lastSec = sec;
    }
    var prev = st.laps.length ? st.laps[st.laps.length - 1] : 0;
    $("lapNow").textContent = st.laps.length ? "Tur " + (st.laps.length + 1) + " · " + fmt(e - prev) : " ";
    var t = st.run ? fmt(e).replace(/,\d+$/, "") + " · Kronometre" : baseTitle;
    if (t !== lastTitle) { document.title = t; lastTitle = t; }
  }
  var raf = 0;
  function loop() { paint(); raf = st.run ? requestAnimationFrame(loop) : 0; }

  function ui() {
    $("sw").dataset.run = st.run ? "1" : "0";
    var e = elapsed();
    var sb = $("startBtn");
    sb.innerHTML = (st.run ? "Durdur" : e > 0 ? "Devam" : "Başlat") + ' <span class="kbd">Boşluk</span>';
    sb.classList.toggle("btn--primary", !st.run); sb.classList.toggle("btn--stop", st.run);
    $("lapBtn").disabled = !st.run;
    $("resetBtn").disabled = st.run || (e === 0 && !st.laps.length);
    $("state").textContent = st.run ? "Çalışıyor" : e > 0 ? "Durdu" : "Hazır";
    $("copyLaps").disabled = $("csvLaps").disabled = !st.laps.length;
    renderLaps();
    paint();
  }
  function lapRows() {
    return st.laps.map(function (t, i) { return { n: i + 1, lap: t - (i ? st.laps[i - 1] : 0), total: t }; });
  }
  function renderLaps() {
    var rows = lapRows(), tb = $("laps");
    if (!rows.length) {
      tb.innerHTML = '<tr><td colspan="3" class="laps-empty">Çalışırken Tur düğmesine ya da L tuşuna bas.</td></tr>';
      ["st-best", "st-worst", "st-avg"].forEach(function (id) { $(id).textContent = "—"; }); $("st-n").textContent = "0"; return;
    }
    var laps = rows.map(function (r) { return r.lap; });
    var best = Math.min.apply(null, laps), worst = Math.max.apply(null, laps), multi = rows.length > 1;
    tb.innerHTML = rows.slice().reverse().map(function (r) {
      var cls = multi && r.lap === best ? "best" : multi && r.lap === worst ? "worst" : "";
      var tag = cls === "best" ? '<span class="tag tag--accent">en hızlı</span>' : cls === "worst" ? '<span class="tag">en yavaş</span>' : "";
      return '<tr class="' + cls + '"><td>' + pad(r.n) + tag + "</td><td>" + fmtMs(r.lap) + "</td><td>" + fmtMs(r.total) + "</td></tr>";
    }).join("");
    $("st-n").textContent = rows.length;
    $("st-best").textContent = fmtMs(best);
    $("st-worst").textContent = fmtMs(worst);
    $("st-avg").textContent = fmtMs(laps.reduce(function (a, b) { return a + b; }, 0) / laps.length);
  }

  var tracked = false;
  function toggle() {
    if (st.run) { st.acc += now() - st.start; st.run = false; }
    else { st.start = now(); st.run = true; if (!tracked) { tracked = true; UI.track("tool_use", { tool: "kronometre" }); } }
    save(); ui(); if (st.run && !raf) loop();
  }
  function lap() { if (!st.run) return; st.laps.push(elapsed()); save(); renderLaps(); paint(); }
  function reset() { if (st.run) return; st = { acc: 0, start: 0, run: false, laps: [] }; lastSec = -1; save(); ui(); }
  function fullscreen() {
    var el = $("sw");
    if (document.fullscreenElement) document.exitFullscreen();
    else if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
  }
  function lapsText(sep) {
    return ["Tur" + sep + "Tur süresi" + sep + "Ara süre"].concat(lapRows().map(function (r) { return r.n + sep + fmtMs(r.lap) + sep + fmtMs(r.total); })).join("\n");
  }

  $("startBtn").addEventListener("click", toggle);
  $("lapBtn").addEventListener("click", lap);
  $("resetBtn").addEventListener("click", reset);
  $("fs").addEventListener("click", fullscreen);
  $("copyLaps").addEventListener("click", function () { UI.copy(lapsText("\t")); });
  $("csvLaps").addEventListener("click", function () { UI.download(new Blob(["﻿" + lapsText(";")], { type: "text/csv;charset=utf-8" }), "kronometre-turlar.csv"); });
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, textarea, select, [contenteditable]")) return;
    var k = e.key.toLocaleLowerCase("tr-TR");
    if (e.key === " " || e.code === "Space") { if (e.target.closest("a, summary")) return; e.preventDefault(); if (!e.repeat) toggle(); }
    else if (k === "l") { e.preventDefault(); lap(); }
    else if (k === "r") { e.preventDefault(); reset(); }
    else if (k === "f") { e.preventDefault(); fullscreen(); }
  });
  document.addEventListener("keyup", function (e) { if ((e.key === " " || e.code === "Space") && e.target.closest("button")) e.preventDefault(); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) paint(); });
  ui();
  if (st.run) loop();
});
