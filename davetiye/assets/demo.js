/* Dijital davetiye — örnek davetiyelerin ortak motoru.
   Her örnek sayfa kendi tasarımını taşır; bu dosya yalnız davranışı verir:
   zarf/açılış, müzik (tarayıcıda üretilen telifsiz melodi), geri sayım, takvime ekle (.ics + Google),
   paylaş, LCV (WhatsApp mesajı), galeri lightbox, kaydırma animasyonu, "örnek davetiye" şeridi, ?embed=1 vitrin modu.
   Olaylar: açılış başlarken window "dv:opening", bitince "dv:open". Müzik düğmesinde data-label-on / data-label-off ile özel etiket.
   Yükleme sırası: site-config.js -> demo.js -> core.js (hepsi defer). */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var cfgEl = doc.getElementById("davet");
  var C = {};
  try { C = JSON.parse(cfgEl ? cfgEl.textContent : "{}"); } catch (e) {}
  var params = new URLSearchParams(location.search);
  var EMBED = params.get("embed") === "1";
  var SHOT = params.get("ac") === "1"; /* ekran görüntüsü / doğrudan açık */
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  /* Kişisel önizleme: ?p=1&a=..&b=..&t=..&m=..&adr=..&msg=..&ev=.. ya da üst sayfadan postMessage (bkz. bölüm 11) */
  var PV = params.get("p") === "1";
  var INFRAME = window.parent !== window;
  var pageUrl = location.origin + location.pathname;
  var pvUrl = function () { var q = new URLSearchParams(location.search); q.delete("embed"); q.delete("ac"); return location.origin + location.pathname + "?" + q.toString(); };
  if (PV) { pageUrl = pvUrl(); root.classList.add("is-pv"); }
  function wa(msg) { return window.UI ? UI.wa(msg) : "https://wa.me/905535846263?text=" + encodeURIComponent(msg); }
  function toast(msg) {
    if (window.UI) return UI.toast(msg);
    var t = doc.createElement("div"); t.className = "dv-toast"; t.textContent = msg; doc.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2400);
  }
  if (EMBED) root.classList.add("is-embed");

  /* ---------- 1) "Bu bir örnek" şeridi ---------- */
  var themeName = C.theme || "Bu tema";
  var themeMsg = C.barMsg || ("Merhaba Ömer, \"" + themeName + "\" temasını (" + (C.type || "davetiye") + ") kendi davetiyem için istiyorum.");
  var hideBar = EMBED || PV; try { hideBar = hideBar || sessionStorage.getItem("dv-bar-off") === "1"; } catch (e) {}
  if (!hideBar) {
    var bar = doc.createElement("aside");
    bar.className = "dv-bar";
    bar.setAttribute("aria-label", "Örnek davetiye bilgisi");
    bar.innerHTML =
      '<span class="dv-bar-txt"><b>' + (C.barTitle || "Bu bir örnek davetiyedir") + '</b><span class="dv-bar-sep"> · </span><span class="dv-bar-sub">' + (C.barSub || "İsimler ve mekân temsilidir") + '</span></span>' +
      '<a class="dv-bar-cta" data-wa="' + themeMsg.replace(/"/g, "&quot;") + '" href="' + wa(themeMsg) + '" target="_blank" rel="noopener">' + (C.barCta || "Bu temayı istiyorum") + '</a>' +
      '<a class="dv-bar-link" href="/davetiye/">Paketler</a>' +
      '<button class="dv-bar-x" type="button" aria-label="Şeridi kapat">&times;</button>';
    /* ilk ekrandaki tarih/isim kartını kapatmasın: ilk ekran kaydırılınca ya da açılıştan 4 sn sonra görünür */
    bar.classList.add("is-wait");
    doc.body.appendChild(bar);
    var barShow = function () {
      if (!bar.classList.contains("is-wait")) return;
      bar.classList.remove("is-wait"); window.removeEventListener("scroll", barScroll);
    };
    var barScroll = function () { if (window.pageYOffset > innerHeight * .6) barShow(); };
    window.addEventListener("scroll", barScroll, { passive: true });
    var barLater = function () { setTimeout(barShow, 4000); };
    if (doc.querySelector("[data-splash]") && !SHOT) window.addEventListener("dv:open", barLater); else barLater();
    bar.querySelector(".dv-bar-x").addEventListener("click", function () {
      bar.classList.add("is-off");
      try { sessionStorage.setItem("dv-bar-off", "1"); } catch (e) {}
      setTimeout(function () { bar.remove(); }, 400);
    });
  }

  /* ---------- 2) Müzik: tarayıcıda üretilen, telifsiz kutu müziği ---------- */
  var Music = (function () {
    var ctx, master, bus, playing = false, timer = null, step = 0, nextT = 0, P;
    var PRESETS = {
      piyano:  { bpm: 70, root: 57, scale: [0, 2, 3, 5, 7, 8, 10], prog: [[0, 2, 4], [5, 7, 9], [2, 4, 6], [6, 8, 10]], pat: [0, null, 2, null, 1, null, 3, 2], voice: "piano", vol: .22 },
      kutu:    { bpm: 92, root: 72, scale: [0, 2, 4, 5, 7, 9, 11], prog: [[0, 2, 4], [5, 7, 9], [3, 5, 7], [4, 6, 8]], pat: [0, 1, 2, 3, 2, 1, 2, 1], voice: "box", vol: .16 },
      vals:    { bpm: 132, root: 61, scale: [0, 2, 4, 5, 7, 9, 11], prog: [[0, 2, 4], [3, 5, 7], [5, 7, 9], [4, 6, 8]], pat: [null, 1, 2, 3, 2, 1], voice: "celesta", vol: .16, bass: true },
      pizz:    { bpm: 116, root: 65, scale: [0, 2, 4, 5, 7, 9, 11], prog: [[0, 2, 4], [4, 6, 8], [5, 7, 9], [3, 5, 7]], pat: [0, 2, 1, 3, 2, 1, 0, 2], voice: "pluck", vol: .17, bass: true },
      hicaz:   { bpm: 84, root: 50, scale: [0, 1, 4, 5, 7, 8, 10], melody: [0, 1, 2, 3, 4, null, 3, 2, 3, 2, 1, null, 0, 1, 2, 1, 0, null, null, null, 4, 5, 4, 3, 2, 3, 2, 1, 0, null, null, null], drone: [-12, -5], voice: "ud", vol: .2 },
      bayram:  { bpm: 104, root: 67, scale: [0, 2, 4, 5, 7, 9, 11], prog: [[0, 2, 4], [3, 5, 7], [4, 6, 8], [0, 2, 4]], pat: [0, 2, 3, 2, 1, 2, 3, 4], voice: "pluck", vol: .16, bass: true },
      parti:   { bpm: 126, root: 60, scale: [0, 2, 4, 7, 9], prog: [[0, 1, 2], [3, 4, 5], [1, 2, 3], [2, 3, 4]], pat: [0, 2, null, 1, 3, null, 2, 4], voice: "chip", vol: .1, bass: true },
      ambient: { bpm: 96, root: 57, scale: [0, 2, 3, 5, 7, 8, 10], prog: [[0, 2, 4, 6], [5, 7, 9, 11], [3, 5, 7, 9], [4, 6, 8, 10]], pat: [0, 1, 2, 3, 1, 2, 3, 2], voice: "pulse", vol: .12, pad: true },
      /* 2. dalga temaları */
      nihavent: { bpm: 76, root: 50, scale: [0, 2, 3, 5, 7, 8, 11], melody: [4, null, 3, 2, 3, null, 2, 1, 0, null, null, null, 1, 2, 3, 4, 5, null, 4, 3, 2, null, null, null, 4, 5, 6, 7, 6, 5, 4, null, 3, 2, 1, null, 2, 1, 0, null, null, null], drone: [-12, -5], voice: "ud", vol: .17 },
      ninni:   { bpm: 80, root: 72, scale: [0, 2, 4, 5, 7, 9, 11], prog: [[0, 2, 4], [3, 5, 7], [4, 6, 8], [0, 2, 4]], pat: [0, 2, 1, 3, 2, 1], voice: "box", vol: .13 },
      huzur:   { bpm: 44, root: 50, scale: [0, 2, 3, 5, 7, 9, 10], prog: [[0, 2, 4], [3, 5, 7], [5, 7, 9], [4, 6, 8]], pat: [0, null, null, null, 2, null, null, null], voice: "celesta", vol: .08, pad: true },
      enerji:  { bpm: 128, root: 62, scale: [0, 2, 4, 7, 9], prog: [[0, 1, 2], [3, 4, 5], [2, 3, 4], [1, 2, 3]], pat: [0, 2, 1, 3, 0, 2, 4, 2], voice: "pluck", vol: .14, bass: true, beat: true },
      gitar:   { bpm: 100, root: 55, scale: [0, 2, 4, 5, 7, 9, 11], prog: [[0, 2, 4], [4, 6, 8], [5, 7, 9], [3, 5, 7]], pat: [0, 2, 1, 3, null, 2, 1, 2], voice: "guitar", vol: .2, bass: true },
      ege:     { bpm: 84, root: 62, scale: [0, 2, 4, 5, 7, 9, 10], prog: [[0, 2, 4], [6, 8, 10], [3, 5, 7], [0, 2, 4]], pat: [0, 1, 2, null, 3, 2, 1, null], voice: "pluck", vol: .14, pad: true, waves: true }
    };
    var nbuf = null;
    function noise() {
      if (nbuf) return nbuf;
      var len = ctx.sampleRate * 3, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      return (nbuf = b);
    }
    function kick(t) {
      var o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine";
      o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + .16);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(P.vol * 2.4, t + .006); g.gain.exponentialRampToValueAtTime(0.0001, t + .3);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + .35);
    }
    function hat(t) {
      var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = noise(); f.type = "highpass"; f.frequency.value = 6500;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(P.vol * .55, t + .004); g.gain.exponentialRampToValueAtTime(0.0001, t + .06);
      s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random() * 2); s.stop(t + .08);
    }
    function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
    function deg(d) { var s = P.scale, n = s.length, o = Math.floor(d / n); return P.root + s[((d % n) + n) % n] + 12 * o; }
    function init() {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0;
      var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3;
      bus = ctx.createGain();
      var dl = ctx.createDelay(1.5); dl.delayTime.value = 60 / P.bpm * 0.75;
      var fb = ctx.createGain(); fb.gain.value = .32;
      var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2200;
      bus.connect(master); bus.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(master);
      master.connect(comp); comp.connect(ctx.destination);
      if (P.waves) { /* deniz: yavaşça kabarıp çekilen filtreli gürültü */
        var ws = ctx.createBufferSource(), wl = ctx.createBiquadFilter(), wg = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
        ws.buffer = noise(); ws.loop = true; wl.type = "lowpass"; wl.frequency.value = 480;
        wg.gain.value = .05; lfo.frequency.value = .085; lg.gain.value = .045;
        lfo.connect(lg); lg.connect(wg.gain); ws.connect(wl); wl.connect(wg); wg.connect(master); ws.start(); lfo.start();
      }
      return true;
    }
    function note(m, t, len, vol, kind) {
      var f = hz(m), g = ctx.createGain(), o = ctx.createOscillator(), out = g, end;
      kind = kind || P.voice;
      g.gain.setValueAtTime(0.0001, t);
      if (kind === "box" || kind === "celesta") {
        o.type = "sine"; var o2 = ctx.createOscillator(), g2 = ctx.createGain(); o2.type = "sine"; o2.frequency.value = f * (kind === "box" ? 4 : 3); g2.gain.value = .12;
        o2.connect(g2); g2.connect(g); o2.start(t); o2.stop(t + 2.4);
        g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(0.0001, t + (end = 2.2));
      } else if (kind === "piano") {
        o.type = "triangle"; g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(vol * .35, t + .4); g.gain.exponentialRampToValueAtTime(0.0001, t + (end = 2.6));
      } else if (kind === "ud") {
        o.type = "sawtooth"; var f1 = ctx.createBiquadFilter(); f1.type = "lowpass"; f1.Q.value = 2;
        f1.frequency.setValueAtTime(2600, t); f1.frequency.exponentialRampToValueAtTime(380, t + .5);
        o.connect(f1); f1.connect(g); o = { start: o.start.bind(o), stop: o.stop.bind(o), frequency: o.frequency, _c: true };
        g.gain.exponentialRampToValueAtTime(vol, t + .004); g.gain.exponentialRampToValueAtTime(0.0001, t + (end = 1.1));
      } else if (kind === "guitar") {
        o.type = "sawtooth"; var f3 = ctx.createBiquadFilter(); f3.type = "lowpass"; f3.Q.value = 1;
        f3.frequency.setValueAtTime(3200, t); f3.frequency.exponentialRampToValueAtTime(520, t + .35);
        o.connect(f3); f3.connect(g); o = { start: o.start.bind(o), stop: o.stop.bind(o), frequency: o.frequency, _c: true };
        g.gain.exponentialRampToValueAtTime(vol * .7, t + .003); g.gain.exponentialRampToValueAtTime(0.0001, t + (end = 1.4));
      } else if (kind === "chip") {
        o.type = "square"; var f2 = ctx.createBiquadFilter(); f2.type = "lowpass"; f2.frequency.value = 2400;
        o.connect(f2); f2.connect(g); o = { start: o.start.bind(o), stop: o.stop.bind(o), frequency: o.frequency, _c: true };
        g.gain.exponentialRampToValueAtTime(vol, t + .005); g.gain.exponentialRampToValueAtTime(0.0001, t + (end = .35));
      } else if (kind === "pulse") {
        o.type = "sine"; g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(0.0001, t + (end = .9));
      } else if (kind === "pad") {
        o.type = "sine"; g.gain.exponentialRampToValueAtTime(vol, t + 1.2); g.gain.setValueAtTime(vol, t + len - .8); g.gain.exponentialRampToValueAtTime(0.0001, t + (end = len + .6));
      } else { /* pluck */
        o.type = "triangle"; g.gain.exponentialRampToValueAtTime(vol, t + .004); g.gain.exponentialRampToValueAtTime(0.0001, t + (end = .7));
      }
      o.frequency.value = f;
      if (!o._c) o.connect(g);
      out.connect(bus); o.start(t); o.stop(t + end + .05);
    }
    function tick() {
      var spb = 60 / P.bpm / 2; /* sekizlik */
      while (nextT < ctx.currentTime + .15) {
        if (P.melody) {
          var L = P.melody.length, d = P.melody[step % L];
          if (d !== null && d !== undefined) note(deg(d + 7), nextT, spb, P.vol);
          if (step % 8 === 0) P.drone.forEach(function (s) { note(P.root + s, nextT, spb * 8, P.vol * .55, "pad"); });
        } else {
          var per = P.pat.length, ch = P.prog[Math.floor(step / per) % P.prog.length], i = P.pat[step % per];
          if (i !== null) { var tone = i >= ch.length ? deg(ch[0] + 7) : deg(ch[i]); note(tone, nextT, spb, P.vol); }
          if (P.beat) { if (step % 2 === 0) kick(nextT); else hat(nextT); }
          if (step % per === 0) {
            if (P.bass) note(deg(ch[0]) - 12, nextT, spb * 4, P.vol * .9, P.voice === "chip" ? "pluck" : "pulse");
            if (P.pad) ch.slice(0, 3).forEach(function (c) { note(deg(c) - 12, nextT, spb * per, P.vol * .35, "pad"); });
          }
        }
        nextT += spb; step++;
      }
    }
    return {
      available: function () { return !!(window.AudioContext || window.webkitAudioContext); },
      play: function () {
        P = PRESETS[C.music] || PRESETS.kutu;
        if (!ctx && !init()) return false;
        if (ctx.state === "suspended") ctx.resume();
        nextT = ctx.currentTime + .08;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(.9, ctx.currentTime + 1.2);
        clearInterval(timer); timer = setInterval(tick, 40); tick();
        playing = true; return true;
      },
      stop: function () {
        if (!ctx) return; playing = false;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0, ctx.currentTime + .5);
        setTimeout(function () { if (!playing) { clearInterval(timer); } }, 600);
      },
      get playing() { return playing; }
    };
  })();
  var musicBtns = $$("[data-music]");
  function setMusicUI(on) {
    musicBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(on)); b.classList.toggle("is-playing", on);
      var txt = on ? (b.getAttribute("data-label-on") || "Müziği kapat") : (b.getAttribute("data-label-off") || "Müziği aç");
      var l = b.querySelector("[data-music-label]"); if (l) l.textContent = txt;
      b.setAttribute("aria-label", txt);
    });
  }
  /* düğme, açılıştan 3 sn sonra yuvarlak ikona küçülür; içerikle çakışmaz */
  var compactT = null;
  function compactLater() { clearTimeout(compactT); compactT = setTimeout(function () { musicBtns.forEach(function (b) { b.classList.add("is-compact"); }); }, 3000); }
  musicBtns.forEach(function (b) { var l = b.querySelector("[data-music-label]"); if (l) b.setAttribute("aria-label", l.textContent); });
  function toggleMusic(force) {
    var on = force !== undefined ? force : !Music.playing;
    if (on) { if (Music.play()) setMusicUI(true); } else { Music.stop(); setMusicUI(false); }
  }
  if (!Music.available() || EMBED) musicBtns.forEach(function (b) { b.hidden = true; });
  musicBtns.forEach(function (b) { b.addEventListener("click", function () { toggleMusic(); }); });
  doc.addEventListener("visibilitychange", function () { if (doc.hidden && Music.playing) toggleMusic(false); });

  /* ---------- 3) Açılış ekranı ---------- */
  var splash = $("[data-splash]");
  function openInvite(withMusic) {
    if (!splash || root.classList.contains("is-open")) return;
    root.classList.add("is-opening");
    try { window.dispatchEvent(new CustomEvent("dv:opening")); } catch (e) {}
    var ms = +(splash.getAttribute("data-splash-ms") || 1400);
    if (withMusic && !EMBED) toggleMusic(true);
    setTimeout(function () {
      root.classList.remove("is-opening", "is-locked"); root.classList.add("is-open");
      splash.setAttribute("aria-hidden", "true");
      var first = $("main"); if (first) first.setAttribute("tabindex", "-1");
      window.dispatchEvent(new Event("scroll"));
      try { window.dispatchEvent(new CustomEvent("dv:open")); } catch (e) {}
      compactLater();
    }, reduce ? 50 : ms);
  }
  if (splash) {
    if (SHOT) { root.classList.add("is-open", "dv-instant"); splash.setAttribute("aria-hidden", "true"); }
    else {
      root.classList.add("is-locked");
      $$("[data-open]", splash).forEach(function (b) {
        b.addEventListener("click", function () {
          var mt = $("[data-open-music]", splash);
          openInvite(mt ? mt.checked : true);
        });
      });
    }
  } else root.classList.add("is-open");
  if (!splash || SHOT) compactLater();

  /* ---------- 4) Geri sayım ---------- */
  var start = C.start ? new Date(C.start) : null;
  var end = null;
  var cd = $("[data-countdown]"), cdi = null;
  function startCountdown() {
    if (!cd || !start) return;
    var els = { d: $("[data-cd=d]", cd), h: $("[data-cd=h]", cd), m: $("[data-cd=m]", cd), s: $("[data-cd=s]", cd) };
    var pad = function (n) { return n < 10 ? "0" + n : String(n); };
    var dn = $("[data-cd-done]");
    var run = function () {
      var diff = start - new Date();
      if (diff <= 0) { cd.classList.add("is-done"); if (dn) dn.hidden = false; return false; }
      if (cd.classList.contains("is-done")) { cd.classList.remove("is-done"); if (dn) dn.hidden = true; }
      var s = Math.floor(diff / 1000);
      if (els.d) els.d.textContent = Math.floor(s / 86400);
      if (els.h) els.h.textContent = pad(Math.floor(s % 86400 / 3600));
      if (els.m) els.m.textContent = pad(Math.floor(s % 3600 / 60));
      if (els.s) els.s.textContent = pad(s % 60);
      return true;
    };
    clearInterval(cdi);
    if (run()) cdi = setInterval(function () { if (!run()) clearInterval(cdi); }, 1000);
  }
  startCountdown();

  /* ---------- 5) Takvime ekle ---------- */
  function icsDate(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
  function icsEsc(s) { return String(s || "").replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n"); }
  function calEnd() { return C.end ? new Date(C.end) : new Date(+start + 4 * 3600e3); }
  function setGcal() {
    if (!start) return;
    end = calEnd();
    $$("[data-gcal]").forEach(function (a) {
      a.href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(C.title || "") +
        "&dates=" + icsDate(start) + "/" + icsDate(end) + "&details=" + encodeURIComponent((C.desc || "") + "\n" + pageUrl) +
        "&location=" + encodeURIComponent(C.place || "");
      a.target = "_blank"; a.rel = "noopener";
    });
  }
  if (start) {
    end = calEnd();
    $$("[data-ics]").forEach(function (b) {
      b.addEventListener("click", function () {
        var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//omerfarukermis.com//Dijital Davetiye//TR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
          "BEGIN:VEVENT", "UID:" + (C.slug || "davet") + "-" + icsDate(start) + "@omerfarukermis.com", "DTSTAMP:" + icsDate(new Date()),
          "DTSTART:" + icsDate(start), "DTEND:" + icsDate(end), "SUMMARY:" + icsEsc(C.title), "LOCATION:" + icsEsc(C.place),
          "DESCRIPTION:" + icsEsc((C.desc || "") + "\nDavetiye: " + pageUrl), "URL:" + pageUrl,
          "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:" + icsEsc("Yarın: " + C.title), "END:VALARM",
          "END:VEVENT", "END:VCALENDAR"];
        var blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
        var a = doc.createElement("a"); a.href = URL.createObjectURL(blob); a.download = (C.slug || "davet") + ".ics";
        doc.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        toast("Takvim dosyası indirildi");
      });
    });
    setGcal();
  }

  /* ---------- 6) Paylaş ---------- */
  $$("[data-share]").forEach(function (b) {
    b.addEventListener("click", function () {
      var data = { title: doc.title, text: C.shareText || C.title || doc.title, url: pageUrl };
      if (navigator.share) navigator.share(data).catch(function () {});
      else if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(pageUrl).then(function () { toast("Davetiye linki kopyalandı"); });
      else window.open(wa(data.text + " " + pageUrl), "_blank", "noopener");
    });
  });
  function setShareWa() {
    $$("[data-share-wa]").forEach(function (a) {
      a.href = "https://wa.me/?text=" + encodeURIComponent((C.shareText || C.title || doc.title) + " " + pageUrl);
      a.target = "_blank"; a.rel = "noopener";
    });
  }
  setShareWa();

  /* ---------- 7) LCV: WhatsApp mesajı ---------- */
  $$("form[data-rsvp]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!f.reportValidity()) return;
      var fd = new FormData(f), rows = [];
      var name = (fd.get("ad") || "").toString().trim();
      var att = (fd.get("katilim") || "").toString();
      rows.push("Merhaba, " + (C.rsvpTitle || C.title) + " için katılım bildirimim:");
      rows.push("");
      rows.push("İsim: " + name);
      rows.push("Durum: " + att);
      if (fd.get("kisi") && att.indexOf("Gel") === 0) rows.push("Kişi sayısı: " + fd.get("kisi"));
      var evs = fd.getAll("etkinlik"); if (evs.length && att.indexOf("Gel") === 0) rows.push("Katılacağım: " + evs.join(", "));
      $$("[data-rsvp-extra]", f).forEach(function (el) { var v = (fd.get(el.name) || "").toString().trim(); if (v) rows.push(el.getAttribute("data-rsvp-extra") + ": " + v); });
      var note = (fd.get("not") || "").toString().trim(); if (note) rows.push("Not: " + note);
      if (C.real && !PV) {
        window.open(wa(rows.join("\n")), "_blank", "noopener");
        var ok = $("[data-rsvp-ok]", f.parentNode); if (ok) { ok.hidden = false; }
      } else showRsvpPreview(rows.join("\n"));
      if (window.UI) UI.track("rsvp_demo", { theme: C.slug });
    });
    /* "Gelemiyorum" seçilince kişi sayısını gizle */
    var cnts = $$("[data-rsvp-count]", f);
    $$("input[name=katilim]", f).forEach(function (r) {
      r.addEventListener("change", function () { cnts.forEach(function (cnt) { cnt.hidden = r.checked && r.value.indexOf("Gel") !== 0; }); });
    });
  });
  /* Örnekte LCV mesajı Ömer'e gönderilmez: önizleme penceresi gösterilir (C.real ise doğrudan WhatsApp) */
  function showRsvpPreview(text) {
    var old = $(".dv-rsvp"); if (old && old.parentNode) old.parentNode.removeChild(old);
    var last = doc.activeElement;
    var sysMsg = "Merhaba Ömer, \"" + themeName + "\" temasındaki LCV (katılım bildirimi) sistemini kendi davetiyem için istiyorum.";
    var m = doc.createElement("div"); m.className = "dv-rsvp"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-labelledby", "dv-rsvp-t");
    m.innerHTML = '<div class="dv-rsvp-box"><p class="dv-rsvp-k">' + (PV ? "Önizleme" : "Örnek davetiye") + '</p><h2 id="dv-rsvp-t">' + (PV ? "Davetiyeniz yayına girince bu mesaj size gelir:" : "Gerçek davetiyede bu mesaj " + (C.rsvpTo || "çifte") + " gider:") + '</h2>' +
      '<pre class="dv-rsvp-msg"></pre><p class="dv-rsvp-n">Misafir WhatsApp\'ta tek dokunuşla gönderir; kimin, kaç kişiyle geleceğini mesajlardan takip edersiniz. ' + (PV ? "Önizlemede hiçbir mesaj gönderilmez." : "Bu örnekte hiçbir mesaj gönderilmedi.") + '</p>' +
      '<div class="dv-rsvp-b"><button type="button" class="dv-rsvp-x">Anladım</button><a class="dv-rsvp-cta" href="' + wa(sysMsg) + '" data-wa="' + sysMsg.replace(/"/g, "&quot;") + '" target="_blank" rel="noopener">Bu sistemi istiyorum</a></div></div>';
    $(".dv-rsvp-msg", m).textContent = text;
    var pcta = $(".dv-rsvp-cta", m);
    if (PV && pcta) { pcta.parentNode.removeChild(pcta); pcta = null; }
    doc.body.appendChild(m); root.classList.add("dv-lb-open");
    var esc = function (e) { if (e.key === "Escape") close(); };
    var close = function () { if (m.parentNode) m.parentNode.removeChild(m); root.classList.remove("dv-lb-open"); doc.removeEventListener("keydown", esc); if (last && last.focus) last.focus(); };
    doc.addEventListener("keydown", esc);
    $(".dv-rsvp-x", m).addEventListener("click", close);
    m.addEventListener("click", function (e) { if (e.target === m) close(); });
    if (pcta) pcta.addEventListener("click", function () { if (window.UI) UI.track("rsvp_demo_cta", { theme: C.slug }); });
    $(".dv-rsvp-x", m).focus();
  }

  /* ---------- 8) Galeri lightbox ---------- */
  var items = $$("[data-gallery] [data-full]");
  if (items.length) {
    var lb = doc.createElement("div"); lb.className = "dv-lb"; lb.hidden = true; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Fotoğraf görüntüleyici");
    lb.innerHTML = '<button class="dv-lb-x" type="button" aria-label="Kapat">&times;</button><button class="dv-lb-p" type="button" aria-label="Önceki">&#8249;</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure><button class="dv-lb-n" type="button" aria-label="Sonraki">&#8250;</button>';
    doc.body.appendChild(lb);
    var img = $("img", lb), cap = $("figcaption", lb), idx = 0, lastFocus;
    var show = function (i) {
      idx = (i + items.length) % items.length; var it = items[idx];
      img.src = it.getAttribute("data-full"); img.alt = it.getAttribute("data-alt") || ""; cap.textContent = it.getAttribute("data-caption") || (idx + 1) + " / " + items.length;
    };
    var open = function (i) { lastFocus = doc.activeElement; show(i); lb.hidden = false; root.classList.add("dv-lb-open"); $(".dv-lb-x", lb).focus(); };
    var close = function () { lb.hidden = true; root.classList.remove("dv-lb-open"); if (lastFocus) lastFocus.focus(); };
    items.forEach(function (it, i) {
      if (!it.hasAttribute("tabindex") && it.tagName !== "BUTTON") { it.tabIndex = 0; it.setAttribute("role", "button"); }
      it.addEventListener("click", function () { open(i); });
      it.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); } });
    });
    $(".dv-lb-x", lb).addEventListener("click", close);
    $(".dv-lb-p", lb).addEventListener("click", function () { show(idx - 1); });
    $(".dv-lb-n", lb).addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.tagName === "FIGURE") close(); });
    doc.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close(); if (e.key === "ArrowRight") show(idx + 1); if (e.key === "ArrowLeft") show(idx - 1);
    });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1)); sx = null; });
  }

  /* ---------- 9) Kaydırınca beliren öğeler ---------- */
  var rv = $$("[data-reveal]");
  if (rv.length && "IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: .08 });
    rv.forEach(function (e) { io.observe(e); });
  } else rv.forEach(function (e) { e.classList.add("in"); });

  /* ---------- 10) Vitrin modu (satış sayfasındaki telefon) ---------- */
  var stopped = false;
  if (EMBED && !reduce) {
    ["wheel", "touchstart", "keydown", "mousedown"].forEach(function (ev) { window.addEventListener(ev, function () { stopped = true; }, { passive: true }); });
    setTimeout(function () { openInvite(false); }, 1900);
    setTimeout(function cruise() {
      if (stopped) return;
      var y = 0, maxY = function () { return doc.documentElement.scrollHeight - innerHeight; };
      var t = setInterval(function () {
        if (stopped) return clearInterval(t);
        y += 1.4; window.scrollTo(0, y);
        if (y >= maxY()) { clearInterval(t); setTimeout(function () { if (!stopped) { window.scrollTo({ top: 0, behavior: "smooth" }); setTimeout(cruise, 2600); } }, 1800); }
      }, 16);
    }, 4200);
  }

  /* ---------- 11) Kişisel önizleme ----------
     Ziyaretçi /davetiye/ sayfasında kendi bilgilerini yazar; bu sayfa (iframe ya da tam ekran) onları gösterir.
     Girdi: URL (?p=1&a=&b=&t=YYYY-MM-DDTHH:MM&m=&adr=&msg=&ev=) ya da aynı kökenli üst sayfadan
     postMessage {type:"davetiye-preview", data:{a,b,t,m,adr,msg,ev}, focus:"names|date|time|venue|address|message"}.
     Yerleştirme: data-pv="names|nameA|nameB|initials|date|time|venue|address|place|message" (+ isteğe bağlı data-pv-fmt).
     data-pv-fmt belirteçleri: {a} {b} {A} {B} (baş harf) {a:gen} (Ayşe'nin) {D} {DD} {MM} {MMMM} {YYYY} {dddd} {HH} {mm} {venue} {adr} {msg}.
     Ayrıca #davet içindeki "pv" (özgün a, b, sur, venue, adr) ile sayfadaki diğer metinlerde isim/mekân/tarih değiştirilir,
     saatler yeni başlangıca göre kaydırılır (data-pv-noshift ile kapatılır). Hepsi textContent; HTML asla yazılmaz. */
  var PVO = C.pv || {};
  var MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var DAYS = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var LIM = { a: 40, b: 40, m: 80, adr: 120, msg: 280, ev: 20 };
  function clean(v, max) {
    if (v === null || v === undefined) return "";
    return String(v).replace(/[\u0000-\u001f\u007f\u2028\u2029]/g, " ").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
  }
  function pad2(n) { return n < 10 ? "0" + n : String(n); }
  function partsOf(y, mo, d, h, mi) {
    var dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
    return { y: y, mo: mo, d: d, h: h, mi: mi, wd: dt.getUTCDay() };
  }
  /* özgün tarih/saat: ISO metninden (tarayıcının saat diliminden bağımsız) */
  var OD = null;
  (function () { var x = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(C.start || ""); if (x) OD = partsOf(+x[1], +x[2], +x[3], +x[4], +x[5]); })();
  var ORIG = { title: C.title, desc: C.desc, shareText: C.shareText, rsvpTitle: C.rsvpTitle, place: C.place, start: C.start, end: C.end, doc: doc.title };
  function normalize(src) {
    var g = function (k) { return src && typeof src.get === "function" ? src.get(k) : src ? src[k] : null; };
    var D = { a: clean(g("a"), LIM.a), b: clean(g("b"), LIM.b), m: clean(g("m"), LIM.m), adr: clean(g("adr"), LIM.adr), msg: clean(g("msg"), LIM.msg), ev: clean(g("ev"), LIM.ev).replace(/[^a-z-]/g, "") };
    var t = clean(g("t"), 20), x = /^(?:(\d{4})-(\d{2})-(\d{2}))?(?:T(\d{2}):(\d{2}))?$/.exec(t);
    D.hasDate = false; D.hasTime = false;
    if (x) {
      if (x[1] && x[3] && +x[1] >= 2024 && +x[1] <= 2100 && OD) {
        var p = partsOf(+x[1], +x[2], +x[3], OD.h, OD.mi); if (p) { D.dt = p; D.hasDate = true; }
      }
      if (x[4] !== undefined && +x[4] < 24 && +x[5] < 60) { D.hh = +x[4]; D.mi = +x[5]; D.hasTime = true; }
    }
    return D;
  }
  /* --- Türkçe ek uyumu (Ayşe'nin / Mehmet'in, Haziran'da / Mayıs'ta) --- */
  var ONES = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"], TENS = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];
  function spoken(n) { n = Math.abs(n); if (n === 0) return "sıfır"; if (n % 10) return ONES[n % 10]; if (n % 100) return TENS[(n / 10 | 0) % 10]; if (n % 1000) return "yüz"; return "bin"; }
  var FRONT_L = ["kemal", "celal", "bilal", "hilal", "nihal", "iclal", "cemal", "neval", "şevval", "meral", "lal", "visal", "ikbal", "kemâl", "celâl", "hilâl", "cemâl"];
  function harm(word, suf) {
    var w = String(word).trim(), tm = /(\d+)[.:](\d+)$/.exec(w), nm = /(\d+)$/.exec(w);
    if (tm) w = +tm[2] === 0 ? spoken(+tm[1]) : spoken(+tm[2]); else if (nm) w = spoken(+nm[1]);
    w = w.toLocaleLowerCase("tr");
    var vs = w.match(/[aeıioöuü]/g); if (!vs) return suf;
    var lv = vs[vs.length - 1], back = "aıou".indexOf(lv) >= 0;
    /* ince "l" ile biten Arapça kökenli isimler ince ek alır: Kemal'in, Şevval'in, Hilal'e */
    var lastW = w.split(/\s+/).pop();
    if (FRONT_L.indexOf(lastW) >= 0) { back = false; lv = "e"; }
    var A = back ? "a" : "e", I = { a: "ı", ı: "ı", o: "u", u: "u", e: "i", i: "i", ö: "ü", ü: "ü" }[lv];
    var vEnd = /[aeıioöuü]$/.test(w), hard = /[fstkçşhp]$/.test(w), s = suf.toLocaleLowerCase("tr"), r;
    if ((r = /^n?[ıiuü]n(.*)$/.exec(s))) return (vEnd ? "n" : "") + I + "n" + r[1];
    if ((r = /^[dt][ae]n(.*)$/.exec(s))) return (hard ? "t" : "d") + A + "n" + r[1];
    if ((r = /^[dt][ae](ki)?$/.exec(s))) return (hard ? "t" : "d") + A + (r[1] || "");
    if (/^y?[ae]$/.test(s)) return (vEnd ? "y" : "") + A;
    if (/^y?l[ae]$/.test(s)) return (vEnd ? "y" : "") + "l" + A;
    if (/^y?[ıiuü]$/.test(s)) return (vEnd ? "y" : "") + I;
    if ((r = /^l[ae]r(.*)$/.exec(s))) return "l" + A + "r" + r[1];
    return suf;
  }
  function initial(s) { s = String(s || "").trim(); return s ? s.charAt(0).toLocaleUpperCase("tr") : ""; }
  function fmtDate(P, tpl) {
    return tpl.replace(/\{(DD|D|MMMM|MM|YYYY|dddd|HH|mm)\}/g, function (_, k) {
      return k === "D" ? P.d : k === "DD" ? pad2(P.d) : k === "MM" ? pad2(P.mo) : k === "MMMM" ? MONTHS[P.mo - 1] : k === "YYYY" ? P.y : k === "dddd" ? DAYS[P.wd] : k === "HH" ? pad2(P.h) : pad2(P.mi);
    });
  }
  /* geçerli değerler: kullanıcının yazdığı, yoksa örneğin kendi değeri */
  function current(D) {
    var P = OD ? { y: OD.y, mo: OD.mo, d: OD.d, h: OD.h, mi: OD.mi, wd: OD.wd } : null;
    if (P && D.hasDate) { P.y = D.dt.y; P.mo = D.dt.mo; P.d = D.dt.d; P.wd = D.dt.wd; }
    if (P && D.hasTime) { P.h = D.hh; P.mi = D.mi; }
    return { a: D.a || PVO.a || "", b: D.b || PVO.b || "", venue: D.m || PVO.venue || "", adr: D.adr || PVO.adr || "", msg: D.msg, P: P };
  }
  var USER_TOK = { a: "a", A: "a", b: "b", B: "b", venue: "m", adr: "adr", msg: "msg", D: "date", DD: "date", MM: "date", MMMM: "date", YYYY: "date", dddd: "date", HH: "time", mm: "time" };
  var DEF = { names: "{a} & {b}", nameA: "{a}", nameB: "{b}", initials: "{A}&{B}", date: "{D} {MMMM} {YYYY}", time: "{HH}.{mm}", venue: "{venue}", address: "{adr}", place: "{venue} · {adr}", message: "{msg}" };
  function render(tpl, D, V, force) {
    var touched = false;
    var out = tpl.replace(/\{(\w+)(?::(\w+))?\}/g, function (m0, k, mod) {
      var u = USER_TOK[k]; if (!u) return m0;
      if (u === "date" ? D.hasDate : u === "time" ? D.hasTime : !!D[u]) touched = true;
      var v;
      if (k === "a" || k === "b") v = V[k]; else if (k === "A") v = initial(V.a); else if (k === "B") v = initial(V.b);
      else if (k === "venue" || k === "adr" || k === "msg") v = V[k] || "";
      else v = V.P ? fmtDate(V.P, "{" + k + "}") : "";
      if (mod === "gen" && v) v = v + "'" + harm(v, "in");
      if (mod === "gsuf") v = v ? "'" + harm(v, "in") : "";
      if (mod === "upper") v = String(v).toLocaleUpperCase("tr");
      return v;
    });
    return touched || force ? out : null;
  }
  var SKIP = "script,style,noscript,[data-pv-on],[data-countdown],[data-pv-skip],.seo,.dv-bar,.dv-rsvp,.dv-lb,.dv-toast,.toast-wrap";
  var textNodes = function (rootEl) {
    var out = [], w = doc.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) { if (!/\S/.test(n.nodeValue)) continue; var pe = n.parentElement; if (pe && !pe.closest(SKIP)) out.push(n); }
    return out;
  };
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  var XF = null; /* geçerli metin dönüştürücü */
  function buildTransform(D, V) {
    var map = {}, add = function (from, to) {
      if (!from || !to || from === to || from.length < 2) return;
      map[from] = to;
      var U = from.toLocaleUpperCase("tr"); if (U !== from && from.length > 2) map[U] = to.toLocaleUpperCase("tr");
    };
    if (D.a) add(PVO.a, D.a);
    if (D.b) add(PVO.b, D.b);
    var surSrc = PVO.surFrom === "b" ? D.b : D.a;
    if (surSrc && PVO.sur) { var ws = surSrc.split(" "); if (ws.length > 1) add(PVO.sur, ws[ws.length - 1]); }
    if (D.m) add(PVO.venue, D.m);
    if (D.adr) add(PVO.adr, D.adr);
    if (D.hasDate && OD) {
      ["{D} {MMMM} {YYYY}", "{DD}.{MM}.{YYYY}", "{D}.{MM}.{YYYY}", "{D} {MMMM}", "{DD}.{MM}", "{dddd}"].forEach(function (f) { add(fmtDate(OD, f), fmtDate(V.P, f)); });
    }
    var delta = D.hasTime && OD ? (D.hh * 60 + D.mi) - (OD.h * 60 + OD.mi) : 0;
    var keys = Object.keys(map).sort(function (x, y) { return y.length - x.length; }).map(escRe);
    if (!keys.length && !delta) return null;
    var re = new RegExp("(^|[^\\p{L}\\p{N}])(?:(" + (keys.length ? keys.join("|") : "(?!)") + ")|(([01]?\\d|2[0-3])([.:])([0-5]\\d)))(?![\\p{L}\\p{N}]|[.:]\\p{N})(?:(['’])(\\p{L}+))?", "gu");
    return function (str) {
      return str.replace(re, function (m0, pre, key, time, hh, sep, mm, ap, suf) {
        var out;
        if (key) out = map[key];
        else {
          if (!delta) return m0;
          var t = ((+hh * 60 + +mm + delta) % 1440 + 1440) % 1440, H = Math.floor(t / 60);
          out = (hh.length === 2 ? pad2(H) : H) + sep + pad2(t % 60);
        }
        return pre + out + (suf ? ap + harm(out, suf) : "");
      });
    };
  }
  function xfNode(n) {
    if (n.__pvW !== undefined && n.nodeValue !== n.__pvW) n.__pvO = n.nodeValue; /* başka bir betik değiştirmiş */
    if (n.__pvO === undefined) n.__pvO = n.nodeValue;
    var v = XF ? XF(n.__pvO) : n.__pvO;
    if (v !== n.nodeValue) n.nodeValue = v;
    n.__pvW = v;
  }
  var MAPQ = function (el, attr) {
    var v = el.getAttribute(attr) || "";
    return /google\.[a-z.]+\/maps|maps\.google\.|maps\.apple\.com/.test(v);
  };
  var mapEls = $$("a[href], iframe[src]").filter(function (el) { return MAPQ(el, el.tagName === "A" ? "href" : "src"); });
  function setMaps(D) {
    var q = D.m || D.adr ? [D.m, D.adr].filter(Boolean).join(", ") : "";
    mapEls.forEach(function (el) {
      var attr = el.tagName === "A" ? "href" : "src";
      if (el.__pvO === undefined) { el.__pvO = el.getAttribute(attr); el.__pvT = el.getAttribute("title"); }
      var nv = el.__pvO;
      if (q) {
        var u = el.__pvO;
        nv = u.indexOf("maps.apple.com") >= 0 ? "https://maps.apple.com/?q=" + encodeURIComponent(q)
          : el.tagName === "IFRAME" ? "https://maps.google.com/maps?q=" + encodeURIComponent(q) + "&z=14&output=embed"
          : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
      }
      if (el.getAttribute(attr) !== nv) el.setAttribute(attr, nv);
      if (el.tagName === "IFRAME") el.setAttribute("title", q ? "Mekân haritası: " + q : (el.__pvT || ""));
    });
  }
  var pvState = null, pvObs = null;
  function noB(D) { return !!(PVO.bOpt && PVO.b && D.a && !D.b); }
  /* uzun isim / adres ekrandan taşarsa yalnız o satırın yazı boyunu küçült */
  var fitted = [], fitT = null;
  function fitAll() {
    fitted.forEach(function (x) { x.style.fontSize = x.__pvFs; }); fitted = [];
    var W = doc.documentElement.clientWidth;
    $$("[data-pv-on]").forEach(function (el) {
      var r = el.getBoundingClientRect(); if (!r.width || (r.right <= W - 4 && r.left >= 4)) return;
      var box = el, fs = parseFloat(getComputedStyle(el).fontSize);
      while (box.parentElement && /^inline/.test(getComputedStyle(box).display) && !/^(MAIN|BODY|H1|H2|SECTION)$/.test(box.parentElement.tagName) &&
        parseFloat(getComputedStyle(box.parentElement).fontSize) === fs) box = box.parentElement;
      if (fitted.indexOf(box) < 0) { box.__pvFs = box.style.fontSize; fitted.push(box); }
      for (var i = 0; i < 16; i++) {
        var b2 = el.getBoundingClientRect(); if (b2.right <= W - 4 && b2.left >= 4) break;
        fs *= .9; box.style.fontSize = fs.toFixed(1) + "px";
      }
    });
  }
  /* çok uzun iki isim başlığı ekranın yarısını aşarsa bir-iki kademe daha küçült */
  function fitTall() {
    if (innerWidth > 600) return;
    $$("main h1").forEach(function (h) {
      var on = $$("[data-pv-on]", h); if (!on.length) return;
      var boxes = [];
      on.forEach(function (el) {
        var box = el, fs = parseFloat(getComputedStyle(el).fontSize);
        while (box.parentElement && box.parentElement !== h && /^inline/.test(getComputedStyle(box).display) && parseFloat(getComputedStyle(box.parentElement).fontSize) === fs) box = box.parentElement;
        if (boxes.indexOf(box) < 0) boxes.push(box);
      });
      for (var i = 0; i < 4 && h.getBoundingClientRect().height > innerHeight * .42; i++) {
        boxes.forEach(function (b) {
          if (fitted.indexOf(b) < 0) { b.__pvFs = b.style.fontSize; fitted.push(b); }
          b.style.fontSize = (parseFloat(getComputedStyle(b).fontSize) * .88).toFixed(1) + "px";
        });
      }
    });
  }
  function fitLater() { clearTimeout(fitT); fitT = setTimeout(function () { fitAll(); fitTall(); }, 60); }
  window.addEventListener("resize", function () { if (pvState) fitLater(); });
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { if (pvState) fitLater(); });
  window.addEventListener("dv:open", function () { if (pvState) fitLater(); });
  function apply(D) {
    pvState = D;
    var V = current(D);
    /* 1) işaretli öğeler */
    $$("[data-pv]").forEach(function (el) {
      var k = el.getAttribute("data-pv");
      if (el.__pvC === undefined) el.__pvC = el.cloneNode(true); /* özgün içerik (biçimli) */
      var oneName = !PVO.b || noB(D);
      var tpl = el.getAttribute("data-pv-fmt") || (k === "names" && oneName ? "{a}" : k === "initials" && oneName ? "{A}" : DEF[k]);
      var v = tpl ? render(tpl, D, V) : null;
      if (v !== null && el.getAttribute("data-pv-case") === "upper") v = v.toLocaleUpperCase("tr");
      if (v === null || v === "") {
        if (el.hasAttribute("data-pv-on")) { /* özgün içeriğe dön; genel dönüştürücü yeniden işler */
          while (el.firstChild) el.removeChild(el.firstChild);
          Array.prototype.forEach.call(el.__pvC.childNodes, function (c) { el.appendChild(c.cloneNode(true)); });
          el.removeAttribute("data-pv-on");
        }
      } else {
        el.setAttribute("data-pv-on", "");
        if (el.textContent !== v) {
          if (el.hasAttribute("data-pv-split")) { /* harf harf (ör. doğum günü başlığı) */
            while (el.firstChild) el.removeChild(el.firstChild);
            Array.from(v).forEach(function (ch) { var sp = doc.createElement("span"); sp.textContent = ch; el.appendChild(sp); });
          } else el.textContent = v;
        }
        if (el.hasAttribute("data-pv-split")) el.setAttribute("aria-label", v);
      }
      if ((v === null || v === "") && el.hasAttribute("data-pv-split") && el.__pvC.hasAttribute("aria-label")) el.setAttribute("aria-label", el.__pvC.getAttribute("aria-label"));
    });
    /* 1b) isteğe bağlı ikinci isim boşsa örnek isim hiçbir yerde kalmasın (data-pv-nob: yerine geçecek metin, boşsa gizle) */
    var nb = noB(D);
    $$("[data-pv-nob]").forEach(function (el) {
      if (el.__pvC === undefined) el.__pvC = el.cloneNode(true);
      if (nb && !(el.hasAttribute("data-pv-on") && !el.hasAttribute("data-pv-nobon"))) {
        var t = render(el.getAttribute("data-pv-nob"), D, V, true);
        el.setAttribute("data-pv-on", ""); el.setAttribute("data-pv-nobon", "");
        if (t) { el.hidden = false; if (el.textContent !== t) el.textContent = t; } else el.hidden = true;
      } else if (!nb && el.hasAttribute("data-pv-nobon")) {
        el.removeAttribute("data-pv-nobon"); el.hidden = el.__pvC.hidden;
        if (!el.hasAttribute("data-pv") || !el.hasAttribute("data-pv-on")) {
          while (el.firstChild) el.removeChild(el.firstChild);
          Array.prototype.forEach.call(el.__pvC.childNodes, function (c) { el.appendChild(c.cloneNode(true)); });
          el.removeAttribute("data-pv-on");
        }
      }
    });
    /* 2) sayfadaki diğer metinler */
    XF = buildTransform(D, V);
    textNodes(doc.body).forEach(xfNode);
    /* 3) yapılandırma: başlık, takvim, paylaşım, harita */
    var tx = function (s) { return s && XF ? XF(s) : s; };
    C.title = tx(ORIG.title); C.desc = tx(ORIG.desc); C.shareText = tx(ORIG.shareText); C.rsvpTitle = tx(ORIG.rsvpTitle);
    C.place = D.m || D.adr ? [V.venue, V.adr].filter(Boolean).join(", ") : ORIG.place;
    doc.title = tx(ORIG.doc);
    if (V.P && (D.hasDate || D.hasTime) && ORIG.start) {
      var iso = V.P.y + "-" + pad2(V.P.mo) + "-" + pad2(V.P.d) + "T" + pad2(V.P.h) + ":" + pad2(V.P.mi) + ":00+03:00";
      var dur = ORIG.end ? new Date(ORIG.end) - new Date(ORIG.start) : 4 * 3600e3;
      C.start = iso; start = new Date(iso); C.end = new Date(+start + dur).toISOString();
    } else if (ORIG.start) { C.start = ORIG.start; C.end = ORIG.end; start = new Date(ORIG.start); }
    setMaps(D); setGcal(); setShareWa(); startCountdown(); fitLater();
    /* 4) sonradan eklenen metinler (ör. terminal satırları) da dönüştürülsün */
    if (!pvObs && "MutationObserver" in window) {
      pvObs = new MutationObserver(function (ms) {
        ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (n) {
          if (n.nodeType === 3) { var pe = n.parentElement; if (pe && !pe.closest(SKIP) && /\S/.test(n.nodeValue)) xfNode(n); }
          else if (n.nodeType === 1 && !n.closest(SKIP)) textNodes(n).forEach(xfNode);
        }); });
      });
      pvObs.observe(doc.body, { childList: true, subtree: true });
    }
  }
  var FOCUS = { names: ["names", "nameA", "nameB", "initials"], date: ["date", "time"], time: ["time", "date"], venue: ["venue", "place", "address"], address: ["address", "place", "venue"], message: ["message"] };
  var lastFocus = "";
  function visible(el) { if (el.closest("[data-splash]") && root.classList.contains("is-open")) return false; var r = el.getClientRects(); return r.length && r[0].width > 0; }
  function focusOn(key) {
    var ks = FOCUS[key]; if (!ks) return;
    stopped = true;
    if (splash && !root.classList.contains("is-open") && !root.classList.contains("is-opening")) { openInvite(false); setTimeout(function () { focusOn(key); }, 900); return; }
    var el = null;
    ks.some(function (k) { return $$('main [data-pv="' + k + '"]').some(function (x) { if (visible(x)) { el = x; return true; } return false; }); });
    if (!el) return;
    if (key === "names" && el.closest("h1")) el = el.closest("h1"); /* iki isim birlikte görünsün */
    if (key !== lastFocus) { /* yalnız bu belgeyi kaydır (scrollIntoView üst sayfayı da kaydırırdı); üstte çentik payı */
      var r = el.getBoundingClientRect(), gap = Math.max(90, (innerHeight - r.height) / 2);
      window.scrollTo({ top: Math.max(0, window.pageYOffset + r.top - gap), behavior: reduce ? "auto" : "smooth" });
      lastFocus = key;
    }
    el.classList.remove("pv-hit"); void el.offsetWidth; el.classList.add("pv-hit");
    clearTimeout(el.__pvT); el.__pvT = setTimeout(function () { el.classList.remove("pv-hit"); }, 1300);
  }
  function enterPV() {
    if (!PV) { PV = true; root.classList.add("is-pv"); }
    var b = $(".dv-bar:not(.dv-pvbar)"); if (b && b.parentNode) b.parentNode.removeChild(b);
  }
  /* tam ekran önizleme şeridi: düzenle + sipariş ver (iframe içinde gösterilmez) */
  function pvBar(D) {
    if (INFRAME || EMBED) return;
    var V = current(D), who = PVO.b && !noB(D) ? V.a + (PVO.sep || " & ") + V.b : V.a;
    var bar = doc.createElement("aside"); bar.className = "dv-bar dv-pvbar"; bar.setAttribute("aria-label", "Önizleme bilgisi");
    var tx = doc.createElement("span"); tx.className = "dv-bar-txt";
    var b1 = doc.createElement("b"); b1.textContent = "Önizleme"; var sp = doc.createElement("span"); sp.className = "dv-bar-sub"; sp.textContent = " · " + who + " · " + themeName;
    tx.appendChild(b1); tx.appendChild(sp);
    var q = new URLSearchParams(location.search); q.delete("embed"); q.delete("ac"); q.delete("p"); q.set("tema", C.slug || "");
    var edit = doc.createElement("a"); edit.className = "dv-bar-link"; edit.href = "/davetiye/?" + q.toString() + "#cfg"; edit.textContent = "Düzenle";
    var msg = "Merhaba Ömer, bu önizlemedeki davetiyeyi sipariş etmek istiyorum (" + themeName + "):\n" + pvUrl();
    var cta = doc.createElement("a"); cta.className = "dv-bar-cta"; cta.href = wa(msg); cta.target = "_blank"; cta.rel = "noopener"; cta.textContent = "Sipariş ver";
    cta.addEventListener("click", function () { if (window.UI) UI.track("generate_lead", { method: "whatsapp", form: "davetiye-preview-bar", theme: C.slug }); });
    var x = doc.createElement("button"); x.className = "dv-bar-x"; x.type = "button"; x.setAttribute("aria-label", "Şeridi kapat"); x.textContent = "×";
    x.addEventListener("click", function () { bar.classList.add("is-off"); setTimeout(function () { if (bar.parentNode) bar.parentNode.removeChild(bar); }, 400); });
    bar.appendChild(tx); bar.appendChild(cta); bar.appendChild(edit); bar.appendChild(x);
    doc.body.appendChild(bar);
  }
  if (PV) {
    var D0 = normalize(params);
    try { apply(D0); } catch (e) { if (window.console) console.warn("önizleme", e); }
    pvBar(D0);
  }
  if (INFRAME) {
    window.addEventListener("message", function (e) {
      if (e.origin !== location.origin || e.source !== window.parent) return;
      var m = e.data; if (!m || typeof m !== "object" || m.type !== "davetiye-preview") return;
      enterPV();
      try { apply(normalize(m.data || {})); } catch (er) { if (window.console) console.warn("önizleme", er); }
      if (typeof m.focus === "string") focusOn(m.focus);
    });
    try { window.parent.postMessage({ type: "davetiye-preview-ready", slug: C.slug || "" }, location.origin); } catch (e) {}
  }
  /* test ve hata ayıklama için */
  window.DVPreview = { apply: function (o) { enterPV(); apply(normalize(o || {})); }, state: function () { return pvState; } };
})();
