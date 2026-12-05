/* Karakter sayacı — sayfa davranışı */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.getElementById(s); };
  var S = window.TRSayac, txt = $("txt"), KEY = "kr-draft", CKEY = "kr-custom";
  var nf = new Intl.NumberFormat("tr-TR");
  var LIMITS = [
    { id: "x", name: "X (Twitter)", max: 280, x: true },
    { id: "threads", name: "Threads", max: 500 },
    { id: "igbio", name: "Instagram biyografi", max: 150 },
    { id: "igcap", name: "Instagram açıklama", max: 2200 },
    { id: "yttitle", name: "YouTube başlık", max: 100 },
    { id: "ytdesc", name: "YouTube açıklama", max: 5000 },
    { id: "title", name: "Meta başlık (SEO)", max: 60 },
    { id: "meta", name: "Meta açıklama", max: 155 },
    { id: "custom", name: "Kendi sınırın", max: 0 }
  ];
  var seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter("tr", { granularity: "grapheme" }) : null;
  function graphemeList(t) { return seg ? Array.from(seg.segment(t), function (s) { return s.segment; }) : Array.from(t); }

  /* X (twitter-text) ağırlığı: link 23, emoji 2, Latin/Türkçe 1, diğer (CJK vb.) 2 */
  function xLength(t) {
    var n = 0;
    t = t.replace(/\bhttps?:\/\/[^\s]+|\b(?:www\.)?[a-z0-9-]+\.(?:com|net|org|com\.tr|tr|io|co|me|app|dev|ai)(?:\/[^\s]*)?/gi, function () { n += 23; return ""; });
    graphemeList(t).forEach(function (g) {
      if (/\p{Extended_Pictographic}/u.test(g)) { n += 2; return; }
      var cp = g.codePointAt(0);
      n += (cp <= 4351 || (cp >= 8192 && cp <= 8205) || (cp >= 8208 && cp <= 8223) || (cp >= 8242 && cp <= 8247)) ? 1 : 2;
    });
    return n;
  }

  var box = $("limits");
  box.innerHTML = LIMITS.map(function (l) {
    return '<div class="lim" role="button" tabindex="0" aria-pressed="false" data-lim="' + l.id + '" id="lim-' + l.id + '"' + (l.id === "custom" ? " hidden" : "") + '><div class="lim-top"><b>' + l.name + '</b><small class="lim-max">' + nf.format(l.max) + '</small></div><div class="lim-bar"><i></i></div><div class="lim-num"><span class="lim-used">0</span><em class="lim-left"></em></div></div>';
  }).join("");

  var sel = "x";
  try { sel = localStorage.getItem("kr-sel") || "x"; } catch (e) {}
  function pick(id) { sel = id; try { localStorage.setItem("kr-sel", id); } catch (e) {} schedule(); }
  box.addEventListener("click", function (e) { var c = e.target.closest("[data-lim]"); if (c) pick(c.dataset.lim); });
  box.addEventListener("keydown", function (e) { var c = e.target.closest("[data-lim]"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(c.dataset.lim); } });
  var raf = 0;
  function update() {
    raf = 0;
    var v = txt.value, g = graphemeList(v);
    var chars = g.length, nospace = g.filter(function (c) { return !/^\s+$/.test(c); }).length;
    $("s-chars").textContent = nf.format(chars);
    $("s-nospace").textContent = nf.format(nospace);
    $("s-words").textContent = nf.format(S.words(v).length);
    $("s-lines").textContent = nf.format(v ? v.split(/\r\n|\r|\n/).length : 0);
    $("d-letters").textContent = nf.format((v.match(/\p{L}/gu) || []).length);
    $("d-tr").textContent = nf.format((v.match(/[çğıöşüÇĞİÖŞÜ]/g) || []).length);
    $("d-digits").textContent = nf.format((v.match(/\p{N}/gu) || []).length);
    $("d-spaces").textContent = nf.format((v.match(/\s/g) || []).length);
    $("d-emoji").textContent = nf.format(g.filter(function (c) { return /\p{Extended_Pictographic}/u.test(c); }).length);
    $("d-punct").textContent = nf.format(g.filter(function (c) { return /^[\p{P}\p{S}]$/u.test(c) && !/\p{Extended_Pictographic}/u.test(c); }).length);
    $("d-sent").textContent = nf.format(S.sentences(v));
    var custom = parseInt($("custom").value, 10);
    LIMITS.forEach(function (l) {
      var el = $("lim-" + l.id), max = l.id === "custom" ? custom : l.max;
      if (l.id === "custom") { el.hidden = !(custom > 0); if (el.hidden) return; el.querySelector(".lim-max").textContent = nf.format(custom); }
      var used = l.x ? xLength(v) : chars, left = max - used;
      el.querySelector(".lim-bar i").style.setProperty("--p", Math.min(100, used / max * 100).toFixed(1) + "%");
      el.querySelector(".lim-used").textContent = nf.format(used) + " / " + nf.format(max);
      el.querySelector(".lim-left").textContent = left >= 0 ? nf.format(left) + " kaldı" : nf.format(-left) + " fazla";
      el.dataset.state = left < 0 ? "over" : used / max > 0.9 ? "near" : "ok";
      el.setAttribute("aria-pressed", String(l.id === sel));
      if (l.id === sel) { var pk = $("peek"); pk.textContent = nf.format(used) + " / " + nf.format(max) + " · " + l.name; pk.classList.toggle("is-over", left < 0); }
    });
    if (sel === "custom" && !(custom > 0)) { var l0 = LIMITS[0], u0 = xLength(v); $("peek").textContent = nf.format(u0) + " / 280 · " + l0.name; }
    var s = S.sms(v);
    $("sms-parts").textContent = nf.format(s.parts);
    $("sms-len").textContent = nf.format(s.length);
    $("sms-left").textContent = nf.format(s.parts ? (s.parts * s.perPart - s.length) : 160);
    $("sms-enc").textContent = s.encoding === "GSM-7" ? "GSM-7" : "Unicode";
    $("smsFix").hidden = s.encoding === "GSM-7";
    var note = $("smsNote");
    if (s.encoding !== "GSM-7") {
      note.innerHTML = "Şu karakterler mesajı Unicode'a çeviriyor: " + s.unicodeChars.slice(0, 12).map(function (c) { return "<code>" + esc(c === " " ? "␣" : c) + "</code>"; }).join(" ") + ". Tek SMS sınırı 70, çok parçalı mesajda parça başına 67 karakter.";
    } else note.textContent = s.parts > 1 ? "Çok parçalı mesajda her parça 153 karakter taşır (birleştirme bilgisi için 7 karakter ayrılır)." : "Standart SMS 160 karakterdir. ş, ğ, ı, İ gibi bir harf girdiği anda sınır 70 karaktere düşer.";
    try { if (v.length < 500000) localStorage.setItem(KEY, v); } catch (e) {}
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function schedule() { if (!raf) raf = requestAnimationFrame(update); }

  txt.addEventListener("input", schedule);
  $("custom").addEventListener("input", function () { try { localStorage.setItem(CKEY, this.value); } catch (e) {} schedule(); });
  $("copy").addEventListener("click", function () { if (txt.value) UI.copy(txt.value); else UI.toast("Kopyalanacak metin yok"); });
  $("clear").addEventListener("click", function () { txt.value = ""; try { localStorage.removeItem(KEY); } catch (e) {} schedule(); txt.focus(); });
  $("smsFix").addEventListener("click", function () { txt.value = S.smsSafe(txt.value); schedule(); UI.toast("Türkçe harfler sadeleştirildi"); });
  try { txt.value = localStorage.getItem(KEY) || ""; $("custom").value = localStorage.getItem(CKEY) || ""; } catch (e) {}
  update();
  var used = false;
  txt.addEventListener("input", function () { if (!used) { used = true; UI.track("tool_use", { tool: "karakter-sayaci" }); } });
});
