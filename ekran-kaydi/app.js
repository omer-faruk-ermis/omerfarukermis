/* Ekran kaydı: getDisplayMedia + isteğe bağlı mikrofon (WebAudio ile karıştırılır) + MediaRecorder. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$;
  var st = $("#st"), live = $("#live"), empty = $("#empty"), badge = $("#badge"), tm = $("#tm"), sizeB = $("#sizeBadge"), count = $("#count");
  var startB = $("#start"), pauseB = $("#pause"), stopB = $("#stop"), fmtSel = $("#fmt"), opts = $("#opts"), res = $("#res");
  var getCd = MT.seg($("#cd")), getFps = MT.seg($("#fps"));
  var rec = null, chunks = [], bytes = 0, display = null, mic = null, actx = null, t0 = 0, paused = 0, pauseAt = 0, raf = 0, blob = null, url = null, meta = {};

  /* ---- destek kontrolü ---- */
  if (!MT.secure) { MT.state(st, MT.errorInfo({}, "Ekran")); startB.disabled = true; return; }
  if (!MT.hasDisplay) {
    MT.state(st, MT.isMobile
      ? { type: "warn", title: "Telefonda tarayıcıdan ekran kaydı alınamıyor", html: "Android ve iPhone tarayıcıları ekran paylaşımına izin vermiyor. Telefonun kendi kaydedicisini kullan: <b>iPhone</b>'da Denetim Merkezi › Ekran Kaydı (yoksa Ayarlar › Denetim Merkezi'nden ekle). <b>Android</b>'de bildirim panelini aşağı çek › Ekran kaydedici. Bilgisayardan açarsan bu araç çalışır." }
      : { type: "error", title: "Bu tarayıcı ekran kaydını desteklemiyor", html: "Chrome, Edge, Opera, Firefox ya da Safari'nin güncel sürümünü kullan. Uygulama içi tarayıcılar (Instagram, WhatsApp) ekran paylaşımı açamaz." });
    startB.disabled = true; opts.hidden = true; return;
  }
  if (!MT.hasRecorder) { MT.state(st, { type: "error", title: "Kayıt bileşeni yok", html: "Bu tarayıcı MediaRecorder desteklemiyor. Chrome, Edge veya Firefox'un güncel sürümüyle dene." }); startB.disabled = true; return; }

  var mimes = MT.mimes("video");
  fmtSel.innerHTML = mimes.map(function (m, i) { return '<option value="' + i + '">' + m.label + "</option>"; }).join("");
  /* WebM, MediaRecorder'da en sağlam seçenek; varsa onu öne al, MP4'ü seçmeli bırak */
  var wi = mimes.findIndex(function (m) { return /webm/.test(m.mime); });
  if (wi > -1) fmtSel.value = String(wi);
  if (!mimes.length) fmtSel.innerHTML = "<option>Tarayıcı varsayılanı</option>";
  if (MT.isFirefox || MT.isSafari) $("#sysHint").textContent = MT.browser + " sekme / sistem sesini paylaşmaz; yalnız mikrofon kaydedilir.";

  function setRunning(on) {
    startB.hidden = on; pauseB.hidden = !on; stopB.hidden = !on; opts.hidden = on;
    badge.hidden = !on; sizeB.hidden = !on;
  }
  function elapsed() { return (pauseAt || performance.now()) - t0 - paused; }
  function tick() {
    tm.textContent = MT.clock(elapsed());
    sizeB.textContent = UI.bytes(bytes);
    raf = requestAnimationFrame(tick);
  }
  function cleanup() {
    MT.stop(display); MT.stop(mic); display = mic = null;
    if (actx) { actx.close().catch(function () {}); actx = null; }
    cancelAnimationFrame(raf);
    live.srcObject = null; live.hidden = true; empty.hidden = false;
    window.removeEventListener("beforeunload", warn);
  }
  function warn(e) { e.preventDefault(); e.returnValue = ""; }

  function countdown(n) {
    return new Promise(function (done) {
      if (!n) return done();
      count.hidden = false;
      (function step(k) {
        if (!display) { count.hidden = true; return; }
        if (!k) { count.hidden = true; return done(); }
        count.innerHTML = "<span>" + k + "</span>";
        setTimeout(function () { step(k - 1); }, 1000);
      })(n);
    });
  }

  startB.addEventListener("click", function () {
    MT.state(st, null);
    var wantSys = $("#sys").checked, wantMic = $("#mic").checked, fps = +getFps() || 30;
    var dOpts = { video: { frameRate: { ideal: fps, max: fps } }, audio: wantSys ? { echoCancellation: false, noiseSuppression: false, autoGainControl: false } : false };
    if (wantSys) { dOpts.systemAudio = "include"; }
    dOpts.selfBrowserSurface = "exclude"; dOpts.surfaceSwitching = "include";
    startB.disabled = true;
    navigator.mediaDevices.getDisplayMedia(dOpts).then(function (s) {
      display = s;
      if (!wantMic) return null;
      return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).catch(function (e) {
        var i = MT.errorInfo(e, "Mikrofon");
        UI.toast(i.title + " — kayıt mikrofonsuz devam ediyor.", 4500);
        return null;
      });
    }).then(function (m) {
      if (!display) return;
      mic = m;
      var vt = display.getVideoTracks()[0];
      var sysT = display.getAudioTracks(), micT = mic ? mic.getAudioTracks() : [];
      if (wantSys && !sysT.length && !(MT.isFirefox || MT.isSafari)) UI.toast("Sistem sesi gelmedi. Paylaşım penceresinde “Sesi de paylaş” kutusunu işaretlemeyi unutma.", 5000);
      var tracks = [vt], audio = sysT.concat(micT);
      if (audio.length > 1 && MT.hasAudio) {
        actx = new (window.AudioContext || window.webkitAudioContext)();
        var dest = actx.createMediaStreamDestination();
        audio.forEach(function (t) {
          var g = actx.createGain(); g.gain.value = micT.indexOf(t) > -1 ? 1 : 0.85;
          actx.createMediaStreamSource(new MediaStream([t])).connect(g).connect(dest);
        });
        tracks.push(dest.stream.getAudioTracks()[0]);
      } else if (audio.length) tracks.push(audio[0]);
      var set = vt.getSettings ? vt.getSettings() : {};
      meta = { w: set.width, h: set.height, audio: audio.length ? (sysT.length && micT.length ? "Sistem + mikrofon" : sysT.length ? "Sistem sesi" : "Mikrofon") : "Sessiz", surface: set.displaySurface };
      live.srcObject = display; live.hidden = false; empty.hidden = true; live.play().catch(function () {});
      vt.addEventListener("ended", function () { if (rec && rec.state !== "inactive") rec.stop(); else cleanup(); });

      var m = mimes[+fmtSel.value];
      var ro = { videoBitsPerSecond: (meta.w || 1920) * (meta.h || 1080) > 2.1e6 ? 8e6 : 5e6 };
      if (m) ro.mimeType = m.mime;
      var stream = new MediaStream(tracks);
      try { rec = new MediaRecorder(stream, ro); } catch (e) { delete ro.mimeType; rec = new MediaRecorder(stream, ro); }
      chunks = []; bytes = 0;
      rec.ondataavailable = function (e) { if (e.data && e.data.size) { chunks.push(e.data); bytes += e.data.size; } };
      rec.onstop = finish;
      rec.onerror = function (e) { MT.state(st, { type: "error", title: "Kayıt durdu", html: MT.esc((e.error && e.error.message) || "Tarayıcı kaydı sürdüremedi.") }); };
      return countdown(+getCd() || 0).then(function () {
        if (!display) return;
        rec.start(1000);
        t0 = performance.now(); paused = 0; pauseAt = 0;
        setRunning(true); tick();
        pauseB.textContent = "Duraklat";
        window.addEventListener("beforeunload", warn);
        UI.track("tool_use", { tool: "ekran-kaydi", step: "start" });
      });
    }).catch(function (e) {
      cleanup();
      if (/NotAllowed/.test(e && e.name) && !/system/i.test(e.message || "")) MT.state(st, { type: "info", title: "Ekran paylaşımı iptal edildi", html: "Kayda başlamak için tekrar bas ve paylaşım penceresinden bir sekme, pencere ya da tüm ekranı seç." });
      else MT.state(st, MT.errorInfo(e, "Ekran"));
    }).then(function () { startB.disabled = false; });
  });

  pauseB.addEventListener("click", function () {
    if (!rec) return;
    if (rec.state === "recording") { rec.pause(); pauseAt = performance.now(); pauseB.textContent = "Devam et"; badge.querySelector(".mt-dot").classList.add("is-paused"); }
    else if (rec.state === "paused") { rec.resume(); paused += performance.now() - pauseAt; pauseAt = 0; pauseB.textContent = "Duraklat"; badge.querySelector(".mt-dot").classList.remove("is-paused"); }
  });
  stopB.addEventListener("click", function () { if (rec && rec.state !== "inactive") rec.stop(); });

  function finish() {
    var dur = elapsed();
    setRunning(false); cleanup();
    var type = (rec && rec.mimeType) || (chunks[0] && chunks[0].type) || "video/webm";
    blob = new Blob(chunks, { type: type.split(";")[0] });
    rec = null;
    if (!blob.size) { MT.state(st, { type: "error", title: "Kayıt boş çıktı", html: "Tarayıcı görüntü yakalayamadı. Başka bir pencere ya da tüm ekranı seçerek tekrar dene." }); return; }
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(blob);
    var v = $("#out");
    v.src = url;
    v.onloadedmetadata = function () { if (v.duration === Infinity) { v.currentTime = 1e7; v.ontimeupdate = function () { v.ontimeupdate = null; v.currentTime = 0; }; } };
    $("#rDur").textContent = MT.clock(dur);
    $("#rSize").textContent = UI.bytes(blob.size);
    $("#rFmt").textContent = MT.ext(type).toUpperCase();
    $("#rRes").textContent = meta.w ? meta.w + "×" + meta.h : "—";
    $("#rAud").textContent = meta.audio || "—";
    res.hidden = false;
    res.scrollIntoView({ behavior: "smooth", block: "nearest" });
    UI.track("tool_use", { tool: "ekran-kaydi", step: "done", sec: Math.round(dur / 1000) });
  }
  $("#dl").addEventListener("click", function () { if (blob) UI.download(blob, "ekran-kaydi_" + MT.stamp() + "." + MT.ext(blob.type)); });
  $("#again").addEventListener("click", function () { res.hidden = true; $("#out").removeAttribute("src"); startB.focus(); });
});
