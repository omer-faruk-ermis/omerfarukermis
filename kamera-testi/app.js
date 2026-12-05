/* Kamera testi: cihaz seçimi, çözünürlük/fps tespiti, ayna, ızgara, tam ekran, fotoğraf çekme. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$;
  var st = $("#st"), v = $("#cam"), stage = $("#stage"), idle = $("#idle"), devSel = $("#dev"), resSel = $("#res");
  var badge = $("#badge"), fpsB = $("#fpsBadge"), ctr = $("#ctr"), shots = $("#shots");
  var retried = false, stream = null, track = null, frames = 0, fpsT = 0, fps = 0, raf = 0, lastT = -1, mirror = true, n = 0;
  var RES = { auto: [1920, 1080], max: [3840, 2160], "1080": [1920, 1080], "720": [1280, 720], "480": [640, 480] };

  function disableAll() { $("#start").disabled = true; }
  if (!MT.precheck(st, "Kamera")) { disableAll(); return; }

  function listDevices(cur) { return MT.devices("videoinput").then(function (l) { MT.fillSelect(devSel, l, cur, "Kamera"); $("#kCount").textContent = l.length || "0"; return l; }); }
  listDevices();

  function open() {
    var r = RES[resSel.value] || RES.auto;
    var c = { video: { width: { ideal: r[0] }, height: { ideal: r[1] }, frameRate: { ideal: 60 } }, audio: false };
    if (devSel.value) c.video.deviceId = { exact: devSel.value };
    else if (MT.isMobile) c.video.facingMode = "user";
    MT.state(st, null); $("#start").disabled = true;
    MT.stop(stream);
    return navigator.mediaDevices.getUserMedia(c).then(function (s) {
      stream = s; track = s.getVideoTracks()[0];
      v.srcObject = s; v.play().catch(function () {});
      idle.hidden = true; ctr.hidden = false; badge.hidden = false; fpsB.hidden = false;
      var t0 = Date.now(), my = track;
      track.addEventListener("ended", function () {
        if (my !== track) return;
        /* bazı sürücüler açılışta akışı bir kez düşürür: sessizce bir kez yeniden bağlan */
        if (Date.now() - t0 < 5000 && !retried) { retried = true; open(); return; }
        close(); MT.state(st, { type: "warn", title: "Kamera bağlantısı kesildi", html: "Kamera çıkarıldı ya da başka bir uygulama kamerayı aldı.", action: { label: "Tekrar bağlan", fn: open } }); });
      var set = track.getSettings ? track.getSettings() : {};
      listDevices(set.deviceId);
      v.onloadedmetadata = info;
      frames = 0; fpsT = performance.now(); lastT = -1; measure();
      UI.track("tool_use", { tool: "kamera-testi", step: "start" });
    }).catch(function (e) {
      if (/Overconstrained|NotFound/.test(e.name) && devSel.value) { devSel.value = ""; return open(); }
      MT.state(st, MT.errorInfo(e, "Kamera"));
    }).then(function () { $("#start").disabled = false; });
  }
  function close() {
    cancelAnimationFrame(raf); MT.stop(stream); stream = track = null; v.srcObject = null;
    idle.hidden = false; ctr.hidden = true; badge.hidden = true; fpsB.hidden = true;
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function ratio(w, h) {
    var r = w / h, known = [[16, 9], [4, 3], [16, 10], [1, 1], [21, 9], [3, 2], [9, 16], [3, 4]];
    for (var i = 0; i < known.length; i++) if (Math.abs(r - known[i][0] / known[i][1]) < 0.02) return known[i][0] + ":" + known[i][1];
    var g = gcd(w, h); return w / g + ":" + h / g;
  }
  function label(h) { return h >= 2160 ? "4K" : h >= 1440 ? "1440p" : h >= 1080 ? "Full HD 1080p" : h >= 720 ? "HD 720p" : h >= 480 ? "480p" : h + "p"; }
  function info() {
    if (!track) return;
    var s = track.getSettings ? track.getSettings() : {}, w = v.videoWidth || s.width, h = v.videoHeight || s.height;
    $("#kRes").textContent = w && h ? w + " × " + h : "—";
    $("#kLabel").textContent = h ? label(Math.min(w, h)) : "—";
    $("#kRatio").textContent = w && h ? ratio(w, h) : "—";
    $("#kMp").textContent = w && h ? UI.fmt(w * h / 1e6, 1) + " MP" : "—";
    $("#kFpsSet").textContent = s.frameRate ? UI.fmt(s.frameRate, 0) + " fps" : "—";
    $("#kName").textContent = track.label || "Kamera";
    $("#kFace").textContent = s.facingMode === "environment" ? "Arka kamera" : s.facingMode === "user" ? "Ön kamera" : "—";
    var cap = track.getCapabilities ? track.getCapabilities() : null;
    $("#kMax").textContent = cap && cap.width && cap.width.max ? cap.width.max + " × " + cap.height.max : "—";
    badge.querySelector("span").textContent = (w && h ? w + "×" + h : "") + (s.frameRate ? " · " + Math.round(s.frameRate) + " fps" : "");
  }
  function measure() {
    var tick = function (now) {
      frames++;
      var d = now - fpsT;
      if (d >= 1000) {
        fps = frames * 1000 / d; frames = 0; fpsT = now;
        var el = $("#kFps"); el.textContent = UI.fmt(fps, 1) + " fps";
        el.className = fps >= 24 ? "is-good" : fps >= 15 ? "is-warn" : "is-bad";
        fpsB.textContent = "Ölçülen " + Math.round(fps) + " fps";
        info();
      }
      if (stream) schedule();
    };
    var schedule = v.requestVideoFrameCallback
      ? function () { v.requestVideoFrameCallback(function (now) { tick(now); }); }
      : function () { raf = requestAnimationFrame(function (now) { if (v.currentTime !== lastT) { lastT = v.currentTime; tick(now); } else if (stream) schedule(); }); };
    schedule();
  }

  $("#start").addEventListener("click", open);
  devSel.addEventListener("change", function () { if (stream) open(); });
  resSel.addEventListener("change", function () { if (stream) open(); });
  $("#close").addEventListener("click", close);
  $("#mirror").addEventListener("click", function () { mirror = !mirror; this.setAttribute("aria-pressed", String(mirror)); stage.classList.toggle("is-mirror", mirror); });
  $("#grid").addEventListener("click", function () { var on = this.getAttribute("aria-pressed") !== "true"; this.setAttribute("aria-pressed", String(on)); stage.classList.toggle("has-grid", on); });
  $("#fs").addEventListener("click", function () { if (!MT.fullscreen(stage)) UI.toast("Tarayıcın tam ekranı desteklemiyor."); });
  $("#snap").addEventListener("click", function () {
    if (!v.videoWidth) return;
    var c = document.createElement("canvas"); c.width = v.videoWidth; c.height = v.videoHeight;
    var g = c.getContext("2d");
    if (mirror) { g.translate(c.width, 0); g.scale(-1, 1); }
    g.drawImage(v, 0, 0);
    stage.classList.remove("is-flash"); void stage.offsetWidth; stage.classList.add("is-flash");
    c.toBlob(function (blob) {
      if (!blob) return;
      n++;
      var url = URL.createObjectURL(blob), name = "kamera-foto-" + n + "_" + MT.stamp() + ".jpg";
      var li = document.createElement("li");
      li.innerHTML = '<img src="' + url + '" alt="Çekilen fotoğraf ' + n + '" width="160" height="90"><button type="button" class="btn btn--sm btn--primary">İndir</button>';
      li.querySelector("button").addEventListener("click", function () { UI.download(blob, name); });
      shots.prepend(li); $("#shotsWrap").hidden = false;
    }, "image/jpeg", 0.92);
  });
});
