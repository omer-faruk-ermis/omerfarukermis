/* Şifre oluşturucu — sayfa davranışı */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.getElementById(s); };
  var P = window.Sifre, R = window.Rastgele, mode = "password", current = "";
  try { var st = JSON.parse(localStorage.getItem("pw-opts") || "null"); if (st) restore(st); } catch (e) {}

  function opts() {
    return {
      length: +$("lenNum").value, upper: $("upper").checked, lower: $("lower").checked, digits: $("digits").checked, symbols: $("symbols").checked,
      excludeAmbiguous: $("ambig").checked, exclude: $("excl").value,
      words: +$("wcNum").value, separator: $("sep").value, capitalize: $("capW").checked, addNumber: $("numW").checked, asciiOnly: $("asciiW").checked
    };
  }
  function restore(o) {
    if (o.mode === "phrase") mode = "phrase";
    ["upper", "lower", "digits", "symbols", "ambig", "capW", "numW", "asciiW"].forEach(function (k) { if (typeof o[k] === "boolean") $(k).checked = o[k]; });
    if (o.len) { $("len").value = $("lenNum").value = o.len; }
    if (o.wc) { $("wc").value = $("wcNum").value = o.wc; }
    if (typeof o.sep === "string") $("sep").value = o.sep;
  }
  function save() {
    try { localStorage.setItem("pw-opts", JSON.stringify({ mode: mode, len: $("lenNum").value, wc: $("wcNum").value, sep: $("sep").value, upper: $("upper").checked, lower: $("lower").checked, digits: $("digits").checked, symbols: $("symbols").checked, ambig: $("ambig").checked, capW: $("capW").checked, numW: $("numW").checked, asciiW: $("asciiW").checked })); } catch (e) {}
  }
  function make(o) { return mode === "phrase" ? P.passphrase(o, R.below) : P.password(o, R.below); }
  function esc(c) { return c === "<" ? "&lt;" : c === ">" ? "&gt;" : c === "&" ? "&amp;" : c === '"' ? "&quot;" : c; }
  function paint(pw) {
    return Array.from(pw).map(function (c) {
      if (/\d/.test(c)) return '<span class="d">' + c + "</span>";
      if (/[^\p{L}\d]/u.test(c) && mode === "password") return '<span class="s">' + esc(c) + "</span>";
      return esc(c);
    }).join("");
  }
  function generate() {
    var o = opts();
    document.querySelectorAll("[data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === mode)); });
    $("pwOpts").hidden = mode !== "password"; $("phOpts").hidden = mode !== "phrase";
    try { current = make(o); }
    catch (e) { current = ""; $("pw").textContent = e.message; setMeter($("meter"), 0, true); $("strength").textContent = "—"; $("bits").textContent = "0"; $("crack").textContent = "—"; return; }
    $("pw").innerHTML = paint(current);
    var bits = P.entropy(o, mode), s = P.strength(bits);
    setMeter($("meter"), s.level);
    $("strength").textContent = s.label;
    $("bits").textContent = Math.round(bits);
    $("crack").textContent = P.crackTime(bits);
    bulk();
    save();
  }
  function setMeter(el, l, empty) { el.dataset.l = empty ? "-1" : String(l); }
  function bulk() {
    var o = opts(), html = "";
    for (var i = 0; i < 8; i++) { var p; try { p = make(o); } catch (e) { return; } html += '<li><code title="' + p.replace(/"/g, "&quot;") + '">' + p.replace(/[<>&]/g, esc) + '</code><button type="button" class="icon-btn" data-b="' + i + '" aria-label="Kopyala"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg></button></li>'; }
    $("bulk").innerHTML = html;
  }

  function sync(range, num, min, max) {
    range.addEventListener("input", function () { num.value = range.value; generate(); });
    num.addEventListener("change", function () { var v = Math.max(min, Math.min(max, parseInt(num.value, 10) || min)); num.value = range.value = v; generate(); });
  }
  sync($("len"), $("lenNum"), 6, 64);
  sync($("wc"), $("wcNum"), 3, 10);
  ["upper", "lower", "digits", "symbols", "ambig", "capW", "numW", "asciiW", "sep"].forEach(function (k) { $(k).addEventListener("change", generate); });
  $("excl").addEventListener("input", generate);
  document.querySelectorAll("[data-mode]").forEach(function (b) { b.addEventListener("click", function () { mode = b.dataset.mode; generate(); }); });
  $("regen").addEventListener("click", generate);
  var tracked = false;
  $("copy").addEventListener("click", function () { if (!current) return; UI.copy(current); if (!tracked) { tracked = true; UI.track("tool_use", { tool: "sifre-olusturucu", mode: mode }); } });
  $("bulkGo").addEventListener("click", bulk);
  $("bulk").addEventListener("click", function (e) { var b = e.target.closest("[data-b]"); if (b) UI.copy(b.parentNode.querySelector("code").getAttribute("title")); });
  $("bulkCopy").addEventListener("click", function () { UI.copy(Array.from(document.querySelectorAll("#bulk code")).map(function (c) { return c.getAttribute("title"); }).join("\n")); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.target.closest("input, textarea, select, button, a")) { e.preventDefault(); generate(); }
  });

  /* şifre testi */
  $("test").addEventListener("input", function () {
    var v = this.value, out = $("testOut");
    if (!v) { setMeter($("testMeter"), 0, true); out.textContent = "Yazdığın şifre bu sayfadan çıkmaz."; return; }
    var bits = P.estimate(v), s = P.strength(bits);
    setMeter($("testMeter"), s.level);
    out.innerHTML = "<b>" + s.label + "</b> · yaklaşık " + Math.round(bits) + " bit · kırılma: " + P.crackTime(bits) + (v.length < 12 ? "<br>12 karakterden kısa şifreler risklidir." : "");
  });
  $("showTest").addEventListener("change", function () { $("test").type = this.checked ? "text" : "password"; });

  generate();
});
