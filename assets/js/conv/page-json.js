/* /json-formatlayici/ arayüzü. Ayrıştırma ve hata konumu jsonfmt.js'te. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var inp = $("#jIn"), outTa = $("#jOut"), msg = $("#jMsg"), tree = $("#jTree"), stats = $("#jStats");
  var last = null, view = "text", used = false, timer;
  var SAMPLE = '{"siparis":{"no":"TR-2026-0412","tarih":"2026-11-06T14:30:00+03:00","musteri":{"ad":"Ayşe Yılmaz","sehir":"Ankara","vip":true},"urunler":[{"kod":"KLM-01","ad":"Kalem seti","adet":3,"fiyat":89.9},{"kod":"DFT-12","ad":"Çizgili defter","adet":5,"fiyat":42.5}],"kargo":null,"notlar":["Hediye paketi","Kapıda teslim"]}}';

  function indent() { var v = $("#jIndent").value; return v === "tab" ? "\t" : +v; }
  function bytes(s) { return new Blob([s]).size; }
  function say(html, kind) { msg.className = "dv-msg" + (kind ? " dv-msg--" + kind : ""); msg.innerHTML = html; msg.hidden = !html; }

  function check(silent) {
    var src = inp.value;
    if (!src.trim()) { say(""); last = null; stats.innerHTML = ""; return null; }
    var r = JsonFmt.validate(src);
    if (!r.ok) {
      var caret = r.excerpt.slice(0, r.col - 1).replace(/[^\t]/g, " ") + "^";
      var shown = r.excerpt.length > 160 ? r.excerpt.slice(Math.max(0, r.col - 80), r.col + 80) : r.excerpt;
      if (r.excerpt.length > 160) caret = " ".repeat(Math.min(80, r.col - 1)) + "^";
      say("<b>Geçersiz JSON</b> · satır " + r.line + ", sütun " + r.col + "<br>" + esc(r.message) +
        '<pre>' + esc(shown) + "\n<b>" + esc(caret) + '</b></pre><button type="button" class="btn btn--ghost btn--sm" id="jGo" style="margin-top:8px">Hatanın yerine git</button>', "err");
      last = r; inp.setAttribute("aria-invalid", "true");
      return null;
    }
    inp.removeAttribute("aria-invalid");
    var s = JsonFmt.stats(r.value);
    stats.innerHTML = "<span>Durum: <b>geçerli</b></span><span>Boyut: <b>" + UI.bytes(bytes(src)) + "</b></span><span>Anahtar: <b>" + s.keys + "</b></span><span>Nesne: <b>" + s.objects + "</b></span><span>Dizi: <b>" + s.arrays + "</b></span><span>Derinlik: <b>" + s.depth + "</b></span>";
    if (!silent) say("<b>Geçerli JSON.</b> Yapıda hata yok.", "ok"); else say("");
    last = r; return r;
  }
  function emit(text, what) {
    outTa.value = text;
    $("#jOutInfo").textContent = what + " · " + UI.bytes(bytes(text)) + " (giriş " + UI.bytes(bytes(inp.value)) + ")";
    if (view === "tree") renderTree();
    if (!used) { used = true; UI.track("tool_use", { tool: "json-formatlayici", action: what }); }
  }
  function run(kind) {
    var r = check(true); if (!r) { outTa.value = ""; tree.innerHTML = ""; $("#jOutInfo").textContent = ""; return false; }
    var sort = $("#jSort").checked;
    if (kind === "min") emit(JsonFmt.minify(inp.value, { sort: sort }).text, "Küçültüldü");
    else emit(JsonFmt.format(inp.value, indent(), { sort: sort }).text, "Biçimlendirildi");
    return true;
  }
  /* ağaç görünümü */
  var count = 0, LIMIT = 4000;
  function node(k, v, depth) {
    if (++count > LIMIT) return "";
    var key = k === null ? "" : '<span class="k">' + esc(k) + "</span>: ";
    if (v && typeof v === "object") {
      var arr = Array.isArray(v), keys = arr ? v : Object.keys(v), n = keys.length;
      var label = arr ? "[" + n + "]" : "{" + n + "}";
      if (!n) return "<li>" + key + '<span class="c">' + (arr ? "[]" : "{}") + "</span></li>";
      var kids = arr ? v.map(function (x, i) { return node(String(i), x, depth + 1); }) : keys.map(function (kk) { return node(kk, v[kk], depth + 1); });
      return "<li><details" + (depth < 2 ? " open" : "") + "><summary>" + key + '<span class="c">' + label + "</span></summary><ul>" + kids.join("") + "</ul></details></li>";
    }
    var cls = typeof v === "string" ? "s" : typeof v === "number" ? "n" : typeof v === "boolean" ? "b" : "z";
    var txt = typeof v === "string" ? '"' + esc(v) + '"' : String(v);
    return "<li>" + key + '<span class="' + cls + '">' + txt + "</span></li>";
  }
  function renderTree() {
    var r = last && last.ok ? last : check(true);
    if (!r) { tree.innerHTML = '<p class="muted">Ağaç için geçerli bir JSON gerekli.</p>'; return; }
    count = 0;
    tree.innerHTML = "<ul>" + node(null, $("#jSort").checked ? JsonFmt.sortKeys(r.value) : r.value, 0) + "</ul>" + (count > LIMIT ? '<p class="muted">İlk ' + LIMIT + " öğe gösteriliyor.</p>" : "");
  }
  function setView(v) {
    view = v;
    document.querySelectorAll("[data-view]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.view === v)); });
    outTa.hidden = v !== "text"; tree.hidden = v !== "tree";
    if (v === "tree") renderTree();
  }

  $("#jFormat").addEventListener("click", function () { if (run("fmt")) say("<b>Geçerli JSON</b> biçimlendirildi.", "ok"); });
  $("#jMin").addEventListener("click", function () { if (run("min")) say("<b>Geçerli JSON</b> tek satıra küçültüldü.", "ok"); });
  $("#jCheck").addEventListener("click", function () { check(false); });
  $("#jSample").addEventListener("click", function () { inp.value = SAMPLE; run("fmt"); say("Örnek bir sipariş JSON'u yüklendi ve biçimlendirildi.", "ok"); });
  $("#jClear").addEventListener("click", function () { inp.value = ""; outTa.value = ""; tree.innerHTML = ""; $("#jOutInfo").textContent = ""; check(true); inp.focus(); });
  $("#jUse").addEventListener("click", function () { if (outTa.value) { inp.value = outTa.value; check(true); } });
  $("#jCopy").addEventListener("click", function () { var t = outTa.value || (check(true) ? JsonFmt.format(inp.value, indent()).text : ""); if (t) UI.copy(t); else UI.toast("Önce geçerli bir JSON gir"); });
  $("#jDown").addEventListener("click", function () { var t = outTa.value; if (!t && check(true)) t = JsonFmt.format(inp.value, indent()).text; if (t) UI.download(new Blob([t], { type: "application/json" }), "veri.json"); else UI.toast("Önce geçerli bir JSON gir"); });
  $("#jIndent").addEventListener("change", function () { if (inp.value.trim()) run("fmt"); });
  $("#jSort").addEventListener("change", function () { if (outTa.value) run(outTa.value.indexOf("\n") > -1 ? "fmt" : "min"); });
  document.querySelectorAll("[data-view]").forEach(function (b) { b.addEventListener("click", function () { setView(b.dataset.view); }); });
  $("#jExpand").addEventListener("click", function () { var open = !tree.querySelector("details:not([open])"); tree.querySelectorAll("details").forEach(function (d) { d.open = !open; }); });
  msg.addEventListener("click", function (e) {
    if (!e.target.closest("#jGo") || !last || last.ok) return;
    inp.focus(); inp.setSelectionRange(last.pos, Math.min(inp.value.length, last.pos + 1));
    var lh = parseFloat(getComputedStyle(inp).lineHeight) || 20; inp.scrollTop = Math.max(0, (last.line - 4) * lh);
  });
  inp.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(function () { check(true); }, 350); });
  inp.addEventListener("paste", function () { setTimeout(function () { if (check(true)) run("fmt"); }, 0); });
  inp.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); run("fmt"); }
    if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); var s = inp.selectionStart; inp.setRangeText("  ", s, inp.selectionEnd, "end"); }
  });
  UI.dropzone($("#jFile"), { accept: ".json,application/json,text/plain", paste: false, onFiles: function (f) {
    var r = new FileReader(); r.onload = function () { inp.value = String(r.result); if (run("fmt")) say("<b>" + esc(f[0].name) + "</b> açıldı ve biçimlendirildi.", "ok"); }; r.readAsText(f[0]);
  } });
  setView("text");
  say("");
});
