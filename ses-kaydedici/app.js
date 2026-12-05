/* Online ses kaydedici: mikrofon -> MediaRecorder, canlı dalga, duraklat/devam, WAV ve MP3 dışa aktarma. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$;
  var LAME = "https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js";
  var st = $("#st"), devSel = $("#dev"), fmtSel = $("#fmt"), cv = $("#wave"), meter = $("#meter"), timer = $("#timer"), dot = $("#dot"), label = $("#lbl");
  var startB = $("#start"), pauseB = $("#pause"), stopB = $("#stop"), list = $("#takes"), opts = $("#opts");
  var stream = null, an = null, rec = null, chunks = [], raf = 0, t0 = 0, paused = 0, pauseAt = 0, takes = [], n = 0, pk = 0;
  var sc = MT.scroller(cv);

  if (!MT.precheck(st, "Mikrofon")) { startB.disabled = true; return; }
  if (!MT.hasRecorder) { MT.state(st, { type: "error", title: "Bu tarayıcı ses kaydı yapamıyor", html: "MediaRecorder desteği yok. Chrome, Edge, Firefox ya da Safari 14.1 ve üstünü kullan." }); startB.disabled = true; return; }
  var mimes = MT.mimes("audio");
  fmtSel.innerHTML = mimes.map(function (m, i) { return '<option value="' + i + '">' + m.label + "</option>"; }).join("") || "<option>Tarayıcı varsayılanı</option>";

  function idle() { sc.draw(false); }
  idle();
  window.addEventListener("resize", function () { if (!rec) idle(); });

  function listDevices(cur) { return MT.devices("audioinput").then(function (l) { MT.fillSelect(devSel, l, cur, "Mikrofon"); }); }
  listDevices();

  function openMic() {
    var ns = $("#ns").checked;
    var c = { audio: { echoCancellation: ns, noiseSuppression: ns, autoGainControl: ns, channelCount: { ideal: 1 } } };
    if (devSel.value) c.audio.deviceId = { exact: devSel.value };
    return navigator.mediaDevices.getUserMedia(c);
  }
  function loop() {
    var s = an.sample();
    var v = MT.pct(s.db);
    meter.style.setProperty("--v", v.toFixed(3));
    pk = Math.max(pk * 0.97, v); meter.style.setProperty("--p", pk.toFixed(3));
    if (rec && rec.state === "recording") { sc.push(s.peak); timer.textContent = MT.clock(elapsed(), true); }
    sc.draw(rec && rec.state === "recording");
    raf = requestAnimationFrame(loop);
  }
  function elapsed() { return (pauseAt || performance.now()) - t0 - paused; }
  function ui(state) {
    startB.hidden = state !== "idle"; pauseB.hidden = stopB.hidden = state === "idle"; opts.hidden = state !== "idle";
    dot.hidden = state === "idle"; dot.classList.toggle("is-paused", state === "paused");
    label.textContent = state === "rec" ? "Kaydediliyor" : state === "paused" ? "Duraklatıldı" : "Hazır";
    pauseB.textContent = state === "paused" ? "Devam et" : "Duraklat";
  }
  function warn(e) { e.preventDefault(); e.returnValue = ""; }

  startB.addEventListener("click", function () {
    MT.state(st, null); startB.disabled = true;
    openMic().then(function (s) {
      stream = s;
      var cur = s.getAudioTracks()[0].getSettings().deviceId;
      listDevices(cur);
      an = MT.analyser(s, 1024);
      var m = mimes[+fmtSel.value], o = { audioBitsPerSecond: 128000 };
      if (m) o.mimeType = m.mime;
      try { rec = new MediaRecorder(s, o); } catch (e) { rec = new MediaRecorder(s); }
      chunks = [];
      rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = finish;
      rec.start(500);
      t0 = performance.now(); paused = 0; pauseAt = 0; sc.reset(); pk = 0;
      ui("rec"); loop();
      window.addEventListener("beforeunload", warn);
      UI.track("tool_use", { tool: "ses-kaydedici", step: "start" });
    }).catch(function (e) { MT.state(st, MT.errorInfo(e, "Mikrofon")); }).then(function () { startB.disabled = false; });
  });
  pauseB.addEventListener("click", function () {
    if (!rec) return;
    if (rec.state === "recording") { rec.pause(); pauseAt = performance.now(); ui("paused"); }
    else if (rec.state === "paused") { rec.resume(); paused += performance.now() - pauseAt; pauseAt = 0; ui("rec"); }
  });
  stopB.addEventListener("click", function () { if (rec && rec.state !== "inactive") rec.stop(); });
  document.addEventListener("keydown", function (e) {
    if (e.target.closest("input, textarea, select, button") || e.ctrlKey || e.metaKey) return;
    if (e.code === "Space") { e.preventDefault(); if (!rec) startB.click(); else pauseB.click(); }
  });

  function finish() {
    var dur = elapsed(), type = (rec.mimeType || (chunks[0] && chunks[0].type) || "audio/webm").split(";")[0];
    cancelAnimationFrame(raf); an.close(); MT.stop(stream); stream = null; rec = null;
    meter.style.setProperty("--v", 0); meter.style.setProperty("--p", 0);
    window.removeEventListener("beforeunload", warn);
    ui("idle"); timer.textContent = MT.clock(dur, true);
    var blob = new Blob(chunks, { type: type });
    if (!blob.size) { MT.state(st, { type: "error", title: "Kayıt boş", html: "Mikrofondan ses gelmedi. Cihaz seçimini kontrol edip tekrar dene." }); return; }
    n++;
    var t = { id: n, blob: blob, dur: dur, url: URL.createObjectURL(blob), name: "ses-kaydi-" + n + "_" + MT.stamp() };
    takes.unshift(t); render();
    UI.track("tool_use", { tool: "ses-kaydedici", step: "done", sec: Math.round(dur / 1000) });
  }

  function render() {
    $("#takesWrap").hidden = !takes.length;
    list.innerHTML = takes.map(function (t) {
      return '<li class="mt-take" data-id="' + t.id + '"><div class="mt-take-top"><b>Kayıt ' + t.id + '</b><span>' + MT.clock(t.dur) + " · " + UI.bytes(t.blob.size) + " · " + MT.ext(t.blob.type).toUpperCase() + '</span></div>' +
        '<audio controls preload="metadata" src="' + t.url + '"></audio>' +
        '<div class="row"><button type="button" class="btn btn--sm btn--primary" data-a="orig">' + MT.ext(t.blob.type).toUpperCase() + ' indir</button><button type="button" class="btn btn--sm" data-a="wav">WAV indir</button><button type="button" class="btn btn--sm" data-a="mp3">MP3 indir</button><button type="button" class="btn btn--sm btn--ghost" data-a="del" aria-label="Kayıt ' + t.id + '\'i sil">Sil</button></div></li>';
    }).join("");
    list.querySelectorAll("audio").forEach(function (a) {
      a.addEventListener("loadedmetadata", function () { if (a.duration === Infinity) { a.currentTime = 1e7; a.ontimeupdate = function () { a.ontimeupdate = null; a.currentTime = 0; }; } });
    });
  }
  list.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-a]"); if (!b) return;
    var id = +b.closest("[data-id]").getAttribute("data-id"), t = takes.filter(function (x) { return x.id === id; })[0];
    if (!t) return;
    var a = b.getAttribute("data-a");
    if (a === "orig") UI.download(t.blob, t.name + "." + MT.ext(t.blob.type));
    else if (a === "del") { URL.revokeObjectURL(t.url); takes = takes.filter(function (x) { return x !== t; }); render(); }
    else {
      var lbl = b.textContent; b.disabled = true; b.textContent = "Hazırlanıyor…";
      MT.decode(t.blob).then(function (ab) { return a === "wav" ? MT.wav(ab) : mp3(ab); })
        .then(function (out) { UI.download(out, t.name + "." + a); })
        .catch(function (err) { UI.toast(a.toUpperCase() + " oluşturulamadı: " + ((err && err.message) || "tarayıcı sesi çözemedi"), 4500); })
        .then(function () { b.disabled = false; b.textContent = lbl; });
    }
  });

  function mp3(ab) {
    return UI.load(LAME).then(function () {
      if (!window.lamejs) throw new Error("MP3 bileşeni yüklenemedi");
      var ch = Math.min(2, ab.numberOfChannels), rate = ab.sampleRate;
      if ([8000, 11025, 12000, 16000, 22050, 24000, 32000, 44100, 48000].indexOf(rate) < 0) throw new Error("örnekleme hızı desteklenmiyor (" + rate + ")");
      var enc = new lamejs.Mp3Encoder(ch, rate, 128), out = [], L = toI16(ab.getChannelData(0)), R = ch > 1 ? toI16(ab.getChannelData(1)) : null;
      var BLOCK = 1152, i = 0;
      return new Promise(function (res) {
        (function step() {
          var end = Math.min(L.length, i + BLOCK * 300);
          for (; i < end; i += BLOCK) {
            var buf = R ? enc.encodeBuffer(L.subarray(i, i + BLOCK), R.subarray(i, i + BLOCK)) : enc.encodeBuffer(L.subarray(i, i + BLOCK));
            if (buf.length) out.push(new Uint8Array(buf));
          }
          if (i < L.length) return setTimeout(step, 0);
          var f = enc.flush(); if (f.length) out.push(new Uint8Array(f));
          res(new Blob(out, { type: "audio/mpeg" }));
        })();
      });
    });
  }
  function toI16(f) { var o = new Int16Array(f.length); for (var i = 0; i < f.length; i++) { var x = Math.max(-1, Math.min(1, f[i])); o[i] = x < 0 ? x * 0x8000 : x * 0x7fff; } return o; }
});
