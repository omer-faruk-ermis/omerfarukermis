/* Mikrofon testi: izin akışı, cihaz seçimi, seviye ölçer, dalga, spektrum, gürültü tahmini, 5 sn kayıt-dinle. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$;
  var st = $("#st"), devSel = $("#dev"), startB = $("#start"), stopB = $("#stopMic"), live = $("#live"), idle = $("#idle");
  var meter = $("#meter"), dbEl = $("#db"), verdict = $("#verdict"), wave = $("#wave"), spec = $("#spec"), recB = $("#rec5"), prog = $("#prog"), play = $("#play");
  var stream = null, an = null, raf = 0, hist = [], pk = 0, peakMax = -100, lastV = 0, clipAt = 0, mr = null, fdom = 0, url = null;

  if (!MT.precheck(st, "Mikrofon")) { startB.disabled = true; $("#start2").disabled = true; return; }
  if (!MT.hasAudio) { MT.state(st, { type: "error", title: "Ses analizi desteklenmiyor", html: "Bu tarayıcıda Web Audio yok. Chrome, Edge, Firefox ya da Safari'nin güncel sürümüyle aç." }); startB.disabled = true; $("#start2").disabled = true; return; }

  function listDevices(cur) { return MT.devices("audioinput").then(function (l) { MT.fillSelect(devSel, l, cur, "Mikrofon"); $("#devCount").textContent = l.length; }); }
  listDevices();

  function open() {
    var ns = $("#ns").checked;
    var c = { audio: { echoCancellation: ns, noiseSuppression: ns, autoGainControl: ns } };
    if (devSel.value) c.audio.deviceId = { exact: devSel.value };
    MT.state(st, null); startB.disabled = true;
    return navigator.mediaDevices.getUserMedia(c).then(function (s) {
      release();
      stream = s;
      var tr = s.getAudioTracks()[0], set = tr.getSettings ? tr.getSettings() : {};
      an = MT.analyser(s, 2048);
      hist = []; pk = 0; peakMax = -100; clipAt = 0;
      idle.hidden = true; live.hidden = false; stopB.hidden = false; startB.hidden = true;
      $("#iName").textContent = tr.label || "Varsayılan mikrofon";
      $("#iRate").textContent = (set.sampleRate || an.rate) ? UI.fmt((set.sampleRate || an.rate) / 1000, 1) + " kHz" : "—";
      $("#iCh").textContent = set.channelCount ? (set.channelCount > 1 ? set.channelCount + " (stereo)" : "1 (mono)") : "—";
      $("#iProc").textContent = set.noiseSuppression ? "Açık" : set.noiseSuppression === false ? "Kapalı" : "—";
      tr.addEventListener("ended", function () { MT.state(st, { type: "warn", title: "Mikrofon bağlantısı kesildi", html: "Cihaz çıkarıldı ya da başka bir uygulama mikrofonu aldı.", action: { label: "Tekrar bağlan", fn: open } }); release(true); });
      listDevices(set.deviceId);
      loop();
      UI.track("tool_use", { tool: "mikrofon-testi", step: "start" });
    }).catch(function (e) { MT.state(st, MT.errorInfo(e, "Mikrofon")); }).then(function () { startB.disabled = false; });
  }
  function release(toIdle) {
    cancelAnimationFrame(raf);
    if (an) an.close(); an = null;
    MT.stop(stream); stream = null;
    if (toIdle) { live.hidden = true; idle.hidden = false; stopB.hidden = true; }
  }
  function pctile(a, q) { if (!a.length) return -100; var s = a.slice().sort(function (x, y) { return x - y; }); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; }

  var lastUi = 0;
  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (!an) return;
    var s = an.sample(), fd = an.freq();
    var v = MT.pct(s.db);
    lastV = v;
    meter.style.setProperty("--v", v.toFixed(3));
    pk = Math.max(pk - 0.006, v); meter.style.setProperty("--p", pk.toFixed(3));
    hist.push(s.db); if (hist.length > 360) hist.shift();
    if (s.peakDb > peakMax) peakMax = s.peakDb;
    if (s.peak >= 0.985) clipAt = performance.now();
    MT.drawWave(wave, an.td);
    MT.drawBars(spec, fd, an.rate);
    now = now || performance.now();
    if (now - lastUi < 250) return;
    lastUi = now;
    /* baskın frekans */
    var mi = 0, mv = 0; for (var i = 2; i < fd.length; i++) if (fd[i] > mv) { mv = fd[i]; mi = i; }
    fdom = mv > 120 ? Math.round(mi * an.rate / 2 / fd.length) : 0;
    var noise = pctile(hist, 0.1), sig = pctile(hist.slice(-180), 0.95);
    dbEl.textContent = s.db <= -99 ? "−∞ dB" : UI.fmt(s.db, 0) + " dB";
    set("#sPeak", peakMax <= -99 ? "—" : UI.fmt(peakMax, 1) + " dBFS", peakMax > -1 ? "is-bad" : "");
    set("#sNoise", hist.length > 60 ? (noise <= -90 ? "< −90 dB" : UI.fmt(noise, 0) + " dB") : "ölçülüyor…", noise > -45 ? "is-warn" : noise < -60 ? "is-good" : "");
    set("#sNoiseTxt", hist.length > 60 ? (noise < -60 ? "Sessiz ortam" : noise < -45 ? "Hafif uğultu" : "Gürültülü ortam") : "—", "");
    set("#sFreq", fdom ? (fdom >= 1000 ? UI.fmt(fdom / 1000, 1) + " kHz" : fdom + " Hz") : "—", "");
    var vd;
    if (performance.now() - clipAt < 2500) vd = ["bad", "Ses patlıyor", "Seviye tavana vuruyor (clipping). Mikrofon kazancını düşür ya da biraz uzaklaş."];
    else if (hist.length > 120 && sig < -72) vd = ["bad", "Ses gelmiyor", "Mikrofon sessiz. Kulaklıktaki sessize alma düğmesini, doğru cihazın seçili olduğunu ve Windows giriş seviyesini kontrol et."];
    else if (hist.length > 120 && sig < -42) vd = ["warn", "Ses çok kısık", "Ses geliyor ama zayıf. Mikrofona yaklaş ya da Windows Ses ayarları › Giriş seviyesini yükselt."];
    else if (hist.length <= 120) vd = ["info", "Dinleniyor…", "Birkaç saniye normal sesle konuş: “Bir, iki, üç, deneme.”"];
    else vd = ["good", "Mikrofonun çalışıyor", "Ses net geliyor. Konuşurken çubuk yeşil bölgede kalıyorsa ayar iyi."];
    if (verdict.dataset.k !== vd[0] + vd[1]) {
      verdict.dataset.k = vd[0] + vd[1];
      verdict.className = "mic-verdict is-" + vd[0];
      verdict.innerHTML = "<b>" + vd[1] + "</b><span>" + vd[2] + "</span>";
    }
  }
  function set(sel, txt, cls) { var e = $(sel); e.textContent = txt; e.className = cls || ""; }

  startB.addEventListener("click", open);
  $("#start2").addEventListener("click", open);
  stopB.addEventListener("click", function () { release(true); });
  devSel.addEventListener("change", function () { if (stream) open(); });
  $("#ns").addEventListener("change", function () { if (stream) open(); });
  $("#resetPk").addEventListener("click", function () { peakMax = -100; hist = []; clipAt = 0; });

  /* 5 saniye kaydet + dinle */
  recB.addEventListener("click", function () {
    if (!stream || mr) return;
    if (!MT.hasRecorder) { UI.toast("Bu tarayıcı kayıt yapamıyor."); return; }
    var chunks = [], m = MT.mimes("audio")[0];
    try { mr = new MediaRecorder(stream, m ? { mimeType: m.mime } : {}); } catch (e) { mr = new MediaRecorder(stream); }
    mr.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
    mr.onstop = function () {
      var blob = new Blob(chunks, { type: (mr.mimeType || "audio/webm").split(";")[0] });
      mr = null; recB.disabled = false; recB.textContent = "Tekrar kaydet (5 sn)"; prog.hidden = true;
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(blob);
      play.src = url; $("#playWrap").hidden = false;
      play.play().catch(function () {});
      $("#recNote").textContent = "Kaydın çalıyor (" + UI.bytes(blob.size) + "). Kulaklık takılı değilse hoparlörden yankı duyabilirsin.";
      UI.done("Kayıt hazır, dinleyebilirsin");
    };
    mr.start(250);
    recB.disabled = true; prog.hidden = false;
    var t0 = performance.now();
    (function tick() {
      var p = Math.min(1, (performance.now() - t0) / 5000);
      prog.firstElementChild.style.setProperty("--p", (p * 100).toFixed(1) + "%");
      recB.textContent = "Kaydediliyor… " + Math.ceil(5 - p * 5) + " sn";
      if (p < 1 && mr) requestAnimationFrame(tick); else if (mr && mr.state !== "inactive") mr.stop();
    })();
  });
});
