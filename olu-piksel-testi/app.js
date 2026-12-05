/* Ölü piksel testi: tam ekran renk döngüsü, klavye/dokunma ile geçiş, otomatik mod, isteğe bağlı piksel düzeltici. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$;
  var COLORS = [
    ["Siyah", "#000000", "Parlayan nokta = sıkışmış piksel"], ["Beyaz", "#ffffff", "Siyah nokta = ölü piksel"], ["Kırmızı", "#ff0000", "Koyu nokta = kırmızı alt piksel yanmıyor"],
    ["Yeşil", "#00ff00", "Koyu nokta = yeşil alt piksel yanmıyor"], ["Mavi", "#0000ff", "Koyu nokta = mavi alt piksel yanmıyor"], ["Camgöbeği", "#00ffff", "Renk sapması"],
    ["Macenta", "#ff00ff", "Renk sapması"], ["Sarı", "#ffff00", "Renk sapması"], ["Gri %50", "#808080", "Lekeler, ışık sızması"],
    ["Gri geçiş", "linear-gradient(90deg,#000,#fff)", "Bantlanma, homojenlik"], ["Renk geçişi", "linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)", "Renk bantlanması"]
  ];
  var fs = $("#fsLayer"), hint = $("#fsHint"), nameEl = $("#fsName"), idxEl = $("#fsIdx"), tipEl = $("#fsTip");
  var cur = 0, auto = 0, autoT = 0, hideT = 0, open = false, mode = "color";
  var getAuto = MT.seg($("#auto"));

  /* örnek kutuları */
  $("#swatches").innerHTML = COLORS.map(function (c, i) {
    return '<button type="button" class="px-sw" data-i="' + i + '" style="background:' + c[1] + '" aria-label="' + c[0] + ' ile başlat"><span>' + c[0] + "</span></button>";
  }).join("");
  $("#swatches").addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) start(+b.dataset.i); });
  $("#go").addEventListener("click", function () { start(0); });

  function paint() {
    var c = COLORS[cur];
    fs.style.background = c[1];
    nameEl.textContent = c[0]; idxEl.textContent = (cur + 1) + " / " + COLORS.length; tipEl.textContent = c[2];
    fs.dataset.light = /#(fff|ffff00|00ff00|00ffff|ffffff)/i.test(c[1]) || cur === 1 ? "1" : "";
  }
  function showHint() {
    hint.classList.add("is-on"); fs.classList.remove("no-cursor");
    clearTimeout(hideT); hideT = setTimeout(function () { hint.classList.remove("is-on"); fs.classList.add("no-cursor"); }, 2600);
  }
  function step(d) { cur = (cur + d + COLORS.length) % COLORS.length; paint(); }
  function setAuto() {
    clearInterval(autoT); auto = +getAuto() || 0;
    if (auto && open && mode === "color") autoT = setInterval(function () { step(1); }, auto * 1000);
  }
  function start(i) {
    mode = "color"; cur = i || 0; open = true;
    fs.hidden = false; $("#fixer").hidden = true; document.body.style.overflow = "hidden";
    paint(); showHint(); setAuto();
    MT.fullscreen(fs);
    fs.focus();
    UI.track("tool_use", { tool: "olu-piksel-testi", step: "start" });
  }
  function close() {
    if (!open) return;
    open = false; clearInterval(autoT); cancelAnimationFrame(fixRaf); fs.hidden = true; document.body.style.overflow = "";
    MT.exitFullscreen();
    $("#done").hidden = false;
  }
  document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement && open) close(); });
  document.addEventListener("webkitfullscreenchange", function () { if (!document.webkitFullscreenElement && open) close(); });
  document.addEventListener("keydown", function (e) {
    if (!open) return;
    var k = e.key;
    if (k === "Escape") { close(); return; }
    if (mode !== "color") return;
    if (k === "ArrowRight" || k === "ArrowDown" || k === "PageDown" || k === "Enter") { e.preventDefault(); step(1); showHint(); }
    else if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp") { e.preventDefault(); step(-1); showHint(); }
    else if (k === " ") { e.preventDefault(); var nb = auto ? "0" : "3"; $("#auto [data-v='" + nb + "']").click(); setAuto(); UI.toast(auto ? "Otomatik geçiş: " + auto + " sn" : "Otomatik geçiş kapalı", 1200); }
    else if (/^[hH]$/.test(k)) { hint.classList.toggle("is-hidden"); }
    else if (/^[1-9]$/.test(k)) { cur = Math.min(COLORS.length - 1, +k - 1); paint(); showHint(); }
  });
  fs.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse" && mode === "color") showHint(); });
  fs.addEventListener("click", function (e) {
    if (mode !== "color" || e.target.closest("button")) return;
    var r = fs.getBoundingClientRect();
    step(e.clientX < r.left + r.width / 3 ? -1 : 1); showHint();
  });
  $("#fsClose").addEventListener("click", close);
  $("#auto").addEventListener("click", function () { setTimeout(setAuto, 0); });

  /* ---- piksel düzeltici ---- */
  var fixCv = $("#fixCv"), fixRaf = 0, fixT0 = 0;
  $("#fixOk").addEventListener("change", function () { $("#fixGo").disabled = !this.checked; });
  $("#fixGo").addEventListener("click", function () {
    if (!$("#fixOk").checked) return;
    mode = "fix"; open = true; fs.hidden = false; fs.style.background = "#000"; document.body.style.overflow = "hidden";
    $("#fixer").hidden = false; hint.classList.remove("is-on");
    var s = +$("#fixSize").value; fixCv.width = fixCv.height = s; fixCv.style.width = fixCv.style.height = s + "px";
    fixCv.style.left = "calc(50% - " + s / 2 + "px)"; fixCv.style.top = "calc(50% - " + s / 2 + "px)";
    MT.fullscreen(fs); fixT0 = performance.now();
    var g = fixCv.getContext("2d"), img = g.createImageData(s, s), d = img.data, fr = 0;
    (function loop() {
      if (mode !== "fix" || !open) return;
      if (++fr % 2 === 0) {
        for (var i = 0; i < d.length; i += 4) { var r = Math.random(); d[i] = r < .33 ? 255 : 0; d[i + 1] = r >= .33 && r < .66 ? 255 : 0; d[i + 2] = r >= .66 ? 255 : 0; d[i + 3] = 255; }
        g.putImageData(img, 0, 0);
        $("#fixTime").textContent = MT.clock(performance.now() - fixT0);
      }
      fixRaf = requestAnimationFrame(loop);
    })();
    UI.track("tool_use", { tool: "olu-piksel-testi", step: "fixer" });
  });
  /* düzelticiyi sürükle */
  var drag = null;
  fixCv.addEventListener("pointerdown", function (e) { drag = { x: e.clientX - fixCv.offsetLeft, y: e.clientY - fixCv.offsetTop }; fixCv.setPointerCapture(e.pointerId); });
  fixCv.addEventListener("pointermove", function (e) { if (!drag) return; fixCv.style.left = (e.clientX - drag.x) + "px"; fixCv.style.top = (e.clientY - drag.y) + "px"; });
  fixCv.addEventListener("pointerup", function () { drag = null; });
  $("#fixClose").addEventListener("click", close);

  if (MT.isIOS) $("#iosNote").hidden = false;
});
