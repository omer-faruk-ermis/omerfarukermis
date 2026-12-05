/* Myers O(ND) fark algoritması + satır/kelime/karakter ayrıştırma. Bağımlılık yok, Node'da da çalışır.
   diff(a, b) -> [{t:"=",v:[...]}, {t:"-",v:[...]}, {t:"+",v:[...]}] (ardışık aynı türler birleşik) */
(function (g, f) { var m = f(); if (typeof module === "object" && module.exports) module.exports = m; else g.Diff = m; })(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var MAX_D = 6000;

  function diff(a, b, eq) {
    eq = eq || function (x, y) { return x === y; };
    var start = 0, endA = a.length, endB = b.length;
    while (start < endA && start < endB && eq(a[start], b[start])) start++;
    while (endA > start && endB > start && eq(a[endA - 1], b[endB - 1])) { endA--; endB--; }
    var mid = core(a.slice(start, endA), b.slice(start, endB), eq);
    var ops = [];
    if (start) ops.push({ t: "=", v: a.slice(0, start) });
    ops = ops.concat(mid);
    if (endA < a.length) ops.push({ t: "=", v: a.slice(endA) });
    return merge(ops);
  }

  function core(a, b, eq) {
    var n = a.length, m = b.length;
    if (!n && !m) return [];
    if (!n) return [{ t: "+", v: b }];
    if (!m) return [{ t: "-", v: a }];
    var max = n + m, off = max, v = new Int32Array(2 * max + 2), trace = [], d, k, x, y, found = false;
    var limit = Math.min(max, MAX_D);
    for (d = 0; d <= limit; d++) {
      trace.push(v.slice(off - d, off + d + 2));
      for (k = -d; k <= d; k += 2) {
        if (k === -d || (k !== d && v[off + k - 1] < v[off + k + 1])) x = v[off + k + 1];
        else x = v[off + k - 1] + 1;
        y = x - k;
        while (x < n && y < m && eq(a[x], b[y])) { x++; y++; }
        v[off + k] = x;
        if (x >= n && y >= m) { found = true; break; }
      }
      if (found) break;
    }
    if (!found) return [{ t: "-", v: a }, { t: "+", v: b }]; /* çok farklı: blok olarak değiştir */
    /* geri izleme */
    var ops = [];
    x = n; y = m;
    for (; d > 0; d--) {
      var vv = trace[d], base = -d; /* vv[i] = v[k] için i = k - (-d) ... trace[d] = v[off-d .. off+d+1] */
      var get = function (kk) { return vv[kk - base]; };
      k = x - y;
      var prevK = (k === -d || (k !== d && get(k - 1) < get(k + 1))) ? k + 1 : k - 1;
      var prevX = get(prevK), prevY = prevX - prevK;
      while (x > prevX && y > prevY) { ops.push({ t: "=", v: [a[x - 1]] }); x--; y--; }
      if (x === prevX) ops.push({ t: "+", v: [b[y - 1]] }); else ops.push({ t: "-", v: [a[x - 1]] });
      x = prevX; y = prevY;
    }
    while (x > 0 && y > 0) { ops.push({ t: "=", v: [a[x - 1]] }); x--; y--; }
    return ops.reverse();
  }

  function merge(ops) {
    var out = [];
    ops.forEach(function (o) {
      if (!o.v.length) return;
      var last = out[out.length - 1];
      if (last && last.t === o.t) last.v = last.v.concat(o.v);
      else out.push({ t: o.t, v: o.v.slice() });
    });
    /* aynı bloktaki silme+ekleme sırasını sabitle: önce -, sonra + */
    for (var i = 0; i < out.length - 1; i++) {
      if (out[i].t === "+" && out[i + 1].t === "-") { var tmp = out[i]; out[i] = out[i + 1]; out[i + 1] = tmp; }
    }
    return out;
  }

  function lines(s) { s = String(s).replace(/\r\n?/g, "\n"); if (s === "") return []; return s.split("\n"); }
  /* kelime + boşluk + noktalama ayrı belirteç; Türkçe harfler dahil */
  function words(s) { return String(s).match(/\s+|[\p{L}\p{N}_'’-]+|[^\s\p{L}\p{N}_]/gu) || []; }
  function chars(s) { return Array.from(String(s)); }

  function normalizer(o) {
    o = o || {};
    return function (x) {
      if (o.ignoreCase) x = x.toLocaleLowerCase("tr");
      if (o.ignoreSpace) x = x.replace(/\s+/g, " ").trim();
      return x;
    };
  }
  /* Metin karşılaştırma (mode: line|word|char) */
  function text(a, b, mode, o) {
    var tok = mode === "word" ? words : mode === "char" ? chars : lines;
    var A = tok(a), B = tok(b), nrm = normalizer(o);
    var nA = A.map(nrm), nB = B.map(nrm);
    /* normalize edilmiş dizilerde fark al, orijinal belirteçleri döndür */
    var idx = diff(nA.map(function (_, i) { return i; }), nB.map(function (_, i) { return i; }), function (i, j) { return nA[i] === nB[j]; });
    var ia = 0, ib = 0;
    return idx.map(function (op) {
      var vals;
      if (op.t === "=") { vals = { a: A.slice(ia, ia + op.v.length), b: B.slice(ib, ib + op.v.length) }; ia += op.v.length; ib += op.v.length; return { t: "=", v: vals.b, a: vals.a }; }
      if (op.t === "-") { vals = A.slice(ia, ia + op.v.length); ia += op.v.length; return { t: "-", v: vals }; }
      vals = B.slice(ib, ib + op.v.length); ib += op.v.length; return { t: "+", v: vals };
    });
  }
  function stats(ops, mode) {
    var add = 0, del = 0, same = 0;
    var count = function (v) { return mode === "word" ? v.filter(function (w) { return /\S/.test(w); }).length : v.length; };
    ops.forEach(function (o) { var c = count(o.v); if (o.t === "+") add += c; else if (o.t === "-") del += c; else same += c; });
    var total = same * 2 + add + del;
    return { added: add, removed: del, same: same, similarity: total ? Math.round(same * 2 / total * 1000) / 10 : 100 };
  }
  return { diff: diff, text: text, stats: stats, lines: lines, words: words, chars: chars };
});
