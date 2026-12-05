/* Hesaplayıcı sayfaları için ortak yardımcılar: Türkçe sayı ayrıştırma/biçimlendirme,
   canlı form bağlama, paylaşılabilir bağlantı (sorgu parametreleriyle ön doldurma),
   kopyala / yazdır / CSV. Saf yardımcılar Node'da da çalışır (testler için). */
(function (g, f) {
  var node = typeof module === "object" && module.exports;
  var m = f(g);
  if (node) module.exports = m; else g.Kit = m;
})(typeof self !== "undefined" ? self : this, function (g) {
  "use strict";

  /* "1.234,56" · "1234,56" · "1234.56" · "33.030" · "%20" · "50 TL" → sayı */
  function parse(v) {
    if (typeof v === "number") return v;
    var s = String(v == null ? "" : v).replace(/[\s %₺]/g, "").replace(/TL$/i, "");
    if (!s) return NaN;
    if (s.indexOf(",") > -1) s = s.replace(/\./g, "").replace(",", ".");
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    if (!/^-?\d*\.?\d+(e[+-]?\d+)?$/i.test(s)) return NaN;
    return parseFloat(s);
  }
  var cache = {};
  function f(n, d, min) {
    if (n == null || !isFinite(n)) return "—";
    d = d == null ? 2 : d;
    var k = d + ":" + (min == null ? d : min);
    if (!cache[k]) cache[k] = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: min == null ? d : min, maximumFractionDigits: d });
    var r = cache[k].format(n);
    return r === "-0" || r === "-0,00" ? r.slice(1) : r;
  }
  function tl(n) { return isFinite(n) ? f(n, 2) + " TL" : "—"; }
  function pct(n, d) { return isFinite(n) ? "%" + f(n, d == null ? 2 : d, 0) : "—"; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function dt(iso) {
    if (!iso) return "—";
    var p = iso.split("-");
    return p[2] + "." + p[1] + "." + p[0];
  }

  /* <table> HTML'i. head: ["Ay","Brüt",...]; rows: [[...]]; foot: [...] ; num: sayısal sütunlar sağa yaslanır */
  function table(head, rows, foot, opts) {
    opts = opts || {};
    var h = '<div class="hc-table-wrap"' + (opts.label ? ' role="region" tabindex="0" aria-label="' + esc(opts.label) + '"' : "") + '><table class="hc-table">';
    h += "<thead><tr>" + head.map(function (x) { return "<th scope=\"col\">" + x + "</th>"; }).join("") + "</tr></thead><tbody>";
    h += rows.map(function (r) { return "<tr" + (r.cls ? ' class="' + r.cls + '"' : "") + ">" + (r.cells || r).map(function (c, i) { return i === 0 ? '<th scope="row">' + c + "</th>" : "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("");
    h += "</tbody>";
    if (foot) h += "<tfoot><tr>" + foot.map(function (c, i) { return i === 0 ? '<th scope="row">' + c + "</th>" : "<td>" + c + "</td>"; }).join("") + "</tr></tfoot>";
    return h + "</table></div>";
  }
  /* Etiket–değer listesi */
  function kv(items) {
    return '<dl class="hc-kv">' + items.filter(Boolean).map(function (i) {
      return '<div class="' + (i.cls || "") + '"><dt>' + i.k + "</dt><dd>" + i.v + "</dd></div>";
    }).join("") + "</dl>";
  }
  function csv(rows) {
    return "﻿" + rows.map(function (r) {
      return r.map(function (c) { c = String(c == null ? "" : c); return /[";\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(";");
    }).join("\r\n");
  }

  /* ---------------- DOM tarafı ---------------- */
  function toast(m) { if (g.UI && g.UI.toast) g.UI.toast(m); }
  function copy(t) {
    if (g.UI && g.UI.copy) return g.UI.copy(t);
    try { g.navigator.clipboard.writeText(t); } catch (e) {}
  }

  /* Form değerleri: data-num → sayı, checkbox → bool, diğerleri metin */
  function values(form) {
    var v = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.disabled) return;
      if (el.type === "checkbox") v[el.name] = el.checked;
      else if (el.type === "radio") { if (el.checked) v[el.name] = el.value; }
      else if (el.hasAttribute("data-num")) v[el.name] = parse(el.value);
      else v[el.name] = el.value;
    });
    return v;
  }
  function setField(form, name, val) {
    var els = form.querySelectorAll('[name="' + name + '"]');
    if (!els.length) return false;
    Array.prototype.forEach.call(els, function (el) {
      if (el.type === "checkbox") el.checked = val === "1" || val === "true";
      else if (el.type === "radio") el.checked = el.value === val;
      else if (el.hasAttribute("data-fmt") && isFinite(parse(val)) && val !== "") el.value = f(parse(val), 2, 0);
      else el.value = val;
    });
    syncSeg(form, name);
    return true;
  }
  /* .seg[data-seg=ad] düğmeleri gizli input'a bağlı */
  function syncSeg(form, name) {
    var seg = form.querySelector('[data-seg="' + name + '"]'), inp = form.querySelector('[name="' + name + '"]');
    if (!seg || !inp) return;
    Array.prototype.forEach.call(seg.querySelectorAll("[data-v]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-v") === inp.value)); });
    var root = form.closest("[data-tool]") || form;
    Array.prototype.forEach.call(root.querySelectorAll('[data-show-' + name + ']'), function (el) {
      var list = el.getAttribute("data-show-" + name).split(" ");
      el.hidden = list.indexOf(inp.value) < 0;
    });
  }

  /* Ana bağlayıcı.
     o: { form, slug, calc(v) -> {text, csv?}, toParams(v)?, fromParams(params)?, onReady? } */
  function tool(o) {
    var form = typeof o.form === "string" ? document.querySelector(o.form) : o.form;
    var root = form.closest("[data-tool]") || document;
    var state = { text: "", csv: null }, used = false, timer;

    Array.prototype.forEach.call(form.querySelectorAll("[data-seg]"), function (seg) {
      var name = seg.getAttribute("data-seg");
      seg.addEventListener("click", function (e) {
        var b = e.target.closest("[data-v]"); if (!b) return;
        var inp = form.querySelector('[name="' + name + '"]');
        inp.value = b.getAttribute("data-v");
        syncSeg(form, name);
        inp.dispatchEvent(new Event("input", { bubbles: true }));
      });
      syncSeg(form, name);
    });

    /* sorgu parametreleriyle ön doldurma */
    var params = new URLSearchParams(location.search);
    params.forEach(function (val, key) { setField(form, key, val); });
    if (o.fromParams) o.fromParams(params);

    /* sayfa varsayılan örnek değerlerle açıldıysa sonuçta "Örnek" rozeti göster; ilk düzenlemede kalkar */
    var pristine = !location.search;
    var peek = mountPeek(root);
    function run() {
      var v = values(form), r;
      try { r = o.calc(v) || {}; } catch (err) { r = {}; if (g.console) console.error(err); }
      state.text = r.text || ""; state.csv = r.csv || null;
      var csvBtn = root.querySelector('[data-act="csv"]');
      if (csvBtn) { csvBtn.disabled = !state.csv; csvBtn.hidden = !state.csv; }
      var lbl = root.querySelector(".result--hero .result-label");
      if (lbl && pristine && !lbl.querySelector(".hc-sample")) lbl.insertAdjacentHTML("beforeend", ' <span class="hc-sample">Örnek</span>');
      if (peek) peek.update();
    }
    function changed(e) {
      pristine = false;
      if (e && e.target && e.target.hasAttribute && e.target.hasAttribute("data-num")) e.target.removeAttribute("aria-invalid");
      run();
      if (!used) { used = true; clearTimeout(timer); timer = setTimeout(function () { if (g.UI && g.UI.track) g.UI.track("tool_use", { tool: o.slug }); }, 1500); }
    }
    form.addEventListener("input", changed);
    form.addEventListener("change", changed);
    form.addEventListener("submit", function (e) { e.preventDefault(); run(); });
    /* para alanlarını odaktan çıkınca 1.234,56 biçimine getir */
    form.addEventListener("focusout", function (e) {
      var el = e.target;
      if (!el.hasAttribute || !el.hasAttribute("data-fmt") || !el.value.trim()) return;
      var n = parse(el.value);
      if (isFinite(n)) el.value = f(n, 2, 0); else el.setAttribute("aria-invalid", "true");
    });

    function shareUrl() {
      var v = values(form), p = new URLSearchParams();
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name || el.disabled || el.hasAttribute("data-noshare")) return;
        if (el.type === "checkbox") { if (el.checked) p.set(el.name, "1"); }
        else if (el.type === "radio") { if (el.checked) p.set(el.name, el.value); }
        else if (el.value !== "" && !el.closest("[data-rows]")) p.set(el.name, el.hasAttribute("data-num") && isFinite(v[el.name]) ? String(v[el.name]).replace(".", ",") : el.value);
      });
      if (o.toParams) o.toParams(p, v);
      var q = p.toString();
      return location.origin + location.pathname + (q ? "?" + q : "");
    }

    root.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]"); if (!b) return;
      var a = b.getAttribute("data-act");
      if (a === "copy") { if (state.text) copy(state.text + "\n" + shareUrl()); else toast("Önce değerleri girin"); }
      else if (a === "share") {
        var url = shareUrl();
        try { history.replaceState(null, "", url); } catch (err) {}
        if (navigator.share && matchMedia("(pointer: coarse)").matches) navigator.share({ title: document.title, text: state.text, url: url }).catch(function () {});
        else { copy(url); toast("Bağlantı kopyalandı — açan kişi aynı sonucu görür"); }
        if (g.UI && g.UI.track) g.UI.track("share", { method: "link", content_type: o.slug });
      }
      else if (a === "print") window.print();
      else if (a === "csv" && state.csv) {
        var blob = new Blob([csv(state.csv)], { type: "text/csv;charset=utf-8" });
        if (g.UI && g.UI.download) g.UI.download(blob, o.slug + ".csv");
      }
      else if (a === "reset") { form.reset(); Array.prototype.forEach.call(form.querySelectorAll("[data-seg]"), function (s) { syncSeg(form, s.getAttribute("data-seg")); }); if (o.onReset) o.onReset(); try { history.replaceState(null, "", location.pathname); } catch (err) {} run(); }
    });

    if (o.onReady) o.onReady(run);
    run();
    return { run: run, shareUrl: shareUrl, values: function () { return values(form); } };
  }

  /* Mobilde sonuç kutusu ekran dışındayken altta beliren ince şerit */
  function mountPeek(root) {
    var out = root.querySelector(".hc-out");
    if (!out || !window.matchMedia) return null;
    var el = document.createElement("button");
    el.type = "button"; el.className = "result-peek"; el.hidden = true; el.setAttribute("aria-label", "Sonuca git");
    document.body.appendChild(el);
    el.addEventListener("click", function () { out.scrollIntoView({ behavior: "smooth", block: "center" }); });
    var mq = matchMedia("(max-width: 759px)"), raf = 0;
    function check() {
      raf = 0;
      var hero = out.querySelector(".result--hero");
      if (!mq.matches || !hero) { el.hidden = true; return; }
      var r = hero.getBoundingClientRect(), pr = root.getBoundingClientRect(), H = innerHeight;
      el.hidden = !((r.bottom < 56 || r.top > H - 40) && pr.top < H && pr.bottom > 80);
    }
    function sched() { if (!raf) raf = requestAnimationFrame(check); }
    addEventListener("scroll", sched, { passive: true }); addEventListener("resize", sched);
    return {
      update: function () {
        var hero = out.querySelector(".result--hero");
        if (hero) {
          var l = hero.querySelector(".result-label"), v = hero.querySelector(".result-value");
          el.innerHTML = "<span>" + esc(l ? l.childNodes[0].textContent.trim() : "") + "</span><b>" + esc(v ? v.textContent.replace(/\s+/g, " ").trim() : "") + "</b>";
        }
        sched();
      }
    };
  }

  /* Yalnızca sonucu gösteren yardımcı: el.innerHTML = html */
  function put(sel, html) { var el = typeof sel === "string" ? document.querySelector(sel) : sel; if (el) el.innerHTML = html; }

  return { parse: parse, f: f, tl: tl, pct: pct, esc: esc, dt: dt, table: table, kv: kv, csv: csv, tool: tool, put: put, values: values };
});
