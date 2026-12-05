/* Word to PDF — mammoth ile .docx → HTML, html2pdf ile A4 PDF ya da tarayıcının yazdır penceresi. Tamamen tarayıcıda. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var tool = $("#tool"), work = $("#work"), res = $("#res"), st = FT.status($("#st"));
  var ori = FT.seg($("#ori")), file = null, docEl = $("#doc");
  OF.preload(["mammoth", "html2pdf"]);

  FT.drop($("#drop"), { accept: ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document", multiple: false, onFiles: function (fs) {
    var f = fs[0]; if (!f) return;
    var e = FT.ext(f.name);
    if (e === "doc") { st.error(f.name + " eski Word formatında (.doc). Word'de Dosya → Farklı Kaydet → \"Word Belgesi (.docx)\" seçip tekrar dene."); return; }
    if (FT.isPdf(f)) { st.html(FT.esc(f.name) + ' zaten PDF. PDF\'yi Word\'e çevirmek için <a href="/pdf-to-word/">PDF to Word</a> aracını kullan.', "error"); return; }
    var ok = FT.accept([f], function (x) { return FT.ext(x.name) === "docx"; }, { maxMB: 100, typeMsg: "yalnız Word (.docx) dosyası seçebilirsin" });
    if (ok.length) open(ok[0]);
  } });

  function open(f) {
    file = f; res.hidden = true; $("#warn").innerHTML = "";
    work.hidden = false; tool.classList.add("has-files");
    $("#count").textContent = f.name + " · " + FT.bytes(f.size);
    st.set(0.2, "Word belgesi okunuyor…");
    Promise.all([FT.buf(f), OF.load("mammoth")]).then(function (a) {
      return a[1].convertToHtml({ arrayBuffer: a[0] });
    }).then(function (r) {
      var html = r.value || "";
      docEl.innerHTML = html;
      Array.prototype.forEach.call(docEl.querySelectorAll("a"), function (a) { a.setAttribute("rel", "noopener nofollow"); a.setAttribute("target", "_blank"); });
      var text = docEl.textContent.replace(/\s+/g, " ").trim();
      var imgs = docEl.querySelectorAll("img").length, tables = docEl.querySelectorAll("table").length;
      if (!text && !imgs) { st.error("Belgede aktarılacak metin bulunamadı. Dosya boş ya da yalnız metin kutularından oluşuyor olabilir."); $("#go").disabled = true; return; }
      $("#go").disabled = false;
      var words = text ? text.split(" ").length : 0;
      $("#count").textContent = f.name + " · " + words.toLocaleString("tr-TR") + " kelime" + (tables ? " · " + tables + " tablo" : "") + (imgs ? " · " + imgs + " resim" : "");
      var lost = (r.messages || []).filter(function (m) { return m.type === "warning"; }).length;
      if (lost) $("#warn").innerHTML = '<p class="ft-warn"><span><b>Bazı biçimler aktarılamadı.</b> Yazı tipi, renk, üst/alt bilgi ve metin kutuları gibi öğeler sade hâle gelir; metin, başlıklar, listeler, tablolar ve resimler korunur. Önizlemeyi kontrol et.</span></p>';
      st.set(null, "Önizleme hazır. Ayarları seçip PDF'yi indir.");
    }).catch(function (e) {
      var m = /zip|central directory|corrupt|end of data/i.test(String(e && e.message)) ? "Dosya açılamadı. Gerçek bir .docx değil ya da bozuk olabilir." : e;
      st.error(m); $("#go").disabled = true;
    });
  }
  function margin() { return +$("#margin").value; }
  function applyLook() {
    docEl.style.fontSize = $("#fs").value + "pt";
    var sheet = $("#sheet"); sheet.classList.toggle("is-land", ori.get() === "l");
    sheet.style.setProperty("--m", margin() + "mm");
  }
  ["#fs", "#margin"].forEach(function (s) { $(s).addEventListener("change", function () { applyLook(); res.hidden = true; }); });
  $("#ori").addEventListener("click", function () { setTimeout(applyLook, 0); res.hidden = true; });
  applyLook();

  $("#clear").addEventListener("click", function () { file = null; docEl.innerHTML = ""; work.hidden = true; tool.classList.remove("has-files"); res.hidden = true; st.reset(); $("#warn").innerHTML = ""; });

  $("#go").addEventListener("click", function () {
    if (!file) { st.error("Önce bir Word dosyası seç."); return; }
    var btn = this; btn.disabled = true; res.hidden = true;
    st.set(0.15, "PDF sayfaları çiziliyor… (uzun belgelerde birkaç saniye sürebilir)");
    OF.load("html2pdf").then(function (h2p) {
      var m = margin(), land = ori.get() === "l";
      var opt = {
        margin: [m, m, m, m], filename: FT.base(file.name) + ".pdf",
        image: { type: "jpeg", quality: 0.92 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff", logging: false, scrollX: 0, scrollY: 0 },
        jsPDF: { unit: "mm", format: "a4", orientation: land ? "landscape" : "portrait", compress: true },
        pagebreak: { mode: ["css", "legacy"], avoid: ["img", "tr", "h1", "h2", "h3", "h4", "li"] }
      };
      var src = docEl.cloneNode(true); src.classList.add("wp-render");
      return h2p().set(opt).from(src).toPdf().get("pdf").then(function (pdf) {
        var pages = pdf.internal.getNumberOfPages();
        pdf.setProperties({ title: FT.base(file.name), creator: "omerfarukermis.com Word to PDF" });
        return { blob: pdf.output("blob"), pages: pages };
      });
    }).then(function (r) {
      var name = FT.base(file.name) + ".pdf";
      UI.download(r.blob, name);
      st.done("PDF hazır: " + r.pages + " sayfa, " + FT.bytes(r.blob.size) + ". İndirme başladı.");
      res.hidden = false;
      res.innerHTML = '<div class="stat-grid"><div class="stat"><b>' + r.pages + '</b><span>sayfa</span></div><div class="stat"><b>' + FT.bytes(r.blob.size) + '</b><span>PDF boyutu</span></div></div><p class="hint" style="margin:0">Bu PDF\'de sayfalar görüntü olarak kaydedilir. Metni seçilebilir bir PDF istiyorsan <b>Yazdır</b> ile "PDF olarak kaydet"i seç.</p><div class="row"><button type="button" class="btn btn--primary" id="again">' + FT.ICON.dl + ' Tekrar indir</button><a class="btn btn--ghost" href="/pdf-sikistirma/">PDF\'yi küçült</a></div>';
      $("#again").addEventListener("click", function () { UI.download(r.blob, name); });
      FT.track("word-to-pdf", { pages: r.pages, mode: "image" });
    }).catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; });
  });

  /* metni seçilebilir PDF: tarayıcının yazdır penceresi ("PDF olarak kaydet") */
  $("#print").addEventListener("click", function () {
    if (!file) { st.error("Önce bir Word dosyası seç."); return; }
    var box = $("#wpPrint"); if (!box) { box = document.createElement("div"); box.id = "wpPrint"; document.body.appendChild(box); }
    box.innerHTML = ""; var c = docEl.cloneNode(true); c.removeAttribute("id"); box.appendChild(c);
    var ps = $("#wpPage"); if (!ps) { ps = document.createElement("style"); ps.id = "wpPage"; document.head.appendChild(ps); }
    ps.textContent = "@page{size:A4 " + (ori.get() === "l" ? "landscape" : "portrait") + ";margin:" + margin() + "mm}";
    document.documentElement.classList.add("wp-printing");
    var done = function () { document.documentElement.classList.remove("wp-printing"); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done);
    FT.track("word-to-pdf", { mode: "print" });
    setTimeout(function () { window.print(); }, 60);
  });
});
