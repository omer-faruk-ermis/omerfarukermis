/* PDF to Word — pdf.js ile metni okur, satır/paragraf kurar, docx ile .docx yazar. Tamamen tarayıcıda. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var tool = $("#tool"), work = $("#work"), res = $("#res"), st = FT.status($("#st"));
  var file = null, parsed = null, blob = null;
  OF.preload(["docx"]);

  FT.drop($("#drop"), { accept: "application/pdf,.pdf", multiple: false, onFiles: function (fs) {
    var f = fs[0]; if (!f) return;
    if (/\.(docx?|odt)$/i.test(f.name)) { st.html(FT.esc(f.name) + ' bir Word dosyası. Word\'ü PDF\'ye çevirmek için <a href="/word-to-pdf/">Word to PDF</a> aracını kullan.', "error"); return; }
    var ok = FT.accept([f], FT.isPdf, { maxMB: 200, typeMsg: "yalnız PDF dosyası seçebilirsin" });
    if (!ok.length) return;
    open(ok[0]);
  } });

  function open(f) {
    file = f; parsed = null; blob = null; res.hidden = true; $("#prev").hidden = true; $("#warn").innerHTML = "";
    work.hidden = false; tool.classList.add("has-files");
    $("#count").textContent = f.name + " · " + FT.bytes(f.size);
    st.set(0, "PDF okunuyor…");
    FT.buf(f).then(function (ab) { return FT.openPdf(ab, f.name); }).then(extract).then(function (p) {
      parsed = p;
      $("#count").textContent = f.name + " · " + p.pages.length + " sayfa · " + FT.bytes(f.size);
      if (p.chars < 15 * p.pages.length) {
        $("#warn").innerHTML = '<p class="ft-warn"><span><b>Bu PDF\'de okunabilir metin yok' + (p.chars ? " denecek kadar az" : "") + '.</b> Büyük ihtimalle taranmış ya da fotoğraftan yapılmış bir belge; sayfalar resim olduğu için Word\'e metin çıkmaz. Metni almak için OCR yapan bir program gerekir. Sayfaları resim olarak almak istersen <a href="/pdf-to-jpg/">PDF to JPG</a> aracını kullanabilirsin.</span></p>';
        $("#go").disabled = !p.chars;
        if (p.chars) st.set(null, "Az miktarda metin bulundu; yine de çevirebilirsin."); else st.error("Metin bulunamadı: bu PDF taranmış görünüyor.");
      } else {
        $("#go").disabled = false;
        st.set(null, p.pages.length + " sayfada " + p.words.toLocaleString("tr-TR") + " kelime bulundu. Word'e çevirmeye hazır.");
      }
      preview();
    }).catch(function (e) { st.error(e); $("#go").disabled = true; });
  }

  /* her sayfadaki metin parçalarını satırlara ayır */
  function extract(pdf) {
    var pages = [], chars = 0, words = 0, chain = Promise.resolve(), n = pdf.numPages;
    for (var i = 1; i <= n; i++) (function (i) {
      chain = chain.then(function () {
        st.set((i - 1) / n, i + " / " + n + " sayfa okunuyor…");
        return pdf.getPage(i).then(function (page) {
          return page.getTextContent().then(function (tc) {
            var needFonts = tc.items.length > 0;
            return (needFonts ? page.getOperatorList().catch(function () {}) : Promise.resolve()).then(function () {
              var fontBold = {};
              Object.keys(tc.styles || {}).forEach(function (k) {
                var nm = ""; try { var fo = page.commonObjs.get(k); nm = (fo && (fo.name || fo.loadedName)) || ""; if (fo && fo.bold) nm += " bold"; } catch (e) {}
                nm += " " + ((tc.styles[k] && tc.styles[k].fontFamily) || "");
                fontBold[k] = /bold|black|heavy|semibold|demi/i.test(nm);
              });
              var lines = toLines(tc.items, fontBold);
              lines.forEach(function (l) { chars += l.text.replace(/\s/g, "").length; words += l.text.split(/\s+/).filter(Boolean).length; });
              pages.push(lines);
              page.cleanup();
            });
          });
        });
      });
    })(i);
    return chain.then(function () { return { pages: pages, chars: chars, words: words }; });
  }
  function toLines(items, fontBold) {
    var parts = [];
    items.forEach(function (it) {
      if (!it.str || !it.transform) return;
      var t = it.transform, size = Math.hypot(t[2], t[3]) || it.height || 10;
      parts.push({ s: it.str, x: t[4], y: t[5], w: it.width || 0, size: size, bold: !!fontBold[it.fontName] });
    });
    parts.sort(function (a, b) { return Math.abs(b.y - a.y) > Math.min(a.size, b.size) * 0.45 ? b.y - a.y : a.x - b.x; });
    var lines = [], cur = null;
    parts.forEach(function (p) {
      if (cur && Math.abs(cur.y - p.y) <= Math.min(cur.size, p.size) * 0.45) cur.parts.push(p);
      else { cur = { y: p.y, size: p.size, parts: [p] }; lines.push(cur); }
    });
    return lines.map(function (l) {
      l.parts.sort(function (a, b) { return a.x - b.x; });
      var text = "", end = null, sizes = 0, len = 0, boldLen = 0, tabs = 0;
      l.parts.forEach(function (p) {
        /* pdf.js'in araya koyduğu boşluk parçaları sütun aralığını gizlemesin */
        if (!p.s.trim()) { if (text && !/\s$/.test(text)) text += " "; return; }
        /* büyük yatay boşluk = tablo sütunu → sekme */
        if (end !== null && p.x - end > p.size * 1.6 && text.trim() && p.s.trim() && !/^[•–▪●◦■*·0-9.)-]{1,3}$/.test(text.trim())) { text = text.replace(/\s+$/, "") + "\t"; tabs++; }
        else if (end !== null && p.x - end > p.size * 0.18 && !/\s$/.test(text) && !/^\s/.test(p.s)) text += " ";
        text += p.s; end = p.x + p.w;
        var n = p.s.trim().length; len += n; sizes += p.size * n; if (p.bold) boldLen += n;
      });
      text = text.replace(/[ \u00a0\r\n]+/g, " ").replace(/ *\t */g, "\t").trim();
      return { text: text, y: l.y, x: l.parts[0].x, right: end, tab: tabs > 0, size: len ? sizes / len : l.size, bold: len > 0 && boldLen / len > 0.7 };
    }).filter(function (l) { return l.text; });
  }

  /* satırları paragraflara topla */
  function blocks(lines, mode) {
    if (!lines.length) return [];
    var sz = lines.map(function (l) { return Math.round(l.size * 2) / 2; }).sort(function (a, b) { return a - b; });
    var body = sz[Math.floor(sz.length / 2)] || 11;
    var gaps = [];
    for (var i = 1; i < lines.length; i++) { var g = lines[i - 1].y - lines[i].y; if (g > 0) gaps.push(g); }
    gaps.sort(function (a, b) { return a - b; });
    var lineGap = gaps[Math.floor(gaps.length * 0.25)] || body * 1.2;
    var rights = lines.filter(function (l) { return !l.tab; }).map(function (l) { return l.right; }).sort(function (a, b) { return a - b; });
    var maxR = rights[Math.floor(rights.length * 0.9)] || 0;
    var LIST = /^([•\-–▪●◦■*·]\s*|\d{1,2}[.)]\s+)/;
    var out = [], p = null;
    lines.forEach(function (l, i) {
      var head = l.size >= body * 1.18 && l.text.length < 140 ? (l.size >= body * 1.6 ? 1 : 2) : 0;
      var prev = lines[i - 1];
      var gap = prev ? prev.y - l.y : 0;
      var list = LIST.test(l.text);
      /* önceki satır sağ kenara yakın bitmediyse (kısa satır, "Süre: 1 yıl" gibi) yeni paragraf */
      var full = prev && prev.right >= maxR - body * 4;
      var join = mode === "para" && p && prev && !head && !p.head && !l.tab && !prev.tab && full && gap > 0 && gap < Math.max(lineGap * 1.35, l.size * 1.2) && Math.abs(prev.size - l.size) < body * 0.15 && p.bold === l.bold && !list;
      if (join) {
        if (/[a-zçğıöşü]-$/.test(p.text) && /^[a-zçğıöşü]/.test(l.text)) p.text = p.text.slice(0, -1) + l.text;
        else p.text += " " + l.text;
      } else if (head && p && p.head === head && prev && gap > 0 && gap < l.size * 1.6) {
        p.text += " " + l.text;
      } else {
        var bul = /^[•\-–▪●◦■*·]/.test(l.text) && list;
        p = { text: bul ? l.text.replace(LIST, "") : l.text, size: l.size, bold: l.bold, head: head, bullet: bul }; out.push(p);
      }
    });
    return out;
  }

  function preview() {
    if (!parsed) return;
    var mode = $("#mode").value, html = "", count = 0;
    parsed.pages.some(function (lines, pi) {
      if (pi) html += '<p class="pg">— Sayfa ' + (pi + 1) + " —</p>";
      blocks(lines, mode).some(function (b) { html += "<p" + (b.head ? ' class="h"' : "") + ">" + (b.bullet ? "• " : "") + FT.esc(b.text).replace(/\t/g, " &nbsp;│&nbsp; ") + "</p>"; return ++count >= 40; });
      return count >= 40;
    });
    if (!html) { $("#prev").hidden = true; return; }
    $("#prevBody").innerHTML = html + (count >= 40 ? '<p class="pg">… önizleme ilk 40 paragrafı gösterir, Word dosyasında metnin tamamı olur.</p>' : "");
    $("#prev").hidden = false;
  }
  $("#mode").addEventListener("change", function () { preview(); res.hidden = true; });

  $("#clear").addEventListener("click", function () { file = parsed = blob = null; work.hidden = true; tool.classList.remove("has-files"); res.hidden = true; st.reset(); $("#warn").innerHTML = ""; });

  $("#go").addEventListener("click", function () {
    if (!parsed) { st.error("Önce bir PDF seç."); return; }
    var btn = this; btn.disabled = true; res.hidden = true; $("#ok").hidden = true;
    var mode = $("#mode").value, brk = $("#breaks").value === "1", font = $("#font").value;
    st.set(0.2, "Word belgesi hazırlanıyor…");
    OF.load("docx").then(function (D) {
      var kids = [], paras = 0;
      parsed.pages.forEach(function (lines, pi) {
        var bs = blocks(lines, mode);
        bs.forEach(function (b, bi) {
          var half = Math.max(16, Math.min(72, Math.round(b.size * 2)));
          var segs = b.text.split("\t"), kids2 = [];
          segs.forEach(function (sg, k) { if (k) kids2.push(new D.Tab()); kids2.push(sg); });
          var opt = { children: [new D.TextRun({ children: kids2, bold: b.bold || !!b.head, size: half, font: font })], spacing: { after: b.head ? 120 : (b.bullet || segs.length > 1 ? 60 : 160) } };
          if (b.bullet) opt.bullet = { level: 0 };
          if (b.head) opt.heading = b.head === 1 ? D.HeadingLevel.HEADING_1 : D.HeadingLevel.HEADING_2;
          if (brk && pi > 0 && bi === 0) opt.pageBreakBefore = true;
          kids.push(new D.Paragraph(opt)); paras++;
        });
      });
      if (!kids.length) kids.push(new D.Paragraph(""));
      var doc = new D.Document({
        creator: "omerfarukermis.com PDF to Word", title: FT.base(file.name),
        styles: { default: { document: { run: { font: font } } } },
        sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, children: kids }]
      });
      st.set(0.7, "Dosya yazılıyor…");
      return D.Packer.toBlob(doc).then(function (b) { return { blob: b, paras: paras }; });
    }).then(function (r) {
      blob = r.blob;
      var name = FT.base(file.name) + ".docx";
      UI.download(blob, name);
      st.done("Word dosyası hazır: " + r.paras + " paragraf, " + FT.bytes(blob.size) + ". İndirme başladı.");
      FT.mini("");
      var ok = $("#ok"); ok.hidden = false;
      ok.innerHTML = 'Word dosyası hazır, indirme başladı. İnmediyse <a href="#" id="okLink">buraya dokun</a>.';
      $("#okLink").addEventListener("click", function (e) { e.preventDefault(); UI.download(blob, name); });
      res.hidden = false;
      res.innerHTML = '<div class="stat-grid"><div class="stat"><b>' + parsed.pages.length + '</b><span>sayfa</span></div><div class="stat"><b>' + r.paras + '</b><span>paragraf</span></div><div class="stat"><b>' + parsed.words.toLocaleString("tr-TR") + '</b><span>kelime</span></div><div class="stat"><b>' + FT.bytes(blob.size) + '</b><span>.docx</span></div></div><p class="hint" style="margin:0">Düzen birebir korunmaz: tabloları ve sayfa numaralarını Word\'de bir kez kontrol et.</p><div class="row"><button type="button" class="btn btn--primary" id="again">' + FT.ICON.dl + ' Tekrar indir</button><a class="btn btn--ghost" href="/word-to-pdf/">Word\'ü PDF\'ye çevir</a></div>';
      $("#again").addEventListener("click", function () { UI.download(blob, name); });
      FT.track("pdf-to-word", { pages: parsed.pages.length, mode: mode });
    }).catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; });
  });
});
