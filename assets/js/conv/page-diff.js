/* /metin-karsilastirma/ arayüzü. Fark algoritması diff.js (Myers). */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var A = $("#dA"), B = $("#dB"), out = $("#dOut"), statEl = $("#dStat"), mode = "line", view = "side", timer, used = false;
  var SAMPLE_A = "Toplantı notları – 4 Kasım\nKatılımcılar: Ayşe, Mehmet, Zeynep\nBütçe 120.000 TL olarak onaylandı.\nTasarım teslimi 15 Kasım.\nTest süreci iki hafta sürecek.\nBir sonraki toplantı pazartesi.";
  var SAMPLE_B = "Toplantı notları – 4 Kasım\nKatılımcılar: Ayşe, Mehmet, Zeynep, Can\nBütçe 135.000 TL olarak onaylandı.\nTasarım teslimi 15 Kasım.\nTest süreci üç hafta sürecek.\nYayın tarihi 10 Aralık.\nBir sonraki toplantı pazartesi.";

  function opts() { return { ignoreCase: $("#dCase").checked, ignoreSpace: $("#dSpace").checked }; }
  function inline(a, b) {
    var ops = Diff.text(a, b, "word", opts()), L = "", R = "";
    ops.forEach(function (o) {
      var t = esc(o.v.join(""));
      if (o.t === "=") { L += esc((o.a || o.v).join("")); R += t; }
      else if (o.t === "-") L += "<del>" + t + "</del>";
      else R += "<ins>" + t + "</ins>";
    });
    return [L, R];
  }
  function row(ln1, c1, cls1, ln2, c2, cls2) {
    return "<tr><td class=\"ln\">" + (ln1 || "") + "</td><td class=\"" + cls1 + "\">" + c1 + "</td><td class=\"ln\">" + (ln2 || "") + "</td><td class=\"" + cls2 + "\">" + c2 + "</td></tr>";
  }
  function urow(sign, ln1, ln2, c, cls) {
    return "<tr><td class=\"ln\">" + (ln1 || "") + "</td><td class=\"ln\">" + (ln2 || "") + "</td><td class=\"" + cls + "\">" + sign + " " + c + "</td></tr>";
  }
  function renderLines(ops) {
    var rows = [], la = 0, lb = 0, side = view === "side", CTX = 3, foldId = 0;
    for (var i = 0; i < ops.length; i++) {
      var o = ops[i];
      if (o.t === "=") {
        var n = o.v.length, lines = o.v, alines = o.a || o.v;
        var emit = function (k) { la++; lb++; rows.push(side ? row(la, esc(alines[k]) || " ", "", lb, esc(lines[k]) || " ", "") : urow(" ", la, lb, esc(lines[k]), "")); };
        if (n > CTX * 2 + 2 && $("#dFold").checked) {
          var head = i === 0 ? 0 : CTX, tail = i === ops.length - 1 ? 0 : CTX;
          for (var k = 0; k < head; k++) emit(k);
          var hidden = [], startA = la, startB = lb;
          for (k = head; k < n - tail; k++) { la++; lb++; hidden.push(side ? row(la, esc(alines[k]) || " ", "", lb, esc(lines[k]) || " ", "") : urow(" ", la, lb, esc(lines[k]), "")); }
          foldId++;
          rows.push("<tr class=\"fold\" data-fold=\"" + foldId + "\"><td colspan=\"" + (side ? 4 : 3) + "\">⋯ " + hidden.length + " aynı satır gizlendi (göstermek için tıkla)</td></tr><tbody hidden data-folded=\"" + foldId + "\">" + hidden.join("") + "</tbody><tbody>");
          for (k = n - tail; k < n; k++) emit(k);
        } else for (var j = 0; j < n; j++) emit(j);
        continue;
      }
      var del = o.t === "-" ? o.v : [], add = [];
      if (o.t === "-" && ops[i + 1] && ops[i + 1].t === "+") { add = ops[i + 1].v; i++; }
      else if (o.t === "+") add = o.v;
      if (side) {
        var m = Math.max(del.length, add.length);
        for (var p = 0; p < m; p++) {
          var d = del[p], a = add[p], cd, ca;
          if (d != null && a != null && d.length + a.length < 4000) { var w = inline(d, a); cd = w[0]; ca = w[1]; }
          else { cd = d != null ? esc(d) : ""; ca = a != null ? esc(a) : ""; }
          rows.push(row(d != null ? ++la : "", d != null ? cd || " " : "", d != null ? "del" : "nil", a != null ? ++lb : "", a != null ? ca || " " : "", a != null ? "add" : "nil"));
        }
      } else {
        del.forEach(function (x) { rows.push(urow("−", ++la, "", esc(x), "del")); });
        add.forEach(function (x) { rows.push(urow("+", "", ++lb, esc(x), "add")); });
      }
    }
    var cols = side ? '<colgroup><col style="width:46px"><col><col style="width:46px"><col></colgroup>' : '<colgroup><col style="width:46px"><col style="width:46px"><col></colgroup>';
    return '<table class="df-table">' + cols + "<tbody>" + rows.join("") + "</tbody></table>";
  }
  function renderInline(ops) {
    return '<div class="df-inline">' + ops.map(function (o) {
      var t = esc(o.v.join(""));
      return o.t === "=" ? t : o.t === "-" ? "<del>" + t + "</del>" : "<ins>" + t + "</ins>";
    }).join("") + "</div>";
  }
  function run() {
    var a = A.value, b = B.value;
    if (!a && !b) { out.innerHTML = '<p class="muted" style="padding:14px;margin:0">İki metni yapıştır; farklar burada renkli görünür.</p>'; statEl.innerHTML = ""; return; }
    var t0 = performance.now(), ops = Diff.text(a, b, mode, opts()), s = Diff.stats(ops, mode);
    var unit = mode === "line" ? "satır" : mode === "word" ? "kelime" : "karakter";
    var same = s.added === 0 && s.removed === 0;
    statEl.innerHTML = same ? '<span class="a">Metinler aynı' + (opts().ignoreCase || opts().ignoreSpace ? " (seçili ayarlarla)" : "") + "</span>" :
      '<span class="a">+' + s.added + " " + unit + ' eklendi</span><span class="d">−' + s.removed + " " + unit + " silindi</span><span>Benzerlik %" + String(s.similarity).replace(".", ",") + "</span><span>" + Math.round(performance.now() - t0) + " ms</span>";
    out.innerHTML = mode === "line" ? renderLines(ops) : renderInline(ops);
    if (!used && !same) { used = true; UI.track("tool_use", { tool: "metin-karsilastirma", mode: mode }); }
  }
  function later() { clearTimeout(timer); timer = setTimeout(run, (A.value.length + B.value.length) > 50000 ? 600 : 200); }
  out.addEventListener("click", function (e) {
    var f = e.target.closest("[data-fold]"); if (!f) return;
    var body = out.querySelector('[data-folded="' + f.dataset.fold + '"]'); if (body) body.hidden = false; f.remove();
  });
  [A, B].forEach(function (t) { t.addEventListener("input", later); });
  ["#dCase", "#dSpace", "#dFold"].forEach(function (s) { $(s).addEventListener("change", run); });
  document.querySelectorAll("[data-mode]").forEach(function (b) {
    b.addEventListener("click", function () {
      mode = b.dataset.mode;
      document.querySelectorAll("[data-mode]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      $("#dViewBox").hidden = mode !== "line"; run();
    });
  });
  document.querySelectorAll("[data-view]").forEach(function (b) {
    b.addEventListener("click", function () {
      view = b.dataset.view;
      document.querySelectorAll("[data-view]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      run();
    });
  });
  $("#dSwap").addEventListener("click", function () { var x = A.value; A.value = B.value; B.value = x; run(); });
  $("#dSample").addEventListener("click", function () { A.value = SAMPLE_A; B.value = SAMPLE_B; run(); });
  $("#dClear").addEventListener("click", function () { A.value = ""; B.value = ""; run(); A.focus(); });
  $("#dCopy").addEventListener("click", function () {
    var ops = Diff.text(A.value, B.value, "line", opts()), txt = [];
    ops.forEach(function (o) { o.v.forEach(function (l) { txt.push((o.t === "=" ? "  " : o.t === "-" ? "- " : "+ ") + l); }); });
    if (txt.length) UI.copy(txt.join("\n"));
  });
  [["#dFileA", A], ["#dFileB", B]].forEach(function (p) {
    $(p[0]).addEventListener("change", function () { var f = this.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { p[1].value = String(r.result); run(); }; r.readAsText(f); this.value = ""; });
  });
  if (matchMedia("(max-width: 640px)").matches) { var u = document.querySelector('[data-view="unified"]'); if (u) u.click(); }
  run();
});
