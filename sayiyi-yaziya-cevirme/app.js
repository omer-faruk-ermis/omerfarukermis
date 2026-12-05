/* Sayıyı yazıya çevirme — sayfa davranışı */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.getElementById(s); };
  var Y = window.TRYazi, inp = $("num"), kind = "money";
  var CUR_WORDS = { lira: "lira", tl: "Türk lirası", tlKisa: "TL", usd: "dolar", eur: "avro", gbp: "sterlin" };
  var SCALE = ["", "bin", "milyon", "milyar", "trilyon", "katrilyon"];
  var q = new URLSearchParams(location.search);
  if (q.get("n")) inp.value = q.get("n");
  if (q.get("tur") === "sayi") kind = "number";

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function cap(s) { return s.charAt(0).toLocaleUpperCase("tr-TR") + s.slice(1); }

  function render() {
    document.querySelectorAll("[data-kind]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.kind === kind)); });
    $("moneyOpts").hidden = kind !== "money";
    var raw = inp.value.trim(), outs = $("outs"), err = $("err"), groups = $("groups");
    err.textContent = ""; outs.innerHTML = ""; groups.innerHTML = "";
    if (!raw) return;
    var p = Y.parse(raw);
    if (!p) { err.textContent = "Bu bir sayı gibi görünmüyor. Örnek: 1.250.300,45"; return; }
    if (p.int.length > Y.MAX_DIGITS) { err.textContent = "En fazla " + Y.MAX_DIGITS + " basamaklı sayılar (999 katrilyon) desteklenir."; return; }
    var up = $("upper").checked, cur = $("cur").value, kurus = $("kurus").checked, items;
    try {
      if (kind === "money") {
        var m = Y.toMoney(p);
        var base = { currency: cur, kurus: kurus };
        var spaced = Y.amountToWords(p, base);
        var cek = Y.amountToWords(p, Object.assign({}, base, { joined: true, full: true, hash: true }));
        var joined = Y.amountToWords(p, Object.assign({}, base, { joined: true, prefix: "Yalnız" }));
        var invoice = Y.amountToWords(p, Object.assign({}, base, { prefix: "Yalnız:", upper: true }));
        items = [
          ["Okunuş · ayrı yazım", up ? spaced.toLocaleUpperCase("tr-TR") : spaced, true],
          ["Çek · tamamen bitişik, # ile", up ? cek.toLocaleUpperCase("tr-TR") : cek],
          ["Senet · Yalnız ile bitişik", up ? joined.toLocaleUpperCase("tr-TR") : joined],
          ["Fatura · büyük harf", invoice]
        ];
        renderGroups(m.lira, kurus && m.kurus ? m.kurus : 0, cur);
      } else {
        var w = Y.numberToWords(p);
        items = [
          ["Okunuş · ayrı yazım", up ? w.toLocaleUpperCase("tr-TR") : w, true],
          ["Bitişik yazım", (up ? w.toLocaleUpperCase("tr-TR") : w).replace(/ (?!virgül)(?<!virgül )/g, "")],
          ["Cümle başı", cap(w)]
        ];
        renderGroups(p.int, 0);
      }
    } catch (e) { err.textContent = e.message; return; }
    outs.innerHTML = items.map(function (it, i) {
      return '<div class="out' + (it[2] ? " is-main" : "") + '"><span class="result-label">' + esc(it[0]) + '</span><p id="o' + i + '">' + esc(it[1]) + '</p><button type="button" class="btn btn--sm' + (it[2] ? " btn--primary" : "") + '" data-copy-out="' + i + '">Kopyala</button></div>';
    }).join("");
    try { history.replaceState(null, "", location.pathname + "?n=" + encodeURIComponent(raw) + (kind === "number" ? "&tur=sayi" : "")); } catch (e) {}
  }
  function renderGroups(intStr, kr, cur) {
    intStr = String(intStr);
    var g = [];
    for (var i = intStr.length; i > 0; i -= 3) g.unshift(intStr.slice(Math.max(0, i - 3), i));
    var html = g.map(function (x, idx) {
      var s = SCALE[g.length - 1 - idx];
      if (+x === 0 && g.length > 1) return "";
      return "<span>" + (+x) + (s ? " <small>" + s + "</small>" : "") + "</span>";
    }).join("");
    if (cur) html += "<span><small>" + esc(CUR_WORDS[cur] || "") + "</small></span>";
    if (kr) html += "<span>" + kr + " <small>" + (cur === "usd" || cur === "eur" ? "sent" : cur === "gbp" ? "peni" : "kuruş") + "</small></span>";
    $("groups").innerHTML = html;
  }

  var tracked = false;
  inp.addEventListener("input", function () { render(); if (!tracked) { tracked = true; UI.track("tool_use", { tool: "sayiyi-yaziya" }); } });
  ["cur", "kurus", "upper"].forEach(function (id) { $(id).addEventListener("change", render); });
  document.querySelectorAll("[data-kind]").forEach(function (b) { b.addEventListener("click", function () { kind = b.dataset.kind; render(); }); });
  $("outs").addEventListener("click", function (e) { var b = e.target.closest("[data-copy-out]"); if (b) UI.copy($("o" + b.dataset.copyOut).textContent); });
  $("examples").addEventListener("click", function (e) { var b = e.target.closest("[data-v]"); if (!b) return; inp.value = b.dataset.v; render(); inp.focus(); });
  render();
});
