/* İnternet hız testi: Cloudflare'in açık hız testi uç noktaları (speed.cloudflare.com/__down, __up).
   Ping/jitter: ardışık 0 baytlık istekler; indirme: paralel akışlar, canlı bayt sayımı; yükleme: XHR upload ilerlemesi. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$;
  var BASE = "https://speed.cloudflare.com";
  var DUR = 8000, WARM = 1500;
  var st = $("#st"), go = $("#go"), stopB = $("#stop"), num = $("#gNum"), phaseEl = $("#gPhase"), arc = $("#gArc"), spark = $("#spark");
  var running = false, aborters = [], samples = [];
  var ARC_LEN = arc.getTotalLength ? arc.getTotalLength() : 400;
  arc.style.strokeDasharray = ARC_LEN; arc.style.strokeDashoffset = ARC_LEN;
  /* ölçek etiketleri (logaritmik) */
  $("#gTicks").innerHTML = [0, 5, 10, 25, 50, 100, 250, 500, 1000].map(function (v) {
    var p = Math.log10(1 + v) / Math.log10(1001), a = (135 + p * 270) * Math.PI / 180;
    return '<text x="' + (100 + 64 * Math.cos(a)).toFixed(1) + '" y="' + (100 + 64 * Math.sin(a) + 3).toFixed(1) + '" text-anchor="middle">' + (v >= 1000 ? "1G" : v) + "</text>";
  }).join("");
  try { performance.clearResourceTimings(); performance.setResourceTimingBufferSize(500); } catch (e) {}

  function gauge(mbps) {
    var p = Math.min(1, Math.log10(1 + Math.max(0, mbps)) / Math.log10(1001));
    arc.style.strokeDashoffset = (ARC_LEN * (1 - p)).toFixed(1);
    num.textContent = mbps >= 100 ? UI.fmt(mbps, 0) : UI.fmt(mbps, 1);
  }
  function setPhase(t, cls) { phaseEl.textContent = t; $("#gauge").dataset.phase = cls || ""; }
  function drawSpark() {
    var f = MT.fit(spark), g = f.g, w = f.w, h = f.h, c = MT.colors();
    g.clearRect(0, 0, w, h);
    if (samples.length < 2) return;
    var max = Math.max.apply(null, samples) * 1.15 || 1, n = samples.length;
    g.beginPath();
    samples.forEach(function (v, i) { var x = i / (n - 1) * w, y = h - v / max * (h - 4) - 2; if (i) g.lineTo(x, y); else g.moveTo(x, y); });
    g.strokeStyle = c.accent; g.lineWidth = 2; g.stroke();
    g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.globalAlpha = .15; g.fillStyle = c.accent; g.fill(); g.globalAlpha = 1;
  }
  function q(n) { return BASE + "/__down?bytes=" + n + "&r=" + Math.random().toString(36).slice(2); }
  function signal() { var a = new AbortController(); aborters.push(a); return a.signal; }
  function median(a) { var s = a.slice().sort(function (x, y) { return x - y; }); var m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }

  /* ---- ping ---- */
  function ping() {
    setPhase("Ping ölçülüyor", "ping");
    var rtts = [], meta = null, i = 0;
    return new Promise(function (res, rej) {
      (function next() {
        if (!running) return rej(new Error("stop"));
        if (i >= 14) return res({ rtts: rtts.slice(2), meta: meta });
        var url = q(0), t0 = performance.now();
        fetch(url, { cache: "no-store", signal: signal() }).then(function (r) {
          if (!meta) meta = { colo: r.headers.get("cf-meta-colo"), city: r.headers.get("cf-meta-city"), country: r.headers.get("cf-meta-country"), asn: r.headers.get("cf-meta-asn") };
          return r.arrayBuffer();
        }).then(function () {
          var t1 = performance.now(), rt = t1 - t0;
          var e = performance.getEntriesByName(url)[0];
          if (e && e.responseStart && e.requestStart) {
            rt = e.responseStart - e.requestStart;
            /* sunucunun işlem süresini (Server-Timing) çıkar: kalan, ağ gecikmesidir */
            var srv = 0; (e.serverTiming || []).forEach(function (s) { if (s.name !== "cfL4" && s.duration > 0) srv += s.duration; });
            if (srv && rt - srv > 1) rt -= srv;
          }
          rtts.push(rt); i++;
          $("#rPing").textContent = UI.fmt(median(rtts.slice(Math.min(2, rtts.length - 1))), 0);
          next();
        }).catch(rej);
      })();
    });
  }

  /* ---- indirme ---- */
  function download() {
    setPhase("İndirme", "down"); samples = [];
    var t0 = performance.now(), bytes = 0, warmBytes = 0, done = false, lastB = 0, lastT = t0;
    return new Promise(function (res, rej) {
      var size = 1e6, live = 0;
      function stream() {
        if (done) return;
        live++;
        var started = performance.now(), sz = size;
        fetch(q(sz), { cache: "no-store", signal: signal() }).then(function (r) {
          var rd = r.body.getReader();
          return (function pump() {
            return rd.read().then(function (x) {
              if (x.done) return;
              bytes += x.value.length;
              if (done) { rd.cancel().catch(function () {}); return; }
              return pump();
            });
          })();
        }).then(function () {
          live--;
          if (performance.now() - started < 1500 && size < 50e6) size = Math.min(50e6, size * 2);
          stream();
        }).catch(function (e) { live--; if (!done) { done = true; rej(e); } });
      }
      for (var k = 0; k < 4; k++) stream();
      var tick = setInterval(function () {
        var now = performance.now(), el = now - t0; if (now - lastT < 120) return;
        if (!running) { clearInterval(tick); done = true; return rej(new Error("stop")); }
        var inst = (bytes - lastB) * 8 / ((now - lastT) / 1000) / 1e6; lastB = bytes; lastT = now;
        samples.push(inst); drawSpark();
        if (el < WARM + 400) { if (el < WARM) warmBytes = bytes; gauge(inst); return; }
        var avg = (bytes - warmBytes) * 8 / ((el - WARM) / 1000) / 1e6;
        gauge(avg); $("#rDown").textContent = UI.fmt(avg, 1);
        if (el >= DUR || bytes > 400e6) { clearInterval(tick); done = true; abortAll(); res({ mbps: avg, bytes: bytes }); }
      }, 250);
    });
  }

  /* ---- yükleme ---- */
  function upload() {
    setPhase("Yükleme", "up"); samples = [];
    var t0 = performance.now(), sent = 0, warm = 0, done = false, lastB = 0, lastT = t0, xhrs = [];
    var rnd = new Uint8Array(65536); try { crypto.getRandomValues(rnd); } catch (e) {}
    function blob(n) { var parts = []; for (var i = 0; i < n; i += 65536) parts.push(rnd); return new Blob(parts, { type: "application/octet-stream" }); }
    return new Promise(function (res, rej) {
      var size = 256e3;
      function send() {
        if (done) return;
        var x = new XMLHttpRequest(), prev = 0, started = performance.now(), b = blob(size);
        xhrs.push(x);
        x.open("POST", BASE + "/__up?r=" + Math.random().toString(36).slice(2));
        x.upload.onprogress = function (e) { sent += e.loaded - prev; prev = e.loaded; };
        x.onload = function () { sent += b.size - prev; prev = b.size; if (performance.now() - started < 1500 && size < 16e6) size = Math.min(16e6, size * 2); send(); };
        x.onerror = function () { if (!done) { done = true; rej(new Error("upload")); } };
        x.send(b);
      }
      for (var k = 0; k < 3; k++) send();
      var tick = setInterval(function () {
        var now = performance.now(), el = now - t0; if (now - lastT < 120) return;
        if (!running) { clearInterval(tick); done = true; xhrs.forEach(function (x) { x.abort(); }); return rej(new Error("stop")); }
        var inst = (sent - lastB) * 8 / ((now - lastT) / 1000) / 1e6; lastB = sent; lastT = now;
        samples.push(Math.max(0, inst)); drawSpark();
        if (el < WARM + 400) { if (el < WARM) warm = sent; gauge(Math.max(0, inst)); return; }
        var avg = (sent - warm) * 8 / ((el - WARM) / 1000) / 1e6;
        gauge(avg); $("#rUp").textContent = UI.fmt(avg, 1);
        if (el >= DUR || sent > 150e6) { clearInterval(tick); done = true; xhrs.forEach(function (x) { x.abort(); }); res({ mbps: avg, bytes: sent }); }
      }, 250);
    });
  }
  var COLO = { IST: "İstanbul", ESB: "Ankara", ADB: "İzmir", AMS: "Amsterdam", FRA: "Frankfurt", SOF: "Sofya", OTP: "Bükreş", VIE: "Viyana", ATH: "Atina", BUD: "Budapeşte", WAW: "Varşova", PRG: "Prag", MXP: "Milano", MRS: "Marsilya", CDG: "Paris", LHR: "Londra", TBS: "Tiflis", DUS: "Düsseldorf", HAM: "Hamburg", MUC: "Münih", BEG: "Belgrad", SKG: "Selanik", KBP: "Kiev", BAH: "Bahreyn", DXB: "Dubai", TLV: "Tel Aviv" };
  function trace() {
    fetch(BASE + "/cdn-cgi/trace", { cache: "no-store" }).then(function (r) { return r.text(); }).then(function (t) {
      var m = {}; t.split("\n").forEach(function (l) { var i = l.indexOf("="); if (i > 0) m[l.slice(0, i)] = l.slice(i + 1); });
      if (m.colo) $("#srv").textContent = "Test sunucusu: Cloudflare " + (COLO[m.colo] ? COLO[m.colo] + " (" + m.colo + ")" : m.colo) + ".";
    }).catch(function () {});
  }
  function abortAll() { aborters.forEach(function (a) { try { a.abort(); } catch (e) {} }); aborters = []; }

  function verdict(d, u, p) {
    var list = [
      [d >= 100 && u >= 20, "Çok hızlı", "4K yayın, büyük oyun indirmeleri ve evde aynı anda birçok kişinin görüntülü görüşmesi rahat."],
      [d >= 25 && u >= 5, "Hızlı", "4K video, online oyun ve görüntülü görüşme için yeterli."],
      [d >= 10 && u >= 2, "Orta", "HD video ve görüntülü görüşme olur; birkaç kişi aynı anda kullanınca yavaşlayabilir."],
      [true, "Yavaş", "Video takılabilir, görüntülü görüşmede kalite düşer. Modemi yeniden başlat, kabloyla tekrar dene."]
    ].filter(function (x) { return x[0]; })[0];
    var el = $("#verdict");
    el.hidden = false;
    el.innerHTML = "<b>" + list[1] + "</b><span>" + list[2] + (p > 80 ? " Ping yüksek (" + Math.round(p) + " ms): rekabetçi oyunlarda gecikme hissedilir." : "") + "</span>";
  }
  function history(add) {
    var h = [];
    try { h = JSON.parse(localStorage.getItem("speed-hist") || "[]"); } catch (e) {}
    if (add) { h.unshift(add); h = h.slice(0, 6); try { localStorage.setItem("speed-hist", JSON.stringify(h)); } catch (e) {} }
    $("#histWrap").hidden = !h.length;
    $("#hist").innerHTML = h.map(function (x) {
      return "<tr><td>" + new Date(x.t).toLocaleString("tr-TR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) + "</td><td>" + UI.fmt(x.d, 1) + "</td><td>" + UI.fmt(x.u, 1) + "</td><td>" + Math.round(x.p) + "</td></tr>";
    }).join("");
  }
  history();

  function reset() { ["rPing", "rJit", "rDown", "rUp"].forEach(function (k) { $("#" + k).textContent = "—"; }); gauge(0); samples = []; drawSpark(); $("#verdict").hidden = true; }
  go.addEventListener("click", function () {
    if (running) return;
    if (!window.fetch || !window.ReadableStream) { MT.state(st, { type: "error", title: "Tarayıcın çok eski", html: "Hız testi için güncel bir tarayıcı gerekiyor." }); return; }
    MT.state(st, null); reset(); running = true;
    go.hidden = true; stopB.hidden = false; $("#share").hidden = true;
    var R = {};
    trace();
    ping().then(function (p) {
      R.p = median(p.rtts);
      var j = 0; for (var i = 1; i < p.rtts.length; i++) j += Math.abs(p.rtts[i] - p.rtts[i - 1]);
      R.j = j / Math.max(1, p.rtts.length - 1);
      $("#rPing").textContent = UI.fmt(R.p, 0); $("#rJit").textContent = UI.fmt(R.j, 1);
      return download();
    }).then(function (d) { R.d = d.mbps; R.db = d.bytes; abortAll(); return upload(); })
      .then(function (u) {
        R.u = u.mbps; R.ub = u.bytes;
        running = false; setPhase("Test tamamlandı", "done"); gauge(R.d); num.textContent = UI.fmt(R.d, R.d >= 100 ? 0 : 1);
        $("#rDown").textContent = UI.fmt(R.d, 1); $("#rUp").textContent = UI.fmt(R.u, 1);
        $("#used").textContent = "Bu test yaklaşık " + UI.bytes(R.db + R.ub) + " veri kullandı.";
        verdict(R.d, R.u, R.p);
        history({ t: Date.now(), d: R.d, u: R.u, p: R.p });
        $("#share").hidden = false; $("#share").dataset.txt = "İnternet hız testi: İndirme " + UI.fmt(R.d, 1) + " Mbps, Yükleme " + UI.fmt(R.u, 1) + " Mbps, Ping " + Math.round(R.p) + " ms — omerfarukermis.com/internet-hiz-testi/";
        UI.done("Hız testi bitti");
        UI.track("tool_use", { tool: "internet-hiz-testi", down: Math.round(R.d), up: Math.round(R.u) });
      }).catch(function (e) {
        var stopped = !running || (e && e.message === "stop") || (e && e.name === "AbortError" && !running);
        running = false; abortAll();
        if (stopped) { setPhase("Durduruldu", ""); }
        else {
          setPhase("Hata", "");
          MT.state(st, { type: "error", title: "Test sunucusuna bağlanılamadı", html: "İnternet bağlantını kontrol et. Kurumsal ağlar, okul ağları ya da reklam engelleyiciler speed.cloudflare.com adresini engelliyor olabilir.", action: { label: "Tekrar dene", fn: function () { go.click(); } } });
        }
      }).then(function () { go.hidden = false; stopB.hidden = true; go.querySelector("span").textContent = "Tekrar test et"; });
  });
  stopB.addEventListener("click", function () { running = false; abortAll(); });
  $("#share").addEventListener("click", function () { UI.copy(this.dataset.txt); });
  window.addEventListener("resize", drawSpark);
  if (navigator.connection && /cellular/.test(navigator.connection.type || "")) MT.state(st, { type: "warn", title: "Mobil veridesin", html: "Hızlı bir bağlantıda test 100-300 MB veri harcayabilir. Kotan sınırlıysa Wi-Fi'ye bağlanıp test et." });
});
