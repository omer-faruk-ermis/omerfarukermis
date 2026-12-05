/* MP4 to MP3: video/ses dosyasından sesi çöz (decodeAudioData) -> kırp -> MP3 (lamejs) ya da WAV. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$, AT = window.AT;
  var drop = $("#drop"), work = $("#work"), st = $("#st"), opts = $("#opts"), prog = $("#prog"), bar = $("#progBar"), msg = $("#progMsg");
  var result = $("#result"), resAudio = $("#resAudio"), ts = $("#ts"), te = $("#te"), est = $("#est"), go = $("#go");
  var file = null, ab = null, out = null, outName = "", busy = false, token = 0;
  var fmt = "mp3", chMode = "stereo";
  var getFmt = MT.seg($("#fmt"), function (v) { fmt = v; $("#brF").hidden = v !== "mp3"; go.textContent = v === "mp3" ? "MP3'e çevir" : "WAV'a çevir"; estimate(); });
  MT.seg($("#chs"), function (v) { chMode = v; estimate(); });
  $("#br").addEventListener("change", estimate);
  [ts, te].forEach(function (i) { i.addEventListener("input", estimate); i.addEventListener("blur", normalize); });

  UI.dropzone(drop, { accept: "video/*,audio/*,.mp4,.mov,.m4a,.m4v,.webm,.mkv,.3gp,.mp3,.wav,.ogg,.aac", onFiles: function (f) { open(f[0]); } });
  $("#other").addEventListener("click", function () { if (busy) return; reset(); drop.click(); });
  $("#again").addEventListener("click", function () { result.hidden = true; opts.hidden = false; });

  function setProg(p, t) { prog.hidden = false; bar.style.setProperty("--p", Math.round(p * 100) + "%"); if (t) msg.textContent = t; }
  function reset() { file = ab = out = null; token++; work.hidden = true; drop.hidden = false; result.hidden = true; prog.hidden = true; MT.state(st, null); if (resAudio.src) URL.revokeObjectURL(resAudio.src); resAudio.removeAttribute("src"); }

  function open(f) {
    if (!f || busy) return;
    reset(); file = f; var my = token;
    drop.hidden = true; work.hidden = false; opts.hidden = true;
    $("#fname").textContent = f.name; $("#fmeta").textContent = UI.bytes(f.size) + (f.type ? " · " + f.type : "");
    var big = f.size > 1.5 * 1024 * 1024 * 1024, mid = f.size > (MT.isMobile ? 300 : 800) * 1024 * 1024;
    if (big) MT.state(st, { type: "warn", title: "Dosya çok büyük (" + UI.bytes(f.size) + ")", html: "Tarayıcının bu kadar büyük dosyayı belleğe alması başarısız olabilir. Deneyebilirsin; sekme kapanırsa videoyu telefonunda ya da bir kurgu programında önce bölmen gerekir." });
    else if (mid) MT.state(st, { type: "warn", title: "Büyük dosya, biraz sürebilir", html: (MT.isMobile ? "Telefonda 300 MB üstü dosyalarda tarayıcı sekmeyi kapatabilir. " : "") + "Çözme sırasında sekmeyi açık tut." });
    setProg(0.08, "Ses çözülüyor… (video ne kadar uzunsa o kadar sürer)");
    msg.parentNode.classList.remove("is-error", "is-done");
    var t0 = performance.now(), fake = setInterval(function () { var p = Math.min(0.9, 0.08 + (performance.now() - t0) / (f.size / 2e5 + 4000)); bar.style.setProperty("--p", Math.round(p * 100) + "%"); }, 200);
    busy = true;
    AT.preloadMp3();
    AT.decode(f).then(function (b) {
      if (my !== token) return;
      if (!b || !b.length || b.duration < 0.05) throw Object.assign(new Error("empty"), { empty: true });
      ab = b; prog.hidden = true;
      if (!st.querySelector(".mt-state--warn")) MT.state(st, null);
      $("#fmeta").textContent = UI.bytes(f.size) + " · " + AT.fmtTime(b.duration, 0) + " · " + (b.numberOfChannels > 1 ? "stereo" : "mono");
      $("#durL").textContent = "Süre " + AT.fmtTime(b.duration);
      ts.value = AT.fmtTime(0); te.value = ""; te.placeholder = AT.fmtTime(b.duration);
      var mono = b.numberOfChannels < 2; $("#monoNote").hidden = !mono; $("#chs").hidden = mono;
      if (mono) { chMode = "mono"; $("#chs").querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.v === "mono")); x.disabled = x.dataset.v === "stereo"; }); }
      else $("#chs").querySelectorAll("button").forEach(function (x) { x.disabled = false; });
      opts.hidden = false; estimate();
      UI.track("tool_use", { tool: "mp4-to-mp3", step: "decoded", sec: Math.round(b.duration) });
    }).catch(function (e) {
      if (my !== token) return;
      prog.hidden = true;
      MT.state(st, e && e.empty
        ? { type: "error", title: "Bu dosyada ses yok", html: "Dosya açıldı ama içinde ses kanalı bulunamadı. Sessiz çekilmiş ya da sesi kaldırılmış bir video olabilir." }
        : { type: "error", title: "Ses çözülemedi", html: AT.decodeError(f), action: { label: "Başka dosya seç", fn: function () { reset(); drop.click(); } } });
    }).then(function () { clearInterval(fake); busy = false; });
  }

  function range() {
    var s = AT.parseTime(ts.value), e = te.value.trim() ? AT.parseTime(te.value) : ab.duration;
    if (!isFinite(s) || s < 0) s = 0;
    if (!isFinite(e) || e > ab.duration) e = ab.duration;
    return { s: Math.min(s, ab.duration), e: e, ok: e - s >= 0.1 };
  }
  function normalize() { if (!ab) return; var r = range(); ts.value = AT.fmtTime(r.s); if (te.value.trim()) te.value = AT.fmtTime(r.e); }
  function estimate() {
    if (!ab) return;
    var r = range(), ch = chMode === "mono" ? 1 : Math.min(2, ab.numberOfChannels);
    if (!r.ok) { est.textContent = "Bitiş, başlangıçtan sonra olmalı"; go.disabled = true; return; }
    go.disabled = false;
    est.textContent = AT.fmtTime(r.e - r.s, 1) + " · tahmini " + UI.bytes(AT.estimate(r.e - r.s, fmt, +$("#br").value, ch));
  }

  go.addEventListener("click", function () {
    if (!ab || busy) return;
    var r = range(); if (!r.ok) return;
    busy = true; go.disabled = true; opts.hidden = true; result.hidden = true;
    var kbps = +$("#br").value, my = token;
    setProg(0, fmt === "mp3" ? "MP3'e kodlanıyor… %0" : "WAV hazırlanıyor…");
    setTimeout(function () {
      var d = AT.slice(ab, r.s, r.e, chMode === "mono");
      var p = fmt === "mp3" ? AT.mp3(d, kbps, function (x) { setProg(x, "MP3'e kodlanıyor… %" + Math.round(x * 100)); }) : Promise.resolve(AT.wav(d));
      p.then(function (blob) {
        if (my !== token) return;
        out = blob; outName = AT.baseName(file.name) + (r.s > 0 || r.e < ab.duration - 0.05 ? "-kesit" : "") + "." + fmt;
        prog.hidden = true; result.hidden = false;
        $("#resName").textContent = outName;
        $("#resMeta").textContent = AT.fmtTime(r.e - r.s, 1) + " · " + UI.bytes(blob.size) + (fmt === "mp3" ? " · " + kbps + " kbps" : " · 16 bit");
        $("#dl").textContent = fmt.toUpperCase() + " indir";
        if (resAudio.src) URL.revokeObjectURL(resAudio.src);
        resAudio.src = URL.createObjectURL(blob);
        UI.track("tool_use", { tool: "mp4-to-mp3", step: "done", fmt: fmt, kbps: kbps });
      }).catch(function (e) {
        prog.hidden = true; opts.hidden = false;
        MT.state(st, { type: "error", title: (fmt.toUpperCase()) + " oluşturulamadı", html: MT.esc((e && e.message) || "Bilinmeyen hata") + (/yüklen/i.test((e && e.message) || "") ? " İnternet bağlantını kontrol et ya da WAV seç." : "") });
      }).then(function () { busy = false; go.disabled = false; });
    }, 30);
  });
  $("#dl").addEventListener("click", function () { if (out) UI.download(out, outName); });
});
