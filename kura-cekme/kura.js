/* Kura çekme — saf fonksiyonlar (tarayıcı + Node).
   Rastgelelik dışarıdan verilir: R = {shuffle, sample} (crypto tabanlı, rastgele.js). */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Kura = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function lowerTR(s) { return String(s).toLocaleLowerCase("tr-TR"); }

  /* Düz liste: satır, sekme ya da (tek satırsa) virgülle ayrılmış isimler */
  function parseList(text, dedupe) {
    var t = String(text || "");
    var items = t.split(/\r?\n|\t|;/).map(function (s) { return s.replace(/^\s*(?:\d+[.)-]\s+|[-•*]\s+)/, "").trim(); }).filter(Boolean);
    if (items.length === 1 && items[0].indexOf(",") > -1) items = items[0].split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    if (!dedupe) return items;
    var seen = new Set();
    return items.filter(function (s) { var k = lowerTR(s).replace(/\s+/g, " "); if (seen.has(k)) return false; seen.add(k); return true; });
  }

  /* ---------- Instagram yorumları ---------- */
  var USER = /^@?([a-z0-9._]{1,30})$/i;
  var USER_TIME = /^@?([a-z0-9._]{1,30})\s+(?:\d{1,3}\s?(?:sn|s|dk|dak|m|sa|h|g|d|gün|hf|hafta|w|ay|mo|y|yıl)\.?)(?:\s.*)?$/i;
  var USER_SEP = /^@?([a-z0-9._]{1,30})\s*[:：]\s*(.+)$/i;
  var TIME = /^(?:\d{1,3}\s?(?:sn|s|dk|dak|m|min|sa|saat|h|g|d|gün|hf|hafta|w|ay|mo|y|yıl)\.?(?:\s?önce)?|şimdi|now|just now)$/i;
  var NOISE = /^(?:yanıtla|cevapla|reply|beğen|like|beğenme|gizle|hide|sabitlendi|pinned|düzenlendi|edited|doğrulanmış|verified|takip et|follow|following|takiptesin|çeviriyi gör|see translation|yazar|author|creator|·|•|—+|-+|\d+\s*(?:beğenme|beğeni|like|likes|yanıt|reply|replies)|(?:yanıtları|diğer yanıtları|view|hide|yanıtı)\b.*|(?:—|-)+\s*.*yanıt.*|.*\byanıtı gör.*|profil resmi.*|.*'?in profil resmi|.*profile picture)$/i;

  function isUser(s) { var m = USER.exec(s); return m && /[a-z]/i.test(m[1]) && !/\.$/.test(m[1]) ? m[1] : null; }

  /* text → [{user, comment, mentions:[...]}] */
  function parseInstagram(text) {
    var lines = String(text || "").split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean)
      .filter(function (s) { return !NOISE.test(s) && !TIME.test(s); });
    var out = [];
    /* yalnız kullanıcı adlarından oluşan liste */
    if (lines.length && lines.every(function (l) { return isUser(l); })) {
      return lines.map(function (l) { return { user: lowerTR(isUser(l)), comment: "", mentions: [] }; });
    }
    var cur = null;
    lines.forEach(function (l) {
      var m;
      if ((m = USER_SEP.exec(l)) && isUser(m[1])) { cur = { user: m[1], comment: m[2] }; out.push(cur); cur = { done: true }; return; }
      var u = isUser(l);
      if (!u && (m = USER_TIME.exec(l)) && isUser(m[1])) u = m[1];
      if (u && (!cur || cur.done || cur.comment !== "")) { cur = { user: u, comment: "" }; out.push(cur); return; }
      if (cur && !cur.done) cur.comment = cur.comment ? cur.comment + " " + l : l;
    });
    return out.filter(function (c) { return c.user; }).map(function (c) {
      var user = lowerTR(c.user);
      var men = (c.comment.match(/@[a-z0-9._]{1,30}/gi) || []).map(function (x) { return lowerTR(x.slice(1)).replace(/\.+$/, ""); })
        .filter(function (x, i, a) { return x !== user && a.indexOf(x) === i; });
      return { user: user, comment: c.comment, mentions: men };
    });
  }

  /* opts: {unique:true, minMentions:0, keyword:"", exclude:"hesap1, hesap2"} → {entries:[user...], comments, users, eligible} */
  function eligible(comments, opts) {
    opts = opts || {};
    var ex = String(opts.exclude || "").split(/[\s,;]+/).map(function (s) { return lowerTR(s.replace(/^@/, "")); }).filter(Boolean);
    var kw = lowerTR(String(opts.keyword || "").trim());
    var min = Math.max(0, opts.minMentions | 0);
    var users = new Set(comments.map(function (c) { return c.user; }));
    var ok = comments.filter(function (c) {
      if (ex.indexOf(c.user) > -1) return false;
      if (c.mentions.length < min) return false;
      if (kw && lowerTR(c.comment).indexOf(kw) < 0) return false;
      return true;
    });
    var entries = ok.map(function (c) { return "@" + c.user; });
    if (opts.unique !== false) entries = entries.filter(function (u, i, a) { return a.indexOf(u) === i; });
    return { entries: entries, comments: comments.length, users: users.size, eligible: entries.length };
  }

  /* N kazanan + M yedek, tekrarsız */
  function draw(list, winners, backups, R) {
    var n = Math.min(list.length, Math.max(0, winners | 0) + Math.max(0, backups | 0));
    var picked = R.sample(list, n);
    return { winners: picked.slice(0, winners), backups: picked.slice(winners) };
  }

  /* takımlar: by="count" → k takım, by="size" → takım başına k kişi. Dengeli: farklar en fazla 1 */
  function teams(list, k, by, R) {
    var n = list.length; k = Math.max(1, k | 0);
    var count = by === "size" ? Math.max(1, Math.ceil(n / k)) : Math.min(k, Math.max(1, n));
    var sh = R.shuffle(list), out = [];
    for (var i = 0; i < count; i++) out.push([]);
    sh.forEach(function (x, i) { out[i % count].push(x); });
    return out;
  }

  return { parseList: parseList, parseInstagram: parseInstagram, eligible: eligible, draw: draw, teams: teams };
});
