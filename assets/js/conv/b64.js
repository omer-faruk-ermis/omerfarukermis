/* UTF-8 güvenli Base64 / Base64URL. Tarayıcıda ve Node'da (Buffer'sız, saf) çalışır. */
(function (g, f) { var m = f(g); if (typeof module === "object" && module.exports) module.exports = m; else g.B64 = m; })(typeof self !== "undefined" ? self : this, function (g) {
  "use strict";
  var A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var REV = {}; for (var i = 0; i < A.length; i++) REV[A[i]] = i;
  REV["-"] = 62; REV["_"] = 63;

  function utf8(str) { return new TextEncoder().encode(str); }
  function fromBytes(bytes, opts) {
    opts = opts || {};
    var out = "", n = bytes.length, j;
    for (j = 0; j + 2 < n; j += 3) {
      var x = (bytes[j] << 16) | (bytes[j + 1] << 8) | bytes[j + 2];
      out += A[x >> 18 & 63] + A[x >> 12 & 63] + A[x >> 6 & 63] + A[x & 63];
    }
    if (n - j === 1) { var y = bytes[j] << 16; out += A[y >> 18 & 63] + A[y >> 12 & 63] + "=="; }
    else if (n - j === 2) { var z = (bytes[j] << 16) | (bytes[j + 1] << 8); out += A[z >> 18 & 63] + A[z >> 12 & 63] + A[z >> 6 & 63] + "="; }
    if (opts.url) out = out.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    if (opts.wrap) out = out.replace(new RegExp("(.{" + opts.wrap + "})", "g"), "$1\n").replace(/\n$/, "");
    return out;
  }
  function encode(str, opts) { return fromBytes(utf8(str), opts); }

  /* Boşluk, satır sonu, eksik '=' ve URL-safe karakterleri tolere eder; data: URL önekini atar */
  function toBytes(s) {
    s = String(s || "").trim().replace(/^data:[^,]*;base64,/i, "").replace(/[\s]/g, "").replace(/=+$/, "");
    var bad = s.search(/[^A-Za-z0-9+/\-_]/);
    if (bad > -1) { var e = new Error("Geçersiz karakter: “" + s[bad] + "” (" + (bad + 1) + ". karakter)"); e.pos = bad; throw e; }
    if (s.length % 4 === 1) throw new Error("Base64 uzunluğu geçersiz: metin eksik ya da kesilmiş olabilir.");
    var out = new Uint8Array(Math.floor(s.length * 3 / 4)), o = 0, buf = 0, bitsN = 0;
    for (var k = 0; k < s.length; k++) {
      buf = (buf << 6) | REV[s[k]]; bitsN += 6;
      if (bitsN >= 8) { bitsN -= 8; out[o++] = (buf >> bitsN) & 255; }
    }
    return out.subarray(0, o);
  }
  /* UTF-8 değilse ok:false döner (ikili dosya olabilir) */
  function decode(s) {
    var bytes = toBytes(s);
    try { return { ok: true, text: new TextDecoder("utf-8", { fatal: true }).decode(bytes), bytes: bytes }; }
    catch (e) { return { ok: false, text: "", bytes: bytes }; }
  }
  /* İlk baytlardan dosya türü tahmini */
  function sniff(b) {
    var h = function (arr) { for (var q = 0; q < arr.length; q++) if (b[q] !== arr[q]) return false; return true; };
    if (h([0x89, 0x50, 0x4e, 0x47])) return { mime: "image/png", ext: "png" };
    if (h([0xff, 0xd8, 0xff])) return { mime: "image/jpeg", ext: "jpg" };
    if (h([0x47, 0x49, 0x46, 0x38])) return { mime: "image/gif", ext: "gif" };
    if (h([0x52, 0x49, 0x46, 0x46]) && b[8] === 0x57 && b[9] === 0x45) return { mime: "image/webp", ext: "webp" };
    if (h([0x25, 0x50, 0x44, 0x46])) return { mime: "application/pdf", ext: "pdf" };
    if (h([0x50, 0x4b, 0x03, 0x04])) return { mime: "application/zip", ext: "zip" };
    if (h([0x3c, 0x73, 0x76, 0x67]) || h([0x3c, 0x3f, 0x78, 0x6d])) return { mime: "image/svg+xml", ext: "svg" };
    return { mime: "application/octet-stream", ext: "bin" };
  }
  function isLikely(s) { s = String(s || "").trim(); return s.length >= 4 && /^(data:[^,]*;base64,)?[A-Za-z0-9+/\-_\s]+=*$/.test(s); }
  return { encode: encode, decode: decode, fromBytes: fromBytes, toBytes: toBytes, sniff: sniff, isLikely: isLikely };
});
