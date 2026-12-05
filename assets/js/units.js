/* Birim çevirici motoru + arayüz. /birim-cevirici/ ve hazır çiftli sayfalar (cm-inc-cevirme vb.) aynı dosyayı kullanır.
   Saf kısım (CATS, convert, parse, fmt, table) Node'da da çalışır (testler için). */
(function (g, f) {
  var m = f(g);
  if (typeof module === "object" && module.exports) module.exports = m; else g.Units = m;
})(typeof self !== "undefined" ? self : this, function (g) {
  "use strict";

  /* f: taban birime çarpan. Taban: m, kg, m², L, m/s, bayt, saniye. Sıcaklık özel. */
  var CATS = {
    uzunluk: { name: "Uzunluk", units: [
      ["nm", "Nanometre", "nm", 1e-9], ["um", "Mikrometre", "µm", 1e-6], ["mm", "Milimetre", "mm", 1e-3], ["cm", "Santimetre", "cm", 0.01],
      ["dm", "Desimetre", "dm", 0.1], ["m", "Metre", "m", 1], ["km", "Kilometre", "km", 1000], ["in", "İnç", "in", 0.0254],
      ["ft", "Ayak (feet)", "ft", 0.3048], ["yd", "Yarda", "yd", 0.9144], ["mi", "Mil", "mi", 1609.344], ["nmi", "Deniz mili", "nmi", 1852]
    ] },
    agirlik: { name: "Ağırlık", units: [
      ["mg", "Miligram", "mg", 1e-6], ["g", "Gram", "g", 1e-3], ["kg", "Kilogram", "kg", 1], ["t", "Ton", "t", 1000],
      ["oz", "Ons", "oz", 0.028349523125], ["lb", "Pound (libre)", "lb", 0.45359237], ["st", "Stone", "st", 6.35029318],
      ["ct", "Karat", "ct", 0.0002], ["okka", "Okka", "okka", 1.2829]
    ] },
    sicaklik: { name: "Sıcaklık", units: [
      ["c", "Celsius (santigrat)", "°C"], ["f", "Fahrenheit", "°F"], ["k", "Kelvin", "K"]
    ] },
    alan: { name: "Alan", units: [
      ["mm2", "Milimetrekare", "mm²", 1e-6], ["cm2", "Santimetrekare", "cm²", 1e-4], ["m2", "Metrekare", "m²", 1], ["ar", "Ar", "ar", 100],
      ["evlek", "Evlek", "evlek", 250], ["donum", "Dönüm", "dönüm", 1000], ["eskidonum", "Eski dönüm (919,3 m²)", "eski dönüm", 919.3],
      ["ha", "Hektar", "ha", 10000], ["km2", "Kilometrekare", "km²", 1e6], ["in2", "İnç kare", "in²", 0.00064516],
      ["ft2", "Ayak kare", "ft²", 0.09290304], ["yd2", "Yarda kare", "yd²", 0.83612736], ["acre", "Akre (acre)", "acre", 4046.8564224],
      ["mi2", "Mil kare", "mi²", 2589988.110336]
    ] },
    hacim: { name: "Hacim", units: [
      ["ml", "Mililitre", "mL", 0.001], ["cl", "Santilitre", "cL", 0.01], ["l", "Litre", "L", 1], ["m3", "Metreküp", "m³", 1000],
      ["cm3", "Santimetreküp", "cm³", 0.001], ["cay", "Çay kaşığı (5 mL)", "çk", 0.005], ["yemek", "Yemek kaşığı (15 mL)", "yk", 0.015],
      ["subardak", "Su bardağı (200 mL)", "sb", 0.2], ["floz", "Sıvı ons (ABD)", "fl oz", 0.0295735295625],
      ["cup", "Cup (ABD, 240 mL)", "cup", 0.24], ["pt", "Pint (ABD)", "pt", 0.473176473], ["gal", "Galon (ABD)", "gal", 3.785411784],
      ["galuk", "Galon (İngiliz)", "gal UK", 4.54609], ["bbl", "Varil (petrol)", "bbl", 158.987294928]
    ] },
    hiz: { name: "Hız", units: [
      ["ms", "Metre/saniye", "m/s", 1], ["kmh", "Kilometre/saat", "km/sa", 1 / 3.6], ["mph", "Mil/saat", "mph", 0.44704],
      ["kn", "Knot (deniz mili/saat)", "kn", 1852 / 3600], ["fts", "Ayak/saniye", "ft/s", 0.3048]
    ] },
    veri: { name: "Veri boyutu", units: [
      ["bit", "Bit", "bit", 0, 0, 1], ["b", "Bayt", "B", 0], ["kb", "Kilobayt", "KB", 1], ["mb", "Megabayt", "MB", 2], ["gb", "Gigabayt", "GB", 3],
      ["tb", "Terabayt", "TB", 4], ["pb", "Petabayt", "PB", 5], ["kbit", "Kilobit", "Kbit", 1, 0, 1], ["mbit", "Megabit", "Mbit", 2, 0, 1],
      ["gbit", "Gigabit", "Gbit", 3, 0, 1]
    ] },
    zaman: { name: "Zaman", units: [
      ["ms", "Milisaniye", "ms", 0.001], ["s", "Saniye", "sn", 1], ["dk", "Dakika", "dk", 60], ["sa", "Saat", "sa", 3600],
      ["gun", "Gün", "gün", 86400], ["hafta", "Hafta", "hafta", 604800], ["ay", "Ay (ortalama)", "ay", 2629746], ["yil", "Yıl (365,2425 gün)", "yıl", 31556952]
    ] }
  };
  Object.keys(CATS).forEach(function (k) {
    CATS[k].id = k;
    CATS[k].units = CATS[k].units.map(function (u) { return { id: u[0], name: u[1], sym: u[2], f: u[3], bits: !!u[5] }; });
  });

  function unit(cat, id) {
    var c = CATS[cat]; if (!c) throw new Error("Bilinmeyen kategori: " + cat);
    for (var i = 0; i < c.units.length; i++) if (c.units[i].id === id) return c.units[i];
    throw new Error("Bilinmeyen birim: " + cat + "/" + id);
  }
  /* veri: base 1024 (Windows) veya 1000 (SI / üretici). bit birimleri her zaman 1000 tabanlı (ağ hızı geleneği). */
  function factor(cat, u, opts) {
    if (cat !== "veri") return u.f;
    var base = u.bits ? 1000 : ((opts && opts.base) || 1024);
    return Math.pow(base, u.f) / (u.bits ? 8 : 1);
  }
  function toC(v, id) { return id === "c" ? v : id === "f" ? (v - 32) * 5 / 9 : v - 273.15; }
  function fromC(v, id) { return id === "c" ? v : id === "f" ? v * 9 / 5 + 32 : v + 273.15; }

  function convert(cat, value, from, to, opts) {
    if (!isFinite(value)) return NaN;
    if (cat === "sicaklik") return clean(fromC(toC(value, from), to));
    var a = unit(cat, from), b = unit(cat, to);
    return clean(value * factor(cat, a, opts) / factor(cat, b, opts));
  }
  /* kayan nokta gürültüsünü at: 0.30000000000000004 -> 0.3 */
  function clean(n) { return n === 0 || !isFinite(n) ? n : parseFloat(n.toPrecision(13)); }

  /* "1.234,5" · "1234.5" · "2,54" · "1.500" (binlik) · "-40" · "1e6" */
  function parse(v) {
    if (typeof v === "number") return v;
    var s = String(v == null ? "" : v).replace(/[\s ]/g, "").replace(/−/g, "-");
    if (!s) return NaN;
    if (s.indexOf(",") > -1) s = s.replace(/\./g, "").replace(",", ".");
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return NaN;
    return parseFloat(s);
  }
  var SUP = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  var nfCache = {};
  function nf(sig) { return nfCache[sig] || (nfCache[sig] = new Intl.NumberFormat("tr-TR", { maximumSignificantDigits: sig })); }
  /* Türkçe biçim: 1.609,344 · çok küçük/büyükte 1,5 × 10⁻⁷ */
  function fmt(n, sig) {
    if (n === null || n === undefined || !isFinite(n)) return "—";
    if (n === 0) return "0";
    sig = sig || 10;
    var a = Math.abs(n);
    if (a >= 1e15 || a < 1e-6) {
      var e = n.toExponential(Math.min(sig, 8) - 1).split("e");
      var mant = parseFloat(e[0]).toString().replace(".", ",");
      return mant + " × 10" + String(parseInt(e[1], 10)).replace(/./g, function (c) { return SUP[c] || c; });
    }
    var r = nf(sig).format(n);
    return r === "-0" ? "0" : r;
  }
  /* Bir değeri kategorideki tüm birimlere çevir: [{unit, value}] */
  function all(cat, value, from, opts) {
    return CATS[cat].units.map(function (u) { return { unit: u, value: convert(cat, value, from, u.id, opts) }; });
  }
  function formula(cat, from, to, opts) {
    if (cat === "sicaklik") {
      var F = { "c>f": "°F = °C × 9/5 + 32", "f>c": "°C = (°F − 32) × 5/9", "c>k": "K = °C + 273,15", "k>c": "°C = K − 273,15", "f>k": "K = (°F − 32) × 5/9 + 273,15", "k>f": "°F = (K − 273,15) × 9/5 + 32" };
      return F[from + ">" + to] || "Aynı birim";
    }
    var a = unit(cat, from), b = unit(cat, to), r = convert(cat, 1, from, to, opts);
    return "1 " + a.sym + " = " + fmt(r) + " " + b.sym;
  }

  /* ------------------------------------------------------------------ */
  /* Arayüz: Units.mount(el, {cat, from, to, value, tabs:true, base}) */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var DEF = { uzunluk: ["cm", "in"], agirlik: ["kg", "lb"], sicaklik: ["c", "f"], alan: ["m2", "donum"], hacim: ["l", "subardak"], hiz: ["kmh", "mph"], veri: ["gb", "mb"], zaman: ["sa", "dk"] };

  function mount(el, o) {
    o = o || {};
    var doc = g.document, st = { cat: o.cat || "uzunluk", from: o.from, to: o.to, base: o.base || 1024, last: "a" };
    if (!st.from) { st.from = DEF[st.cat][0]; st.to = DEF[st.cat][1]; }
    var uid = "u" + Math.random().toString(36).slice(2, 7);
    el.classList.add("uc");
    el.innerHTML =
      (o.tabs === false ? "" : '<div class="uc-tabs" role="tablist" aria-label="Birim türü">' + Object.keys(CATS).map(function (k) {
        return '<button type="button" role="tab" data-cat="' + k + '" aria-selected="false">' + CATS[k].name + "</button>";
      }).join("") + "</div>") +
      '<div class="uc-pair">' +
        '<div class="uc-side"><label class="sr-only" for="' + uid + 'a">Değer</label><input class="input input--lg uc-in" id="' + uid + 'a" inputmode="decimal" autocomplete="off" spellcheck="false">' +
          '<label class="sr-only" for="' + uid + 'fa">Kaynak birim</label><select class="select uc-sel" id="' + uid + 'fa"></select></div>' +
        '<button type="button" class="uc-swap" aria-label="Birimleri yer değiştir" title="Yer değiştir"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 4v16M7 4 3 8M7 4l4 4M17 20V4m0 16-4-4m4 4 4-4"/></svg></button>' +
        '<div class="uc-side"><label class="sr-only" for="' + uid + 'b">Sonuç</label><input class="input input--lg uc-in" id="' + uid + 'b" inputmode="decimal" autocomplete="off" spellcheck="false">' +
          '<label class="sr-only" for="' + uid + 'fb">Hedef birim</label><select class="select uc-sel" id="' + uid + 'fb"></select></div>' +
      "</div>" +
      '<div class="uc-meta"><p class="uc-formula" aria-live="polite"></p><div class="seg uc-base" role="group" aria-label="Veri tabanı" hidden><button type="button" data-base="1024">1024 (Windows)</button><button type="button" data-base="1000">1000 (SI, üretici)</button></div>' +
      '<button type="button" class="btn btn--ghost btn--sm uc-copy">Sonucu kopyala</button></div>' +
      '<div class="uc-all"><h2 class="uc-all-title">Tüm birimlerde</h2><div class="uc-grid" role="list"></div></div>';

    var inA = el.querySelector("#" + uid + "a"), inB = el.querySelector("#" + uid + "b");
    var selA = el.querySelector("#" + uid + "fa"), selB = el.querySelector("#" + uid + "fb");
    var formulaEl = el.querySelector(".uc-formula"), gridEl = el.querySelector(".uc-grid"), baseEl = el.querySelector(".uc-base");
    var used = false;

    function opts() { return { base: st.base }; }
    function fillSelects() {
      var html = CATS[st.cat].units.map(function (u) { return '<option value="' + u.id + '">' + esc(u.name) + " (" + esc(u.sym) + ")</option>"; }).join("");
      selA.innerHTML = html; selB.innerHTML = html; selA.value = st.from; selB.value = st.to;
      el.querySelectorAll("[data-cat]").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.cat === st.cat)); });
      baseEl.hidden = st.cat !== "veri";
      baseEl.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.base === st.base)); });
    }
    function run(src) {
      src = src || st.last; st.last = src;
      var inp = src === "a" ? inA : inB, out = src === "a" ? inB : inA;
      var v = parse(inp.value);
      var f = src === "a" ? st.from : st.to, t = src === "a" ? st.to : st.from;
      inp.removeAttribute("aria-invalid");
      if (inp.value.trim() === "") { out.value = ""; renderAll(NaN); }
      else if (!isFinite(v)) { inp.setAttribute("aria-invalid", "true"); out.value = ""; renderAll(NaN); }
      else { out.value = fmt(convert(st.cat, v, f, t, opts())); renderAll(src === "a" ? v : parse(inA.value)); }
      formulaEl.textContent = formula(st.cat, st.from, st.to, opts());
      if (o.onChange) o.onChange(st);
      if (!used && g.UI && g.UI.track) { used = true; setTimeout(function () { g.UI.track("tool_use", { tool: o.slug || "birim-cevirici", cat: st.cat }); }, 1200); }
    }
    function renderAll(v) {
      if (!isFinite(v)) { gridEl.innerHTML = '<p class="muted uc-empty">Bir değer yaz, burada tüm birim karşılıkları listelenir.</p>'; return; }
      gridEl.innerHTML = all(st.cat, v, st.from, opts()).map(function (r) {
        return '<button type="button" role="listitem" class="uc-cell' + (r.unit.id === st.to ? " is-on" : "") + '" data-to="' + r.unit.id + '" title="Hedef birim yap"><b>' + fmt(r.value) + "</b><span>" + esc(r.unit.name) + "</span></button>";
      }).join("");
    }
    function setCat(c, keepUnits) {
      st.cat = c;
      if (!keepUnits) { st.from = DEF[c][0]; st.to = DEF[c][1]; }
      fillSelects();
      if (!inA.value.trim()) inA.value = "1";
      run("a");
    }

    el.addEventListener("click", function (e) {
      var t = e.target.closest("[data-cat]"); if (t) { setCat(t.dataset.cat); return; }
      t = e.target.closest("[data-to]"); if (t) { st.to = t.dataset.to; selB.value = st.to; run("a"); return; }
      t = e.target.closest("[data-base]"); if (t) { st.base = +t.dataset.base; fillSelects(); run(); return; }
      if (e.target.closest(".uc-swap")) {
        var x = st.from; st.from = st.to; st.to = x; selA.value = st.from; selB.value = st.to;
        var av = inA.value; inA.value = inB.value; inB.value = av; run("a"); return;
      }
      if (e.target.closest(".uc-copy")) {
        if (!inA.value || !inB.value) return;
        var a = unit(st.cat, st.from), b = unit(st.cat, st.to);
        if (g.UI) g.UI.copy(inA.value + " " + a.sym + " = " + inB.value + " " + b.sym);
      }
    });
    inA.addEventListener("input", function () { run("a"); });
    inB.addEventListener("input", function () { run("b"); });
    selA.addEventListener("change", function () { st.from = selA.value; run(st.last); });
    selB.addEventListener("change", function () { st.to = selB.value; run(st.last); });
    el.querySelectorAll("[role=tab]").forEach(function (b, i, list) {
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
        var n = list[(i + d + list.length) % list.length]; n.focus(); n.click();
      });
    });

    inA.value = o.value != null ? String(o.value).replace(".", ",") : "1";
    fillSelects();
    run("a");
    return {
      state: st, run: run, setCat: setCat,
      set: function (cat, from, to, val) { st.cat = cat; st.from = from; st.to = to; fillSelects(); if (val != null) inA.value = String(val).replace(".", ","); run("a"); }
    };
  }

  /* Tablo HTML'i (sayfa üreticisi ve arayüz kullanır): değerler listesi için from→to */
  function table(cat, values, from, to, opts) {
    var a = unit(cat, from), b = unit(cat, to);
    return '<table><thead><tr><th scope="col">' + esc(a.name) + " (" + esc(a.sym) + ')</th><th scope="col">' + esc(b.name) + " (" + esc(b.sym) + ")</th></tr></thead><tbody>" +
      values.map(function (v) { return "<tr><td>" + fmt(v) + " " + esc(a.sym) + "</td><td>" + fmt(convert(cat, v, from, to, opts)) + " " + esc(b.sym) + "</td></tr>"; }).join("") + "</tbody></table>";
  }

  return { CATS: CATS, unit: unit, convert: convert, parse: parse, fmt: fmt, all: all, formula: formula, table: table, mount: mount };
});
