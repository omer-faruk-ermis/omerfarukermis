/* Büyük küçük harf çevirme — sayfa davranışı */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.getElementById(s); };
  var H = window.TRHarf, inp = $("inp"), out = $("out");
  var state = { mode: "upper", lang: "tr" };
  try { var saved = JSON.parse(localStorage.getItem("bk-state") || "{}"); if (H.modes.indexOf(saved.mode) > -1) state.mode = saved.mode; if (saved.lang === "en") state.lang = "en"; inp.value = saved.text || ""; } catch (e) {}
  var q = new URLSearchParams(location.search);
  if (H.modes.indexOf(q.get("mod")) > -1) state.mode = q.get("mod");

  function run() {
    out.value = H.convert(inp.value, state.mode, state.lang);
    var HINT = { sentence: "Özel isimler (İzmir, Ahmet) de küçük harfe döner; sonucu bir kez kontrol et.", title: "ve, ile, de, da, ki gibi bağlaçlar cümle başında değilse küçük kalır.", slug: "Türkçe harfler sadeleşir, boşluklar tireye döner; bağlantı adresi için.", invert: "Caps Lock açıkken yazılmış metni düzeltir." };
    $("modeHint").textContent = HINT[state.mode] || "";
    $("count").textContent = new Intl.NumberFormat("tr-TR").format(Array.from(out.value).length) + " karakter";
    document.querySelectorAll("[data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === state.mode)); });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)); });
    try { localStorage.setItem("bk-state", JSON.stringify({ mode: state.mode, lang: state.lang, text: inp.value.length < 200000 ? inp.value : "" })); } catch (e) {}
  }
  var tracked = false;
  function use() { if (!tracked) { tracked = true; UI.track("tool_use", { tool: "buyuk-kucuk-harf", mode: state.mode }); } }
  inp.addEventListener("input", run);
  $("modes").addEventListener("click", function (e) { var b = e.target.closest("[data-mode]"); if (!b) return; state.mode = b.dataset.mode; run(); use(); });
  document.querySelectorAll("[data-lang]").forEach(function (b) { b.addEventListener("click", function () { state.lang = b.dataset.lang; run(); }); });
  $("copy").addEventListener("click", function () { if (out.value) { UI.copy(out.value); use(); } else UI.toast("Önce metin yaz"); });
  $("clear").addEventListener("click", function () { inp.value = ""; run(); inp.focus(); });
  $("swap").addEventListener("click", function () { inp.value = out.value; run(); inp.focus(); });
  $("dl").addEventListener("click", function () { if (!out.value) return UI.toast("İndirilecek metin yok"); UI.download(new Blob([out.value], { type: "text/plain;charset=utf-8" }), "donusturulmus-metin.txt"); });
  run();
});
