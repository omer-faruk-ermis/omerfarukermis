/* Ses kesme: dalga formu + sürüklenebilir başlangıç/bitiş, seçimi dinle, fade, MP3/WAV dışa aktarma. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$, AT = window.AT;
  var drop = $("#drop"), work = $("#work"), st = $("#st"), wave = $("#wave"), cv = $("#cv"), selEl = $("#sel"), ph = $("#ph"), hS = $("#hS"), hE = $("#hE");
  var ts = $("#ts"), te = $("#te"), lenO = $("#len"), playB = $("#play"), go = $("#go"), est = $("#est"), result = $("#result"), resAudio = $("#resAudio");
  var file = null, ab = null, peaks = null, peakW = 0, s = 0, e = 0, cursor = 0, fmt = "mp3", out = null, outName = "", busy = false, token = 0;
  var actx = null, src = null, playT0 = 0, playFrom = 0, raf = 0;

  UI.dropzone(drop, { accept: "audio/*,video/*,.mp3,.wav,.m4a,.ogg,.oga,.opus,.aac,.flac,.webm,.mp4", onFiles: function (f) { open(f[0]); } });
  $("#other").addEventListener("click", function () { if (busy) return; stop(); reset(); drop.click(); });
  MT.seg($("#fmt"), function (v) { fmt = v; $("#brF").hidden = v !== "mp3"; go.textContent = v === "mp3" ? "Kes ve MP3 hazırla" : "Kes ve WAV hazırla"; update(); });
  $("#br").addEventListener("change", update);
  $("#fi").addEventListener("change", update); $("#fo").addEventListener("change", update);

  function reset() { token++; file = ab = peaks = out = null; work.hidden = true; drop.hidden = false; result.hidden = true; $("#prog").hidden = true; MT.state(st, null); if (resAudio.src) URL.revokeObjectURL(resAudio.src); resAudio.removeAttribute("src"); }

  function open(f) {
    if (!f || busy) return;
    stop(); reset(); file = f; var my = token;
    drop.hidden = true; busy = true;
    var pr = $("#prog"), bar = $("#progBar"); pr.hidden = false; $("#progMsg").textContent = "Ses açılıyor…";
    var t0 = performance.now(), fake = setInterval(function () { bar.style.setProperty("--p", Math.round(Math.min(0.92, (performance.now() - t0) / (f.size / 4e5 + 1500)) * 100) + "%"); }, 150);
    if (f.size > (MT.isMobile ? 200 : 700) * 1024 * 1024) MT.state(st, { type: "warn", title: "Büyük dosya (" + UI.bytes(f.size) + ")", html: "Açılması uzun sürebilir; telefonda tarayıcı sekmeyi kapatabilir." });
    AT.preloadMp3();
    AT.decode(f).then(function (b) {
      if (my !== token) return;
      if (!b || b.duration < 0.05) throw Object.assign(new Error("empty"), { empty: true });
      ab = b; s = 0; e = b.duration; cursor = 0; peaks = null;
      pr.hidden = true; MT.state(st, null); work.hidden = false;
      $("#fname").textContent = f.name;
      $("#fmeta").textContent = UI.bytes(f.size) + " · " + AT.fmtTime(b.duration) + " · " + (b.numberOfChannels > 1 ? "stereo" : "mono");
      hS.setAttribute("aria-valuemax", b.duration.toFixed(1)); hE.setAttribute("aria-valuemax", b.duration.toFixed(1));
      ruler(); draw(); update();
      UI.track("tool_use", { tool: "ses-kesme", step: "open", sec: Math.round(b.duration) });
    }).catch(function (err) {
      if (my !== token) return;
      pr.hidden = true; drop.hidden = false;
      MT.state(st, err && err.empty ? { type: "error", title: "Dosyada ses yok", html: "Dosya açıldı ama ses bulunamadı." } : { type: "error", title: "Ses açılamadı", html: AT.decodeError(f) });
    }).then(function () { clearInterval(fake); busy = false; });
  }

  /* ---------- çizim ---------- */
  function draw() {
    if (!ab) return;
    var f = MT.fit(cv), g = f.g, w = f.w, h = f.h, c = MT.colors();
    var cols = Math.max(50, Math.floor(w / 2));
    if (!peaks || peakW !== cols) { peaks = AT.peaks(ab, cols); peakW = cols; }
    var mx = 0.001; for (var i = 0; i < peaks.length; i++) mx = Math.max(mx, Math.abs(peaks[i]));
    var sc = (h / 2 - 6) / Math.min(1, mx * 1.05), x0 = s / ab.duration * w, x1 = e / ab.duration * w;
    g.clearRect(0, 0, w, h);
    g.fillStyle = c.line; g.fillRect(0, h / 2 - 0.5, w, 1);
    for (var x = 0; x < cols; x++) {
      var px = x * w / cols, inSel = px >= x0 && px <= x1;
      var top = h / 2 - peaks[x * 2 + 1] * sc, hh = (peaks[x * 2 + 1] - peaks[x * 2]) * sc;
      g.fillStyle = inSel ? c.accent : c.muted; g.globalAlpha = inSel ? 0.95 : 0.45;
      g.fillRect(px, Math.min(top, h / 2 - 0.5), Math.max(1, w / cols - 0.6), Math.max(1, hh));
    }
    g.globalAlpha = 1;
    place();
  }
  function place() {
    var d = ab.duration;
    hS.style.left = (s / d * 100) + "%"; hE.style.left = (e / d * 100) + "%";
    selEl.style.left = (s / d * 100) + "%"; selEl.style.width = ((e - s) / d * 100) + "%";
    hS.setAttribute("aria-valuenow", s.toFixed(1)); hS.setAttribute("aria-valuetext", AT.fmtTime(s));
    hE.setAttribute("aria-valuenow", e.toFixed(1)); hE.setAttribute("aria-valuetext", AT.fmtTime(e));
  }
  function ruler() {
    var d = ab.duration, n = window.innerWidth < 600 ? 4 : 6, h = "";
    for (var i = 0; i <= n; i++) h += "<span>" + AT.fmtTime(d * i / n, 0) + "</span>";
    $("#ruler").innerHTML = h;
  }
  var rt = 0;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (ab) { ruler(); draw(); } }, 120); });

  function update(skipInputs) {
    if (!ab) return;
    if (skipInputs !== true) { ts.value = AT.fmtTime(s, 2); te.value = AT.fmtTime(e, 2); }
    lenO.textContent = AT.fmtTime(e - s, 1);
    var ch = Math.min(2, ab.numberOfChannels);
    est.textContent = "Tahmini " + UI.bytes(AT.estimate(e - s, fmt, +$("#br").value, ch));
    go.disabled = e - s < 0.05;
    draw();
  }
  function setS(v) { s = Math.max(0, Math.min(v, e - 0.05)); }
  function setE(v) { e = Math.min(ab.duration, Math.max(v, s + 0.05)); }

  /* ---------- sürükleme ---------- */
  function timeAt(ev) { var r = wave.getBoundingClientRect(); return Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * ab.duration; }
  var drag = null;
  wave.addEventListener("pointerdown", function (ev) {
    if (!ab) return;
    var t = timeAt(ev);
    drag = ev.target === hS ? "s" : ev.target === hE ? "e" : (Math.abs(t - s) <= Math.abs(t - e) ? "s" : "e");
    if (ev.target !== hS && ev.target !== hE) { cursor = t; drag === "s" ? setS(t) : setE(t); update(); }
    (drag === "s" ? hS : hE).focus({ preventScroll: true });
    try { wave.setPointerCapture(ev.pointerId); } catch (x) {}
    ev.preventDefault();
  });
  wave.addEventListener("pointermove", function (ev) { if (!drag) return; var t = timeAt(ev); drag === "s" ? setS(t) : setE(t); update(); });
  function endDrag() { if (drag && src) restartIfPlaying(); drag = null; }
  wave.addEventListener("pointerup", endDrag); wave.addEventListener("pointercancel", endDrag);
  [[hS, "s"], [hE, "e"]].forEach(function (p) {
    p[0].addEventListener("keydown", function (ev) {
      var k = ev.key, st0 = ev.shiftKey ? 1 : 0.1, v = p[1] === "s" ? s : e;
      if (k === "ArrowLeft" || k === "ArrowDown") v -= st0; else if (k === "ArrowRight" || k === "ArrowUp") v += st0;
      else if (k === "Home") v = 0; else if (k === "End") v = ab.duration; else return;
      ev.preventDefault(); p[1] === "s" ? setS(v) : setE(v); update();
    });
  });
  [[ts, "s"], [te, "e"]].forEach(function (p) {
    p[0].addEventListener("change", function () { var v = AT.parseTime(p[0].value); if (isFinite(v)) { p[1] === "s" ? setS(v) : setE(v); } update(); });
  });

  document.querySelectorAll("[data-preset]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (!ab) return;
      var d = ab.duration, p = b.dataset.preset;
      if (p === "all") { s = 0; e = d; }
      else {
        var L = +p, start = cursor > 0 ? cursor : s;
        if (start + L > d) start = Math.max(0, d - L);
        s = start; e = Math.min(d, start + L);
        $("#fi").value = L >= 30 ? "0.5" : "0"; $("#fo").value = L >= 30 ? "2" : "0.5";
      }
      update(); UI.toast(p === "all" ? "Tüm dosya seçildi" : "Seçim " + AT.fmtTime(e - s, 0) + " yapıldı");
    });
  });

  /* ---------- dinleme ---------- */
  function stop() {
    if (src) { try { src.onended = null; src.stop(); } catch (x) {} src = null; }
    cancelAnimationFrame(raf); ph.hidden = true; playB.querySelector("span").textContent = "Seçimi dinle";
  }
  function restartIfPlaying() { stop(); play(); }
  function play() {
    if (!ab) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!actx) actx = new AC();
    if (actx.state === "suspended") actx.resume();
    var fi = +$("#fi").value, fo = +$("#fo").value, dur = e - s, g = actx.createGain(), t = actx.currentTime + 0.02;
    fi = Math.min(fi, dur / 2); fo = Math.min(fo, dur / 2);
    g.gain.setValueAtTime(fi ? 0.0001 : 1, t);
    if (fi) g.gain.linearRampToValueAtTime(1, t + fi);
    if (fo) { g.gain.setValueAtTime(1, t + dur - fo); g.gain.linearRampToValueAtTime(0.0001, t + dur); }
    src = actx.createBufferSource(); src.buffer = ab; src.connect(g); g.connect(actx.destination);
    src.start(t, s, dur); playT0 = t; playFrom = s;
    src.onended = function () { stop(); };
    playB.querySelector("span").textContent = "Durdur"; ph.hidden = false;
    (function tick() { var pos = playFrom + Math.max(0, actx.currentTime - playT0); ph.style.left = (Math.min(pos, e) / ab.duration * 100) + "%"; raf = requestAnimationFrame(tick); })();
  }
  playB.addEventListener("click", function () { if (src) stop(); else play(); });
  document.addEventListener("keydown", function (ev) {
    if (!ab || ev.target.closest("input, textarea, select, button, [role=slider]") || ev.ctrlKey || ev.metaKey) return;
    if (ev.code === "Space") { ev.preventDefault(); playB.click(); }
  });

  /* ---------- dışa aktarma ---------- */
  go.addEventListener("click", function () {
    if (!ab || busy) return;
    busy = true; go.disabled = true; result.hidden = true;
    var pr = $("#prog2"), bar = $("#progBar2"), m = $("#progMsg2"), kbps = +$("#br").value, my = token, a = s, b = e;
    pr.hidden = false; bar.style.setProperty("--p", "0%"); m.textContent = fmt === "mp3" ? "MP3'e kodlanıyor… %0" : "WAV hazırlanıyor…";
    setTimeout(function () {
      var d = AT.fade(AT.slice(ab, a, b), +$("#fi").value, +$("#fo").value);
      var p = fmt === "mp3" ? AT.mp3(d, kbps, function (x) { bar.style.setProperty("--p", Math.round(x * 100) + "%"); m.textContent = "MP3'e kodlanıyor… %" + Math.round(x * 100); }) : Promise.resolve(AT.wav(d));
      p.then(function (blob) {
        if (my !== token) return;
        out = blob; outName = AT.baseName(file.name) + "-" + Math.round(b - a) + "sn." + fmt;
        pr.hidden = true; result.hidden = false;
        $("#resName").textContent = outName;
        $("#resMeta").textContent = AT.fmtTime(b - a, 2) + " · " + UI.bytes(blob.size);
        $("#dl").textContent = fmt.toUpperCase() + " indir";
        if (resAudio.src) URL.revokeObjectURL(resAudio.src);
        resAudio.src = URL.createObjectURL(blob);
        result.scrollIntoView({ block: "nearest", behavior: "smooth" });
        UI.track("tool_use", { tool: "ses-kesme", step: "done", fmt: fmt, sec: Math.round(b - a) });
      }).catch(function (err) {
        pr.hidden = true;
        MT.state(st, { type: "error", title: fmt.toUpperCase() + " oluşturulamadı", html: MT.esc((err && err.message) || "Bilinmeyen hata") + " WAV seçip tekrar dene." });
      }).then(function () { busy = false; go.disabled = false; });
    }, 30);
  });
  $("#dl").addEventListener("click", function () { if (out) UI.download(out, outName); });
});
