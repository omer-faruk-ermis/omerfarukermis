/* UUID v4 / v7 üretimi ve çözümleme. Node'da da çalışır (globalThis.crypto). */
(function (g, f) { var m = f(g); if (typeof module === "object" && module.exports) module.exports = m; else g.Uuid = m; })(typeof self !== "undefined" ? self : this, function (g) {
  "use strict";
  var C = (typeof globalThis !== "undefined" && globalThis.crypto) || g.crypto;
  function rand(n) { var b = new Uint8Array(n); C.getRandomValues(b); return b; }
  function hex(b) { var s = ""; for (var i = 0; i < b.length; i++) s += (b[i] < 16 ? "0" : "") + b[i].toString(16); return s; }
  function fmt(h) { return h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) + "-" + h.slice(16, 20) + "-" + h.slice(20); }

  function v4() {
    if (C.randomUUID) return C.randomUUID();
    var b = rand(16); b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80; return fmt(hex(b));
  }
  /* RFC 9562 v7: 48 bit Unix ms zaman damgası + rastgele. Aynı ms içinde sıralı kalması için rand_a sayaç gibi artar. */
  var lastMs = -1, seq = 0;
  function v7(now) {
    var ms = now == null ? Date.now() : now, b = rand(16);
    if (ms === lastMs) { seq = (seq + 1) & 0xfff; } else { seq = ((b[6] & 0x0f) << 8 | b[7]) & 0x7ff; lastMs = ms; }
    var t = ms;
    for (var i = 5; i >= 0; i--) { b[i] = t % 256; t = Math.floor(t / 256); }
    b[6] = 0x70 | (seq >> 8); b[7] = seq & 0xff;
    b[8] = (b[8] & 0x3f) | 0x80;
    return fmt(hex(b));
  }
  var NIL = "00000000-0000-0000-0000-000000000000";
  var RE = /^\{?([0-9a-f]{8})-?([0-9a-f]{4})-?([0-9a-f]{4})-?([0-9a-f]{4})-?([0-9a-f]{12})\}?$/i;
  function parse(s) {
    var m = RE.exec(String(s || "").trim().replace(/^urn:uuid:/i, ""));
    if (!m) return { valid: false };
    var h = m.slice(1).join("").toLowerCase(), ver = parseInt(h[12], 16), vn = parseInt(h[16], 16);
    var variant = vn >> 3 === 0 ? "NCS (eski)" : vn >> 2 === 2 ? "RFC 9562 / 4122" : vn >> 1 === 6 ? "Microsoft (eski)" : "Gelecek için ayrılmış";
    var r = { valid: true, uuid: fmt(h), version: ver, variant: variant, nil: h === NIL.replace(/-/g, ""), max: h === "ffffffffffffffffffffffffffffffff" };
    if (ver === 7) r.time = new Date(parseInt(h.slice(0, 12), 16));
    if (ver === 1) {
      var ts = BigInt("0x" + h.slice(13, 16) + h.slice(8, 12) + h.slice(0, 8));
      r.time = new Date(Number((ts - 122192928000000000n) / 10000n));
    }
    return r;
  }
  function style(u, o) {
    o = o || {};
    if (o.upper) u = u.toUpperCase();
    if (o.noDash) u = u.replace(/-/g, "");
    if (o.braces) u = "{" + u + "}";
    if (o.quotes) u = '"' + u + '"';
    return u;
  }
  return { v4: v4, v7: v7, parse: parse, style: style, NIL: NIL };
});
