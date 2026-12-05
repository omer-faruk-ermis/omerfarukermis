/* PDF birleştirme — pdf-lib ile tarayıcıda birleştirir, pdf.js ile ilk sayfa önizlemesi çizer. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var tool = $("#tool"), work = $("#work"), list = $("#list"), res = $("#res");
  var st = FT.status($("#st"));
  var items = {}, seq = 0, sortReady = false, busy = Promise.resolve();

  FT.drop($("#drop"), { accept: "application/pdf,.pdf", multiple: true, onFiles: add });


  function add(files) {
    files = FT.accept(files, FT.isPdf, { typeMsg: "PDF değil; yalnız PDF dosyaları birleştirilebilir", maxMB: 300 });
    files.forEach(function (f) {
      var id = "f" + seq++;
      var li = FT.card({ no: 0, name: f.name, sub: FT.bytes(f.size), tools: ["del"], move: true });
      li.dataset.id = id;
      var fld = document.createElement("div"); fld.className = "field";
      fld.innerHTML = '<label class="sr-only" for="r' + id + '">Sayfalar</label><input class="input" id="r' + id + '" placeholder="Tüm sayfalar" inputmode="numeric" autocomplete="off" title="Örnek: 1-3, 5">';
      li.appendChild(fld);
      list.appendChild(li);
      items[id] = { file: f, li: li };
      /* sırayla aç: aynı anda çok sayıda büyük PDF belleği zorlamasın */
      busy = busy.then(function () { return prepare(id); });
    });
    if (files.length) { res.hidden = true; st.reset(); }
    refresh();
    if (!sortReady && files.length) { sortReady = true; FT.sortable(list, function () { FT.renumber(list); }); }
  }
  function prepare(id) {
    var it = items[id]; if (!it) return;
    return FT.buf(it.file).then(function (ab) {
      it.bytes = new Uint8Array(ab);
      return FT.loadPdfDoc(it.bytes, it.file.name);
    }).then(function (d) {
      it.doc = d; it.pages = d.getPageCount();
      it.li.querySelector(".ft-sub").textContent = it.pages + " sayfa · " + FT.bytes(it.file.size);
      refresh();
      return FT.openPdf(it.bytes, it.file.name).then(function (p) {
        return p.getPage(1).then(function (pg) { return FT.renderPage(pg, { width: 260 }); }).then(function (c) {
          var pv = it.li.querySelector(".ft-pv"); pv.innerHTML = ""; pv.appendChild(c); p.destroy();
        });
      }).catch(function () { it.li.querySelector(".ft-pv").innerHTML = '<span class="muted mono" style="font-size:11px">PDF</span>'; });
    }).catch(function (e) {
      if (/indirilemedi|kütüphane/i.test(FT.friendly(e))) { it.libErr = true; it.li.querySelector(".ft-sub").textContent = "bağlantı bekleniyor"; st.error(e); return; }
      it.bad = true; it.li.style.borderColor = "var(--danger)";
      it.li.querySelector(".ft-pv").innerHTML = '<span class="mono" style="font-size:11px;color:var(--danger);padding:8px;text-align:center">açılamadı</span>';
      it.li.querySelector(".ft-sub").textContent = "eklenmeyecek";
      st.error(e);
    });
  }
  function order() { return Array.prototype.map.call(list.children, function (li) { return li.dataset.id; }); }
  function refresh() {
    var ids = order(), n = ids.length;
    work.hidden = n === 0; tool.classList.toggle("has-files", n > 0);
    var pages = ids.reduce(function (s, id) { return s + (items[id].pages || 0); }, 0);
    $("#count").textContent = n + " PDF · toplam " + pages + " sayfa";
    FT.renumber(list);
  }
  list.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var li = b.closest(".ft-th");
    if (b.dataset.act === "del") { delete items[li.dataset.id]; li.remove(); refresh(); }
    else { FT.moveItem(li, b.dataset.act === "left" ? -1 : 1); FT.renumber(list); }
  });
  $("#clear").addEventListener("click", function () { items = {}; list.innerHTML = ""; refresh(); res.hidden = true; st.reset(); });

  $("#go").addEventListener("click", function () {
    var btn = this;
    busy.then(function () {
      /* bağlantı yüzünden açılamayanları yeniden dene */
      return order().filter(function (id) { return items[id].libErr; }).reduce(function (p, id) { return p.then(function () { items[id].libErr = false; return prepare(id); }); }, Promise.resolve());
    }).then(function () {
      if (order().some(function (id) { return items[id].libErr; })) { st.error("Araç bileşeni indirilemedi. İnternet bağlantını kontrol edip tekrar dene (dosyaların yine de cihazından çıkmaz)."); return; }
      var ids = order().filter(function (id) { return !items[id].bad && items[id].doc; });
      if (ids.length < 1) { st.error("Birleştirmek için en az iki PDF ekle."); return; }
      if (ids.length === 1 && !items[ids[0]].li.querySelector("input").value.trim()) { st.error("Tek PDF var. Birleştirmek için en az bir PDF daha ekle (ya da sayfa aralığı yazarak sayfa çıkar)."); return; }
      /* aralıkları önce doğrula */
      var plan = [];
      try {
        ids.forEach(function (id) {
          var it = items[id], v = it.li.querySelector("input").value.trim(), idx = [];
          if (!v) for (var i = 0; i < it.pages; i++) idx.push(i);
          else FT.parseRanges(v, it.pages).forEach(function (r) { FT.rangeList(r).forEach(function (n) { idx.push(n - 1); }); });
          plan.push({ it: it, idx: idx });
        });
      } catch (e) { st.error(e); return; }
      btn.disabled = true; res.hidden = true;
      var out, total = plan.reduce(function (s, p) { return s + p.idx.length; }, 0), done = 0;
      return FT.pdflib().then(function (L) { return L.PDFDocument.create(); }).then(function (d) {
        out = d;
        var chain = Promise.resolve();
        plan.forEach(function (p) {
          chain = chain.then(function () {
            st.set(done / total, p.it.file.name + " ekleniyor…");
            return out.copyPages(p.it.doc, p.idx).then(function (pages) { pages.forEach(function (pg) { out.addPage(pg); }); done += pages.length; });
          });
        });
        return chain;
      }).then(function () {
        st.set(0.97, "PDF kaydediliyor…");
        out.setTitle("Birleştirilmiş PDF"); out.setProducer("pdf-lib (tarayıcıda) · omerfarukermis.com");
        return out.save({ useObjectStreams: true });
      }).then(function (bytes) {
        var blob = new Blob([bytes], { type: "application/pdf" }), name = FT.base(plan[0].it.file.name) + "-birlesik.pdf";
        UI.download(blob, name);
        st.done("Birleştirildi: " + plan.length + " dosya, " + total + " sayfa, " + FT.bytes(blob.size) + ". İndirme başladı.");
        res.hidden = false;
        res.innerHTML = '<div class="stat-grid"><div class="stat"><b>' + plan.length + '</b><span>dosya</span></div><div class="stat"><b>' + total + '</b><span>sayfa</span></div><div class="stat"><b>' + FT.bytes(blob.size) + '</b><span>yeni PDF</span></div></div><div class="row"><button type="button" class="btn btn--primary" id="again">' + FT.ICON.dl + ' Tekrar indir</button><a class="btn btn--ghost" href="/pdf-sikistirma/">Boyutu küçült</a></div>';
        $("#again").addEventListener("click", function () { UI.download(blob, name); });
        FT.track("pdf-birlestirme", { files: plan.length, pages: total });
      }).catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; });
    });
  });
});
