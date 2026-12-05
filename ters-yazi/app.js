/* Ters yazı — tersten, baş aşağı, ayna, kelime/satır sırası. FancyText kullanır. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var F = window.FancyText, inp = document.getElementById("inp"), grid = document.getElementById("grid");
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".ty-card"));
  try { var sv = localStorage.getItem("ty-text"); if (sv) inp.value = sv; } catch (e) {}
  function render() {
    var t = inp.value;
    cards.forEach(function (c) { c.querySelector(".ty-out").textContent = t ? F[c.dataset.mode](t) : ""; });
    document.getElementById("lineCard").hidden = t.indexOf("\n") < 0;
    document.getElementById("count").textContent = new Intl.NumberFormat("tr-TR").format(F.graphemes(t).length);
    try { localStorage.setItem("ty-text", t.length < 20000 ? t : ""); } catch (e) {}
  }
  var once = false;
  grid.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var c = b.closest(".ty-card"), out = c.querySelector(".ty-out").textContent;
    if (!out) { UI.toast("Önce metin yaz"); inp.focus(); return; }
    UI.copy(out);
    cards.forEach(function (x) { x.classList.remove("is-copied"); });
    c.classList.add("is-copied"); b.textContent = "Kopyalandı";
    setTimeout(function () { b.textContent = "Kopyala"; c.classList.remove("is-copied"); }, 1600);
    UI.track("tool_use", { tool: "ters-yazi", mode: c.dataset.mode });
    if (!once) { once = true; setTimeout(function () { UI.done("Kopyalandı"); }, 600); }
  });
  inp.addEventListener("input", render);
  document.getElementById("clear").addEventListener("click", function () { inp.value = ""; render(); inp.focus(); });
  render();
});
