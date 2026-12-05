/* PDF bölme — aralıklara, her sayfaya, her N sayfaya ya da seçili sayfalara göre ayırır. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var mode = FT.seg($("#mode"), sync);
  var P = PdfPages({ onLoad: function (S) { $("#ranges").placeholder = "Örnek: 1-" + Math.ceil(S.count / 2) + ", " + (Math.ceil(S.count / 2) + 1) + "-" + S.count; sync(); }, onPick: function (li) {
    if (mode.get() !== "select") mode.set("select");
    li.setAttribute("aria-pressed", String(li.getAttribute("aria-pressed") !== "true")); sync();
  } });
  function sync() {
    var m = mode.get();
    $("#fRanges").hidden = m !== "ranges"; $("#fEvery").hidden = m !== "every";
    if (m !== "select") P.setPicked([]);
    var n = P.picked().length;
    $("#selInfo").hidden = m !== "select";
    $("#selInfo").textContent = n ? n + " sayfa seçildi; tek PDF olarak çıkarılacak." : "Çıkarmak istediğin sayfaların küçük resimlerine tıkla.";
  }
  sync();

  function groups() {
    var S = P.S, m = mode.get(), out = [];
    if (m === "ranges") {
      var r = FT.parseRanges($("#ranges").value, S.count);
      if ($("#joinRanges").checked) { var all = []; r.forEach(function (x) { all = all.concat(FT.rangeList(x)); }); out.push({ pages: all, label: "secilen-sayfalar" }); }
      else r.forEach(function (x) { out.push({ pages: FT.rangeList(x), label: x.from === x.to ? "sayfa-" + x.from : "sayfa-" + x.from + "-" + x.to }); });
    } else if (m === "each") {
      for (var i = 1; i <= S.count; i++) out.push({ pages: [i], label: "sayfa-" + String(i).padStart(String(S.count).length, "0") });
    } else if (m === "every") {
      var n = parseInt($("#every").value, 10);
      if (!(n >= 1)) throw new FT.Error("Kaç sayfada bir bölüneceğini yaz (ör. 2).");
      for (var a = 1; a <= S.count; a += n) { var b = Math.min(S.count, a + n - 1); out.push({ pages: FT.rangeList({ from: a, to: b }), label: "sayfa-" + a + (b > a ? "-" + b : "") }); }
    } else {
      var p = P.picked();
      if (!p.length) throw new FT.Error("Önce çıkarmak istediğin sayfaları seç.");
      out.push({ pages: p, label: "secilen-sayfalar" });
    }
    return out;
  }

  $("#go").addEventListener("click", function () {
    var S = P.S, st = P.st; if (!S.doc) return;
    var g; try { g = groups(); } catch (e) { st.error(e); return; }
    var btn = this; btn.disabled = true;
    var base = FT.base(S.file.name), outs = [], chain = Promise.resolve();
    g.forEach(function (x, i) {
      chain = chain.then(function () {
        st.set(i / g.length, (i + 1) + " / " + g.length + " PDF hazırlanıyor…");
        return P.build(x.pages.map(function (n) { return n - 1; }), base + " " + x.label).then(function (blob) { outs.push({ blob: blob, name: base + "-" + x.label + ".pdf", pages: x.pages.length }); });
      });
    });
    chain.then(function () {
      var total = outs.reduce(function (s, o) { return s + o.blob.size; }, 0);
      P.result('<div class="ft-bar"><span class="ft-count">' + outs.length + " PDF · " + FT.bytes(total) + "</span>" + (outs.length > 1 ? '<button type="button" class="btn btn--primary btn--sm" id="zipAll">' + FT.ICON.dl + " Tümünü ZIP indir</button>" : "") + '</div><ul class="ft-out">' +
        outs.map(function (o, i) { return '<li><div class="meta"><div class="name">' + FT.esc(o.name) + '</div><div class="size">' + o.pages + " sayfa · " + FT.bytes(o.blob.size) + '</div></div><button type="button" class="btn btn--sm" data-dl="' + i + '">İndir</button></li>'; }).join("") + "</ul>", outs);
      var z = $("#zipAll"); if (z) z.addEventListener("click", function () { FT.zip(outs, base + "-bolunmus.zip"); });
      if (outs.length === 1) { UI.download(outs[0].blob, outs[0].name); st.done("Hazır: " + outs[0].pages + " sayfalık PDF indirildi."); return; }
      return FT.zip(outs, base + "-bolunmus.zip").then(function () { st.done("Hazır: " + outs.length + " ayrı PDF, ZIP olarak indirildi. Tek tek de indirebilirsin."); });
    }).then(function () { FT.track("pdf-bolme", { mode: mode.get(), files: outs.length }); })
      .catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; });
  });
});
