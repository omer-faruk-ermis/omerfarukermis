/* /base64-donusturucu/ arayüzü: metin <-> Base64 (UTF-8), dosya -> data URL, Base64 -> dosya. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var src = $("#bIn"), dst = $("#bOut"), msg = $("#bMsg"), mode = "enc", used = false, lastBytes = null;

  function say(t, kind) { msg.hidden = !t; msg.className = "dv-msg" + (kind ? " dv-msg--" + kind : ""); msg.innerHTML = t || ""; }
  function track(a) { if (!used) { used = true; UI.track("tool_use", { tool: "base64-donusturucu", action: a }); } }
  function labels() {
    $("#bInLbl").textContent = mode === "enc" ? "Metin" : "Base64";
    $("#bOutLbl").textContent = mode === "enc" ? "Base64" : "Çözülen metin";
    src.placeholder = mode === "enc" ? "Çevrilecek metni yaz ya da yapıştır…" : "Base64 metni yapıştır (data: URL de olur)…";
    document.querySelectorAll("[data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === mode)); });
    $("#bOpts").hidden = mode !== "enc";
  }
  function run() {
    var v = src.value; lastBytes = null; $("#bBin").hidden = true;
    if (!v) { dst.value = ""; say(""); $("#bInfo").textContent = ""; return; }
    if (mode === "enc") {
      var out = B64.encode(v, { url: $("#bUrl").checked, wrap: $("#bWrap").checked ? 76 : 0 });
      dst.value = out; say("");
      $("#bInfo").textContent = new TextEncoder().encode(v).length + " bayt → " + out.length + " karakter";
      track("encode"); return;
    }
    try {
      var r = B64.decode(v);
      $("#bInfo").textContent = r.bytes.length + " bayt çözüldü";
      if (r.ok) { dst.value = r.text; say(""); track("decode"); return; }
      lastBytes = r.bytes; dst.value = "";
      var t = B64.sniff(r.bytes);
      say("Bu Base64 bir metin değil, ikili veri içeriyor" + (t.ext !== "bin" ? " (büyük ihtimalle <b>" + t.ext.toUpperCase() + "</b> dosyası)" : "") + ". Dosya olarak indirebilirsin.", "ok");
      $("#bBin").hidden = false;
      var img = $("#bBinImg");
      if (/^image\//.test(t.mime)) { img.src = URL.createObjectURL(new Blob([r.bytes], { type: t.mime })); img.hidden = false; } else img.hidden = true;
      $("#bBinDl").dataset.ext = t.ext; $("#bBinDl").dataset.mime = t.mime;
      track("decode-bin");
    } catch (e) { dst.value = ""; say("<b>Çözülemedi.</b> " + esc(e.message), "err"); $("#bInfo").textContent = ""; }
  }
  document.querySelectorAll("[data-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (mode === b.dataset.mode) return;
      var keep = dst.value; mode = b.dataset.mode; labels();
      if (keep) src.value = keep;
      run();
    });
  });
  src.addEventListener("input", run);
  ["#bUrl", "#bWrap"].forEach(function (s) { $(s).addEventListener("change", run); });
  $("#bSwap").addEventListener("click", function () { var o = dst.value; mode = mode === "enc" ? "dec" : "enc"; labels(); src.value = o; run(); });
  $("#bCopy").addEventListener("click", function () { if (dst.value) UI.copy(dst.value); });
  $("#bClear").addEventListener("click", function () { src.value = ""; run(); src.focus(); });
  $("#bBinDl").addEventListener("click", function () { if (lastBytes) UI.download(new Blob([lastBytes], { type: this.dataset.mime }), "base64-cozulen." + this.dataset.ext); });

  /* dosya -> Base64 */
  var fileState = null;
  function fileOut() {
    if (!fileState) return;
    var kind = $("#fKind").value, d = fileState, val;
    if (kind === "data") val = d.dataUrl;
    else if (kind === "raw") val = d.b64;
    else if (kind === "css") val = "background-image: url(\"" + d.dataUrl + "\");";
    else if (kind === "html") val = "<img src=\"" + d.dataUrl + "\" alt=\"\" width=\"" + (d.w || "") + "\" height=\"" + (d.h || "") + "\">";
    else val = "{\n  \"name\": " + JSON.stringify(d.name) + ",\n  \"type\": " + JSON.stringify(d.type) + ",\n  \"data\": \"" + d.b64 + "\"\n}";
    $("#fOut").value = val;
    $("#fInfo").innerHTML = "<span>Dosya: <b>" + esc(d.name) + "</b></span><span>Tür: <b>" + esc(d.type) + "</b></span><span>Boyut: <b>" + UI.bytes(d.size) + "</b></span><span>Base64: <b>" + UI.bytes(d.b64.length) + "</b> (+%" + Math.round((d.b64.length / Math.max(1, d.size) - 1) * 100) + ")</span>";
  }
  UI.dropzone($("#fDrop"), { onFiles: function (files) {
    var f = files[0];
    if (f.size > 25 * 1024 * 1024) { UI.toast("25 MB'tan büyük dosyalar tarayıcıyı yavaşlatır"); return; }
    var r = new FileReader();
    r.onload = function () {
      var bytes = new Uint8Array(r.result), b64 = B64.fromBytes(bytes), type = f.type || B64.sniff(bytes).mime;
      fileState = { name: f.name, type: type, size: f.size, b64: b64, dataUrl: "data:" + type + ";base64," + b64 };
      var img = $("#fImg");
      if (/^image\//.test(type)) {
        img.onload = function () { fileState.w = img.naturalWidth; fileState.h = img.naturalHeight; fileOut(); };
        img.src = fileState.dataUrl; img.hidden = false;
      } else img.hidden = true;
      $("#fRes").hidden = false; fileOut();
      UI.track("tool_use", { tool: "base64-donusturucu", action: "file" }); UI.done("Dosya Base64'e çevrildi");
    };
    r.readAsArrayBuffer(f);
  } });
  $("#fKind").addEventListener("change", fileOut);
  $("#fCopy").addEventListener("click", function () { if ($("#fOut").value) UI.copy($("#fOut").value); });
  $("#fDl").addEventListener("click", function () { if (fileState) UI.download(new Blob([$("#fOut").value], { type: "text/plain" }), fileState.name.replace(/\.[^.]+$/, "") + "-base64.txt"); });

  document.querySelectorAll("[data-tab]").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll("[data-tab]").forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
      $("#tabText").hidden = b.dataset.tab !== "text"; $("#tabFile").hidden = b.dataset.tab !== "file";
    });
  });
  var q = new URLSearchParams(location.search);
  if (q.get("mod") === "coz") { mode = "dec"; }
  labels(); run();
});
