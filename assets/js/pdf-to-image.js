/* PDF to JPG / PDF to PNG — pdf.js ile her sayfayı resme çevirir. #tool[data-format="jpg"|"png"] */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var tool = $("#tool"), work = $("#work"), grid = $("#pages"), res = $("#res");
  var FMT = tool.getAttribute("data-format") === "png" ? "png" : "jpg";
  var MIME = FMT === "png" ? "image/png" : "image/jpeg";
  var st = FT.status($("#st")), mode = FT.seg($("#mode"), syncMode);
  var pdf = null, file = null, queue = null, outs = [];
  var qIn = $("#q");
  if (qIn) qIn.addEventListener("input", function () { $("#qOut").textContent = "%" + qIn.value; });

  FT.drop($("#drop"), { accept: "application/pdf,.pdf", multiple: false, onFiles: function (fs) {
    var f = FT.accept(fs, FT.isPdf, { typeMsg: "PDF değil; bu araç yalnız PDF dosyası alır", maxMB: 300 })[0];
    if (f) openFile(f);
  } });

  function openFile(f) {
    st.set(null, "PDF açılıyor…"); res.hidden = true; clearOuts();
    if (queue) queue.stop();
    if (pdf) { pdf.destroy(); pdf = null; }
    FT.buf(f).then(function (ab) { return FT.openPdf(ab, f.name); }).then(function (d) {
      pdf = d; file = f;
      $("#fname").textContent = f.name;
      $("#fmeta").textContent = d.numPages + " sayfa · " + FT.bytes(f.size);
      grid.innerHTML = "";
      queue = FT.thumbQueue(d, 130);
      for (var i = 1; i <= d.numPages; i++) {
        var li = FT.card({ no: i, sub: "Sayfa " + i });
        li.setAttribute("data-page", i); li.setAttribute("role", "button"); li.setAttribute("tabindex", "0"); li.setAttribute("aria-pressed", "false");
        li.setAttribute("aria-label", "Sayfa " + i + " seç");
        grid.appendChild(li); queue.add(li);
      }
      work.hidden = false; tool.classList.add("has-files");
      mode.set("all"); syncMode();
      st.reset();
    }).catch(function (e) { st.error(e); });
  }
  function selected() { return Array.prototype.filter.call(grid.children, function (li) { return li.getAttribute("aria-pressed") === "true"; }).map(function (li) { return +li.getAttribute("data-page"); }); }
  function syncMode() {
    var all = mode.get() === "all";
    grid.classList.toggle("ft-pick", true);
    if (all) Array.prototype.forEach.call(grid.children, function (li) { li.setAttribute("aria-pressed", "false"); });
    var n = all ? (pdf ? pdf.numPages : 0) : selected().length;
    $("#go").textContent = n ? n + " sayfayı " + FMT.toUpperCase() + "'ye çevir" : "Önce sayfa seç";
    $("#go").disabled = !n;
  }
  function toggle(li) {
    if (mode.get() === "all") { mode.set("sel"); }
    li.setAttribute("aria-pressed", String(li.getAttribute("aria-pressed") !== "true"));
    syncMode();
  }
  grid.addEventListener("click", function (e) { var li = e.target.closest(".ft-th"); if (li) toggle(li); });
  grid.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("ft-th")) { e.preventDefault(); toggle(e.target); } });
  $("#other").addEventListener("click", function () { $("#drop input").click(); });

  function clearOuts() { outs.forEach(function (o) { URL.revokeObjectURL(o.url); }); outs = []; }

  $("#go").addEventListener("click", function () {
    if (!pdf) return;
    var pages = mode.get() === "all" ? FT.rangeList({ from: 1, to: pdf.numPages }) : selected();
    if (!pages.length) return;
    var dpi = +$("#dpi").value, q = qIn ? +qIn.value / 100 : 1;
    var btn = this; btn.disabled = true; res.hidden = true; clearOuts();
    var name = FT.base(file.name), pad = String(pdf.numPages).length, shrunk = false;
    var chain = Promise.resolve();
    pages.forEach(function (n, i) {
      chain = chain.then(function () {
        st.set(i / pages.length, "Sayfa " + n + " çevriliyor (" + (i + 1) + "/" + pages.length + ")…");
        return pdf.getPage(n).then(function (p) { return FT.renderPage(p, { scale: dpi / 72 }); }).then(function (c) {
          if (c._scaled) shrunk = true;
          var w = c.width, h = c.height;
          return FT.toBlob(c, MIME, q).then(function (b) {
            c.width = c.height = 0;
            outs.push({ blob: b, name: name + "-sayfa-" + String(n).padStart(pad, "0") + "." + FMT, url: URL.createObjectURL(b), w: w, h: h });
          });
        });
      });
    });
    chain.then(function () {
      var total = outs.reduce(function (s, o) { return s + o.blob.size; }, 0);
      render(total, shrunk);
      if (outs.length === 1) { UI.download(outs[0].blob, outs[0].name); st.done("Hazır: 1 resim, " + FT.bytes(total) + ". İndirme başladı."); return; }
      st.set(0.99, "ZIP hazırlanıyor…");
      return FT.zip(outs, name + "-" + FMT + ".zip", function (p) { st.set(0.95 + p * 0.05, "ZIP hazırlanıyor…"); }).then(function () {
        st.done("Hazır: " + outs.length + " resim, toplam " + FT.bytes(total) + ". ZIP indirildi; tek tek de indirebilirsin.");
      });
    }).then(function () { FT.track("pdf-to-" + FMT, { pages: pages.length, dpi: dpi }); })
      .catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; });
  });

  function render(total, shrunk) {
    res.hidden = false;
    res.innerHTML = (shrunk ? '<p class="ft-warn"><span>Bazı sayfalar çok büyük olduğu için tarayıcı sınırına göre biraz küçültüldü.</span></p>' : "") +
      '<div class="ft-bar"><span class="ft-count">' + outs.length + " resim · " + FT.bytes(total) + '</span>' + (outs.length > 1 ? '<button type="button" class="btn btn--primary btn--sm" id="zipAll">' + FT.ICON.dl + " Tümünü ZIP indir</button>" : "") + "</div>" +
      '<ul class="ft-out">' + outs.map(function (o, i) {
        return '<li><img src="' + o.url + '" alt="" width="48" height="48" loading="lazy"><div class="meta"><div class="name">' + FT.esc(o.name) + '</div><div class="size">' + o.w + "×" + o.h + " px · " + FT.bytes(o.blob.size) + '</div></div><button type="button" class="btn btn--sm" data-i="' + i + '">İndir</button></li>';
      }).join("") + "</ul>";
    res.querySelector(".ft-out").addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) { var o = outs[+b.dataset.i]; UI.download(o.blob, o.name); } });
    var z = $("#zipAll"); if (z) z.addEventListener("click", function () { FT.zip(outs, FT.base(file.name) + "-" + FMT + ".zip"); });
  }
});
