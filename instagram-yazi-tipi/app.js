/* Instagram yazı tipi (süslü yazı) — FancyText ile 38 stil, tek dokunuşla kopyalama. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var F = window.FancyText, $ = function (id) { return document.getElementById(id); };
  var inp = $("inp"), list = $("list"), nicks = $("nicks"), warn = $("trWarn");
  var state = { keepTr: false, filter: "all" };
  try { var sv = JSON.parse(localStorage.getItem("fy-state") || "{}"); if (typeof sv.text === "string" && sv.text) inp.value = sv.text; state.keepTr = !!sv.keepTr; } catch (e) {}
  var q = new URLSearchParams(location.search).get("t"); if (q) inp.value = q.slice(0, 600);

  function group(s) { return s.map ? "font" : s.comb ? "deco" : "frame"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var NICK = [
    ["Kanatlı", "꧁༺ {bs} ༻꧂"], ["Yıldız kuyruğu", "★彡 {b} 彡★"], ["Kalp çerçeve", "♡ {s} ♡"], ["Oyuncu", "▄︻デ{sb}══━一"],
    ["Şimşek", "⚡ {bf} ⚡"], ["Parıltı", "✧･ﾟ: {s} :ﾟ･✧"], ["Japon köşeli", "『{sc}』"], ["Ok", "➳ {i}"],
    ["Bio başlığı", "{b}\n📍 Ankara · ☕ kahve · 📚 kitap"], ["Bio iletişim", "{sb}\n✉️ İş birliği için DM\n⬇️ Yeni video"], ["Dalga", "•°¯`•• {s} ••´¯°•"], ["Taç", "♛ {bs} ♛"]
  ];
  var KEY = { b: "bold", bs: "boldscript", s: "script", sb: "sansbold", bf: "boldfraktur", sc: "smallcaps", i: "italic" };
  var copiedTimer = 0;

  function render() {
    var t = inp.value, base = t.trim() ? t : "Metnini yaz";
    var opts = { keepTr: state.keepTr };
    warn.hidden = !F.hasTurkish(t);
    list.innerHTML = F.styles.filter(function (s) { return state.filter === "all" || group(s) === state.filter; }).map(function (s) {
      var out = F.convert(s.id, base, opts);
      return '<li><button type="button" class="fy-item" data-id="' + s.id + '" aria-label="' + esc(s.name) + ' stilini kopyala"><span class="fy-name">' + esc(s.name) + (s.tr ? '<span class="fy-tr ok">TR tam</span>' : "") + '</span><span class="fy-copy">Kopyala</span><span class="fy-out">' + esc(out) + "</span></button></li>";
    }).join("");
    var name = (t.trim().split("\n")[0] || "Çağla").slice(0, 40);
    nicks.innerHTML = NICK.map(function (n, i) {
      var out = n[1].replace(/\{(\w+)\}/g, function (m, k) { return F.convert(KEY[k], name, opts); });
      return '<li><button type="button" class="fy-item" data-nick="' + i + '"><span class="fy-name">' + esc(n[0]) + '</span><span class="fy-copy">Kopyala</span><span class="fy-out" style="white-space:pre-line">' + esc(out) + "</span></button></li>";
    }).join("");
    document.querySelectorAll("#trMode [data-v]").forEach(function (b) { b.setAttribute("aria-pressed", String((b.dataset.v === "keep") === state.keepTr)); });
    try { localStorage.setItem("fy-state", JSON.stringify({ text: t, keepTr: state.keepTr })); } catch (e) {}
  }

  var tracked = false;
  function onCopy(e) {
    var b = e.target.closest(".fy-item"); if (!b) return;
    if (!inp.value.trim()) { UI.toast("Önce metnini yaz"); inp.focus(); return; }
    var txt = b.querySelector(".fy-out").textContent;
    var p = UI.copy(txt);
    document.querySelectorAll(".fy-item.is-copied").forEach(function (x) { x.classList.remove("is-copied"); x.querySelector(".fy-copy").textContent = "Kopyala"; });
    b.classList.add("is-copied"); b.querySelector(".fy-copy").textContent = "Kopyalandı";
    clearTimeout(copiedTimer); copiedTimer = setTimeout(function () { b.classList.remove("is-copied"); b.querySelector(".fy-copy").textContent = "Kopyala"; }, 1800);
    UI.track("tool_use", { tool: "instagram-yazi-tipi", style: b.dataset.id || "nick" + b.dataset.nick });
    if (!tracked) { tracked = true; setTimeout(function () { UI.done("Kopyalandı, yapıştırmaya hazır"); }, 600); }
    return p;
  }
  list.addEventListener("click", onCopy);
  nicks.addEventListener("click", onCopy);
  var tm = 0;
  inp.addEventListener("input", function () { clearTimeout(tm); tm = setTimeout(render, 60); });
  $("trMode").addEventListener("click", function (e) { var b = e.target.closest("[data-v]"); if (!b) return; state.keepTr = b.dataset.v === "keep"; render(); });
  $("filter").addEventListener("click", function (e) {
    var b = e.target.closest("[data-v]"); if (!b) return; state.filter = b.dataset.v;
    this.querySelectorAll("[data-v]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); render();
  });
  $("clear").addEventListener("click", function () { inp.value = ""; render(); inp.focus(); });
  render();
});
