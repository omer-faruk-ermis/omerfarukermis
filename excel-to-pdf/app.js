/* Excel to PDF — SheetJS ile .xlsx/.xls/.csv okur, jsPDF + autotable ile Türkçe karakterli tablo PDF'si yazar. Tamamen tarayıcıda. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var tool = $("#tool"), work = $("#work"), res = $("#res"), st = FT.status($("#st"));
  var ori = FT.seg($("#ori")), fit = FT.seg($("#fit")), file = null, wb = null, data = {};
  OF.preload(["xlsx", "jspdf", "autotable", "fonts"]);

  FT.drop($("#drop"), { accept: ".xlsx,.xlsm,.xls,.ods,.csv,.tsv,text/csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", multiple: false, onFiles: function (fs) {
    var f = fs[0]; if (!f) return;
    if (FT.isPdf(f)) { st.error(f.name + " zaten PDF. Excel (.xlsx, .xls) ya da CSV dosyası seç."); return; }
    var ok = FT.accept([f], function (x) { return /^(xlsx|xlsm|xls|ods|csv|tsv|txt)$/.test(FT.ext(x.name)); }, { maxMB: 60, typeMsg: "yalnız Excel (.xlsx, .xls), ODS ya da CSV dosyası seçebilirsin" });
    if (ok.length) open(ok[0]);
  } });

  /* CSV: önce UTF-8, olmazsa Türkçe Windows (1254) kodlamasıyla çöz */
  function decodeText(ab) {
    try { return new TextDecoder("utf-8", { fatal: true }).decode(ab); } catch (e) {
      try { return new TextDecoder("windows-1254").decode(ab); } catch (e2) { return new TextDecoder().decode(ab); }
    }
  }
  function open(f) {
    file = f; wb = null; data = {}; res.hidden = true;
    work.hidden = false; tool.classList.add("has-files");
    $("#count").textContent = f.name + " · " + FT.bytes(f.size);
    st.set(0.2, "Tablo okunuyor…");
    Promise.all([FT.buf(f), OF.load("xlsx")]).then(function (a) {
      var X = a[1], ab = a[0], e = FT.ext(f.name);
      if (/^(csv|tsv|txt)$/.test(e)) {
        var txt = decodeText(ab).replace(/^﻿/, "");
        var first = txt.split(/\r?\n/)[0] || "";
        var sep = e === "tsv" || /\t/.test(first) ? "\t" : (first.split(";").length > first.split(",").length ? ";" : ",");
        return X.read(txt, { type: "string", FS: sep, raw: false });
      }
      return X.read(new Uint8Array(ab), { type: "array", cellDates: true, cellNF: true, cellStyles: false });
    }).then(function (w) {
      wb = w;
      var sel = $("#sheet");
      sel.innerHTML = (wb.SheetNames.length > 1 ? '<option value="*">Tüm sayfalar (' + wb.SheetNames.length + ")</option>" : "") +
        wb.SheetNames.map(function (n, i) { return '<option value="' + i + '"' + (i === 0 ? " selected" : "") + ">" + FT.esc(n) + "</option>"; }).join("");
      $("#sheetF").hidden = wb.SheetNames.length < 2;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      var total = wb.SheetNames.reduce(function (s, n) { return s + rows(n).length; }, 0);
      if (!total) { st.error("Dosyada dolu hücre bulunamadı."); $("#go").disabled = true; return; }
      $("#go").disabled = false;
      $("#count").textContent = f.name + " · " + wb.SheetNames.length + " sayfa · " + total.toLocaleString("tr-TR") + " satır";
      preview();
      st.set(null, "Tablo hazır. Sayfayı ve yerleşimi seçip PDF'yi oluştur.");
    }).catch(function (e) {
      st.error(/password|encrypt/i.test(String(e && e.message)) ? "Bu Excel dosyası şifreli. Excel'de şifreyi kaldırıp tekrar dene." : (e && e.friendly ? e : "Dosya okunamadı. Bozuk olabilir ya da desteklenmeyen bir formatta."));
      $("#go").disabled = true;
    });
  }
  /* sayfayı biçimli metin satırlarına çevir; boş sondaki satır/sütunları at */
  function rows(name) {
    if (data[name]) return data[name];
    var ws = wb.Sheets[name];
    var a = ws ? XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: "", blankrows: true, dateNF: "dd.mm.yyyy" }) : [];
    a = a.map(function (r) { return r.map(function (c) { return c == null ? "" : String(c); }); });
    while (a.length && a[a.length - 1].every(function (c) { return !c.trim(); })) a.pop();
    var w = 0;
    a.forEach(function (r) { for (var i = r.length - 1; i >= 0; i--) if (r[i].trim()) { w = Math.max(w, i + 1); break; } });
    a = a.map(function (r) { var o = r.slice(0, w); while (o.length < w) o.push(""); return o; });
    data[name] = a;
    return a;
  }
  function chosen() { var v = $("#sheet").value; return v === "*" ? wb.SheetNames.slice() : [wb.SheetNames[+v || 0]]; }
  function preview() {
    var name = chosen()[0], a = rows(name), head = $("#head").checked;
    var max = 30, html = "<table><tbody>";
    a.slice(0, max).forEach(function (r, i) {
      var tag = head && i === 0 ? "th" : "td";
      html += "<tr>" + r.slice(0, 14).map(function (c) { return "<" + tag + ">" + FT.esc(c) + "</" + tag + ">"; }).join("") + (r.length > 14 ? "<" + tag + ">…</" + tag + ">" : "") + "</tr>";
    });
    html += "</tbody></table>";
    $("#prevBody").innerHTML = a.length ? html : '<p class="hint">Bu sayfa boş.</p>';
    $("#prevInfo").textContent = name + " · " + a.length + " satır × " + (a[0] ? a[0].length : 0) + " sütun" + (a.length > max ? " · ilk " + max + " satır gösteriliyor" : "");
  }
  ["#sheet", "#head"].forEach(function (s) { $(s).addEventListener("change", function () { if (wb) preview(); res.hidden = true; }); });

  $("#clear").addEventListener("click", function () { file = wb = null; data = {}; work.hidden = true; tool.classList.remove("has-files"); res.hidden = true; st.reset(); });

  $("#go").addEventListener("click", function () {
    if (!wb) { st.error("Önce bir Excel dosyası seç."); return; }
    var btn = this; btn.disabled = true; res.hidden = true;
    st.set(0.2, "PDF hazırlanıyor…");
    OF.all(["jspdf", "autotable", "fonts"]).then(function (L) {
      var J = L[0], fonts = L[2];
      var names = chosen().filter(function (n) { return rows(n).length; });
      if (!names.length) throw new FT.Error("Seçilen sayfa boş.");
      var size = $("#size").value, o = ori.get(), mode = fit.get(), head = $("#head").checked, grid = $("#grid").value;
      var first = rows(names[0]);
      var land = o === "l" || (o === "auto" && first[0] && first[0].length > 6);
      var doc = new J.jsPDF({ unit: "pt", format: size, orientation: land ? "landscape" : "portrait", compress: true });
      OF.addFonts(doc, fonts);
      var pw = doc.internal.pageSize.getWidth(), ph = doc.internal.pageSize.getHeight(), M = 28;
      var warnSmall = false;
      names.forEach(function (name, si) {
        var a = rows(name);
        if (si > 0) doc.addPage(size, land ? "landscape" : "portrait");
        var body = head ? a.slice(1) : a, hd = head ? [a[0]] : undefined;
        var fs = 9;
        if (mode === "fit") {
          /* tüm sütunlar tek sayfa genişliğine sığsın: en uzun hücrelere göre punto küçült */
          doc.setFont("Roboto", "normal"); doc.setFontSize(10);
          var cols = a[0].length, need = 0;
          for (var c = 0; c < cols; c++) {
            var mx = 0;
            for (var r = 0; r < Math.min(a.length, 400); r++) { var s = a[r][c]; if (s && s.length) mx = Math.max(mx, doc.getTextWidth(s.length > 40 ? s.slice(0, 40) : s)); }
            need += Math.max(mx, 14) + 8;
          }
          fs = Math.max(4, Math.min(10, 10 * (pw - 2 * M) / need));
          if (fs < 5.5) warnSmall = true;
        }
        doc.autoTable({
          head: hd, body: body, startY: M + 16, margin: { top: M + 16, left: M, right: M, bottom: M + 6 },
          theme: grid === "grid" ? "grid" : grid === "striped" ? "striped" : "plain",
          styles: { font: "Roboto", fontStyle: "normal", fontSize: fs, cellPadding: Math.max(1.5, fs * 0.35), overflow: "linebreak", lineColor: [190, 190, 190], lineWidth: grid === "plain" ? 0 : 0.4, textColor: [20, 20, 20], valign: "top" },
          headStyles: { font: "Roboto", fontStyle: "bold", fillColor: grid === "plain" ? false : [232, 236, 228], textColor: [15, 15, 15] },
          alternateRowStyles: grid === "striped" ? { fillColor: [246, 247, 244] } : {},
          showHead: "everyPage",
          horizontalPageBreak: mode !== "fit", horizontalPageBreakRepeat: mode !== "fit" ? 0 : undefined,
          tableWidth: mode === "fit" ? "auto" : "auto",
          didDrawPage: function () {
            doc.setFont("Roboto", "bold"); doc.setFontSize(9); doc.setTextColor(60);
            doc.text(names.length > 1 || wb.SheetNames.length > 1 ? name : FT.base(file.name), M, M + 4);
          }
        });
      });
      var n = doc.internal.getNumberOfPages();
      for (var i = 1; i <= n; i++) { doc.setPage(i); doc.setFont("Roboto", "normal"); doc.setFontSize(8); doc.setTextColor(120); doc.text(i + " / " + n, pw - M, ph - 14, { align: "right" }); }
      doc.setProperties({ title: FT.base(file.name), creator: "omerfarukermis.com Excel to PDF" });
      return { blob: doc.output("blob"), pages: n, sheets: names.length, small: warnSmall };
    }).then(function (r) {
      var name = FT.base(file.name) + ".pdf";
      UI.download(r.blob, name);
      st.done("PDF hazır: " + r.pages + " sayfa, " + FT.bytes(r.blob.size) + ". İndirme başladı.");
      res.hidden = false;
      res.innerHTML = '<div class="stat-grid"><div class="stat"><b>' + r.pages + '</b><span>PDF sayfası</span></div><div class="stat"><b>' + r.sheets + '</b><span>çalışma sayfası</span></div><div class="stat"><b>' + FT.bytes(r.blob.size) + '</b><span>PDF boyutu</span></div></div>' +
        (r.small ? '<p class="ft-warn"><span><b>Yazı çok küçük kalmış olabilir.</b> Tablo çok geniş; Yatay yönü, A3 boyutunu ya da "Sütunlar taşabilir" seçeneğini dene.</span></p>' : "") +
        '<div class="row"><button type="button" class="btn btn--primary" id="again">' + FT.ICON.dl + ' Tekrar indir</button><a class="btn btn--ghost" href="/pdf-birlestirme/">PDF\'leri birleştir</a></div>';
      $("#again").addEventListener("click", function () { UI.download(r.blob, name); });
      FT.track("excel-to-pdf", { pages: r.pages, fit: fit.get() });
    }).catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; });
  });
});
