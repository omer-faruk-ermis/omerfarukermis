/* PDF sayfa silme — işaretlenen sayfaları çıkarıp kalanları yeni PDF yapar. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var P = PdfPages({ pickLabel: "Sayfa {n} silinecek olarak işaretle", onLoad: function () { $("#ranges").value = ""; sync(); }, onPick: function (li) {
    li.setAttribute("aria-pressed", String(li.getAttribute("aria-pressed") !== "true"));
    $("#ranges").value = compact(P.picked()); sync();
  } });
  /* [1,2,3,5] -> "1-3, 5" */
  function compact(a) {
    var out = [], i = 0;
    while (i < a.length) { var s = a[i]; while (a[i + 1] === a[i] + 1) i++; out.push(s === a[i] ? String(s) : s + "-" + a[i]); i++; }
    return out.join(", ");
  }
  function sync() {
    var n = P.picked().length, total = P.S.count;
    $("#go").textContent = n ? n + " sayfayı sil ve indir" : "Silinecek sayfaları seç";
    $("#go").disabled = !n || n >= total;
    $("#info").textContent = !n ? "Silmek istediğin sayfalara tıkla ya da numaralarını yaz." : n >= total ? "Tüm sayfaları silemezsin; en az bir sayfa kalmalı." : n + " sayfa silinecek, " + (total - n) + " sayfa kalacak.";
  }
  $("#ranges").addEventListener("input", function () {
    var v = this.value.trim();
    if (!v) { P.setPicked([]); sync(); return; }
    try { var nums = []; FT.parseRanges(v, P.S.count).forEach(function (r) { nums = nums.concat(FT.rangeList(r)); }); P.setPicked(nums); P.st.reset(); }
    catch (e) { /* yazarken yarım ifade olabilir */ }
    sync();
  });
  $("#invert").addEventListener("click", function () {
    var cur = P.picked(), all = FT.rangeList({ from: 1, to: P.S.count }).filter(function (n) { return cur.indexOf(n) < 0; });
    P.setPicked(all); $("#ranges").value = compact(all); sync();
  });
  $("#go").addEventListener("click", function () {
    var S = P.S, st = P.st, del = P.picked();
    if (!S.doc || !del.length) return;
    var keep = []; for (var i = 1; i <= S.count; i++) if (del.indexOf(i) < 0) keep.push(i - 1);
    var btn = this; btn.disabled = true; st.set(0.5, "Yeni PDF hazırlanıyor…");
    var name = FT.base(S.file.name) + "-duzenlenmis.pdf";
    P.build(keep).then(function (blob) {
      UI.download(blob, name);
      st.done(del.length + " sayfa silindi. Yeni PDF " + keep.length + " sayfa, " + FT.bytes(blob.size) + ". İndirme başladı.");
      P.result('<ul class="ft-out"><li><div class="meta"><div class="name">' + FT.esc(name) + '</div><div class="size">' + keep.length + " sayfa · " + FT.bytes(blob.size) + '</div></div><button type="button" class="btn btn--sm" data-dl="0">Tekrar indir</button></li></ul>', [{ blob: blob, name: name }]);
      FT.track("pdf-sayfa-silme", { deleted: del.length });
    }).catch(function (e) { st.error(e); }).then(function () { btn.disabled = false; sync(); });
  });
});
