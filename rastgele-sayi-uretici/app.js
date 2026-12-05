/* Rastgele sayı üretici — sayfa davranışı */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.getElementById(s); };
  var R = window.Rastgele, KEY = "rsu-v1";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var st = { mode: "num", hist: [] }, lastText = "", special = null;
  try { var sv = JSON.parse(localStorage.getItem(KEY) || "null"); if (sv) st = Object.assign(st, sv); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function fmt(n, d) { return new Intl.NumberFormat("tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: Math.abs(n) >= 10000 }).format(n); }
  function num(v) { return parseFloat(String(v).replace(",", ".")); }

  var q = new URLSearchParams(location.search);
  if (q.get("min") !== null && !isNaN(num(q.get("min")))) $("min").value = num(q.get("min"));
  if (q.get("max") !== null && !isNaN(num(q.get("max")))) $("max").value = num(q.get("max"));
  if (q.get("adet")) $("cnt").value = Math.max(1, parseInt(q.get("adet"), 10) || 1);
  if (q.get("mod") === "zar") st.mode = "dice";

  function ui() {
    document.querySelectorAll("[data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === st.mode)); });
    $("numSet").hidden = st.mode !== "num"; $("diceSet").hidden = st.mode !== "dice";
    $("go").textContent = st.mode === "dice" ? "Zar at" : "Sayı üret";
  }

  function generate() {
    var out = $("out");
    if (st.mode === "dice") return rollDice();
    var min = num($("min").value), max = num($("max").value), cnt = Math.max(1, parseInt($("cnt").value, 10) || 1), d = +$("dec").value;
    var uniq = $("uniq").checked, sort = $("sort").checked;
    if (isNaN(min) || isNaN(max)) return err("En küçük ve en büyük sayıyı yaz.");
    if (min > max) { var t = min; min = max; max = t; $("min").value = min; $("max").value = max; }
    cnt = Math.min(cnt, 10000);
    var k = Math.pow(10, d), lo = Math.ceil(min * k - 1e-9), hi = Math.floor(max * k + 1e-9), range = hi - lo + 1;
    if (range < 1) return err("Bu aralıkta bu basamakta sayı yok.");
    if (range > Number.MAX_SAFE_INTEGER) return err("Aralık çok büyük.");
    if (uniq && cnt > range) return err("Aralıkta yalnız " + fmt(range, 0) + " farklı sayı var; tekrarsız " + fmt(cnt, 0) + " sayı üretilemez.");
    var vals;
    if (special === "sans") {
      var five = R.unique(1, 34, 5).sort(function (a, b) { return a - b; });
      vals = five; var bonus = R.int(1, 14);
      show(vals.map(function (v) { return [v, ""]; }).concat([[bonus, "is-bonus"]]), 0, "Şans Topu · 5/34 + 1/14");
      lastText = five.join(", ") + " + " + bonus; pushHist(lastText); return;
    }
    vals = uniq ? R.unique(lo, hi, cnt) : Array.from({ length: cnt }, function () { return R.int(lo, hi); });
    vals = vals.map(function (v) { return v / k; });
    if (sort) vals.sort(function (a, b) { return a - b; });
    var label = special === "loto" ? "Çılgın Sayısal Loto · 6/90" : special === "super" ? "Süper Loto · 6/60" : special === "on" ? "On Numara · 10/80" :
      fmt(min, d) + " – " + fmt(max, d) + " · " + fmt(cnt, 0) + " sayı" + (uniq && cnt > 1 ? " · tekrarsız" : "");
    if (cnt === 1) showBig(vals[0], d, label);
    else show(vals.map(function (v) { return [v, ""]; }), d, label);
    lastText = vals.map(function (v) { return fmt(v, d); }).join(cnt > 50 ? "\n" : ", ");
    pushHist(cnt > 12 ? vals.slice(0, 12).map(function (v) { return fmt(v, d); }).join(", ") + " … (" + cnt + ")" : lastText.replace(/\n/g, ", "));
    UI.track("tool_use", { tool: "rastgele-sayi", n: cnt });
  }
  function err(m) { $("out").innerHTML = '<p class="out-meta" style="color:var(--danger);font-size:var(--fs-sm)">' + m + "</p>"; }
  function actions() {
    return '<div class="out-actions"><button type="button" class="btn btn--sm" data-a="copy">Kopyala</button><button type="button" class="btn btn--sm btn--ghost" data-a="dl">.txt indir</button></div>';
  }
  function showBig(v, d, label) {
    var out = $("out"), final = fmt(v, d);
    out.innerHTML = '<div class="big" id="big"></div><div class="out-meta">' + label + "</div>" + actions();
    var big = $("big");
    if (reduce) { big.textContent = final; return; }
    big.classList.add("is-rolling");
    var lo = num($("min").value), hi = num($("max").value), t0 = performance.now();
    (function f(now) {
      var p = (now - t0) / 550;
      if (p < 1) { big.textContent = fmt(lo + Math.random() * (hi - lo), d); requestAnimationFrame(f); }
      else { big.textContent = final; big.classList.remove("is-rolling"); }
    })(t0);
  }
  function show(items, d, label) {
    var out = $("out"), many = items.length > 30;
    out.innerHTML = '<div class="balls' + (many ? " is-small" : "") + '">' + items.map(function (it, i) {
      return '<span class="ball ' + it[1] + '" style="animation-delay:' + (reduce || many ? 0 : i * 70) + 'ms">' + fmt(it[0], d) + "</span>";
    }).join("") + '</div><div class="out-meta">' + label + "</div>" + actions();
  }

  /* ---------- zar ---------- */
  function rollDice() {
    var n = +$("dn").value, faces = +$("dt").value, vals = [];
    for (var i = 0; i < n; i++) vals.push(R.int(1, faces));
    var sum = vals.reduce(function (a, b) { return a + b; }, 0);
    var html = '<div class="dice">' + vals.map(function (v) {
      return faces === 6 ? '<div class="die rolling" data-v="' + v + '" role="img" aria-label="' + v + '">' + "<i></i>".repeat(9) + "</div>" : '<div class="die poly rolling" role="img" aria-label="' + v + '">' + v + "</div>";
    }).join("") + '</div><div class="out-meta">' + n + " × d" + faces + (n > 1 ? " · toplam <b style=\"color:var(--text);font-size:1.6em\">" + sum + "</b>" : "") + "</div>" + actions();
    $("out").innerHTML = html;
    if (!reduce) {
      var dice = $("out").querySelectorAll(".die"), t0 = performance.now();
      (function f(now) {
        if (now - t0 < 420) {
          dice.forEach(function (d) { var r = 1 + Math.floor(Math.random() * faces); if (faces === 6) d.dataset.v = r; else d.textContent = r; });
          requestAnimationFrame(f);
        } else dice.forEach(function (d, i) { if (faces === 6) d.dataset.v = vals[i]; else d.textContent = vals[i]; });
      })(t0);
    }
    lastText = vals.join(", ") + (n > 1 ? " (toplam " + sum + ")" : "");
    pushHist("🎲 " + lastText);
    UI.track("tool_use", { tool: "rastgele-sayi", mode: "zar" });
  }

  /* ---------- geçmiş ---------- */
  function pushHist(t) { st.hist.unshift({ t: t, at: Date.now() }); st.hist = st.hist.slice(0, 30); save(); renderHist(); }
  function renderHist() {
    var ol = $("hist");
    if (!st.hist.length) { ol.innerHTML = '<li style="background:none;padding:0;font-family:var(--f-body);color:var(--muted)">Henüz sonuç yok.</li>'; return; }
    ol.innerHTML = st.hist.map(function (h) {
      return "<li><span></span><small>" + new Date(h.at).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) + "</small></li>";
    }).join("");
    Array.prototype.forEach.call(ol.querySelectorAll("li span"), function (s, i) { s.textContent = st.hist[i].t; });
  }

  /* ---------- olaylar ---------- */
  var PRE = { loto: [1, 90, 6], super: [1, 60, 6], sans: [1, 34, 5], on: [1, 80, 10] };
  $("presets").addEventListener("click", function (e) {
    var b = e.target.closest("[data-p]"); if (!b) return;
    var p = b.dataset.p, v = PRE[p] || p.split(",").map(Number);
    $("min").value = v[0]; $("max").value = v[1]; $("cnt").value = v[2]; $("dec").value = "0";
    special = PRE[p] ? p : null;
    if (special) { $("uniq").checked = true; $("sort").checked = true; }
    generate();
  });
  ["min", "max", "cnt", "dec"].forEach(function (id) { $(id).addEventListener("input", function () { special = null; }); });
  document.querySelectorAll("[data-mode]").forEach(function (b) { b.addEventListener("click", function () { st.mode = b.dataset.mode; save(); ui(); }); });
  $("go").addEventListener("click", generate);
  $("out").addEventListener("click", function (e) {
    var b = e.target.closest("[data-a]"); if (!b || !lastText) return;
    if (b.dataset.a === "copy") UI.copy(lastText);
    else UI.download(new Blob([lastText], { type: "text/plain;charset=utf-8" }), "rastgele-sayilar.txt");
  });
  $("histClear").addEventListener("click", function () { st.hist = []; save(); renderHist(); });
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Enter" && e.target.closest("#numSet input")) { e.preventDefault(); generate(); return; }
    if (e.target.closest("input, textarea, select, a, summary, button")) return;
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) generate(); }
  });
  ui(); renderHist();
});
