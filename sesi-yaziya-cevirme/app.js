/* Sesi yazıya çevirme: Web Speech API (SpeechRecognition), tr-TR, sürekli dinleme, sesli noktalama komutları. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$;
  var st = $("#st"), ta = $("#out"), interim = $("#interim"), mic = $("#mic"), stat = $("#stat"), langSel = $("#lang");
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var rec = null, want = false, startedAt = 0, restarts = 0, timer = 0;
  var isAndroid = /Android/i.test(navigator.userAgent);
  var KEY = "stt-draft";

  try { var d = localStorage.getItem(KEY); if (d) ta.value = d; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, ta.value); } catch (e) {} count(); }
  function count() { var t = ta.value.trim(); $("#cnt").textContent = (t ? t.split(/\s+/).length : 0) + " kelime · " + ta.value.length + " karakter"; }
  ta.addEventListener("input", save); count();

  /* ---- noktalama komutları (uzundan kısaya) ---- */
  var CMDS = [
    ["yeni paragraf", "\n\n"], ["paragraf başı", "\n\n"], ["yeni satır", "\n"], ["alt satır", "\n"], ["alt satıra geç", "\n"],
    ["soru işareti", "?"], ["ünlem işareti", "!"], ["iki nokta üst üste", ":"], ["iki nokta", ":"], ["noktalı virgül", ";"],
    ["üç nokta", "…"], ["tırnak aç", " “"], ["tırnak kapat", "”"], ["parantez aç", " ("], ["parantez kapat", ")"],
    ["virgül", ","], ["nokta", "."], ["ünlem", "!"], ["kısa çizgi", " -"]
  ];
  var W = "[\\s]";
  function applyCmds(s) {
    var low = " " + s + " ";
    CMDS.forEach(function (c) {
      var re = new RegExp("(^|" + W + ")" + c[0].replace(/ /g, "\\s+") + "(?=" + W + "|$)", "gi");
      low = low.replace(re, "\u0000" + c[1] + "\u0000");
    });
    return low.replace(/\u0000/g, "").replace(/[ \t]+/g, " ")
      .replace(/ +([,.!?;:…”)])/g, "$1").replace(/([“(]) +/g, "$1")
      .replace(/ *\n */g, "\n").replace(/^ +| +$/g, "");
  }
  function cap(s, prev) {
    if (!$("#capOpt").checked) return s;
    /* cümle başlarını büyüt (Türkçe i -> İ) */
    var atStart = !prev.trim() || /[.!?…]\s*$|\n\s*$/.test(prev);
    var out = s.replace(/([.!?…]\s+|\n\s*)(\p{Ll})/gu, function (m, a, b) { return a + b.toLocaleUpperCase(langSel.value); });
    if (atStart) out = out.replace(/^(\s*[“(]?)(\p{Ll})/u, function (m, a, b) { return a + b.toLocaleUpperCase(langSel.value); });
    return out;
  }
  function append(text) {
    var prev = ta.value, seg = text.trim();
    if (!seg) return;
    if ($("#cmdOpt").checked) seg = applyCmds(seg);
    seg = cap(seg, prev);
    var join = !prev || /[\s\n]$/.test(prev) || /^[,.!?;:…”)\n]/.test(seg) ? "" : " ";
    ta.value = prev + join + seg;
    ta.scrollTop = ta.scrollHeight;
    save();
  }
  window.__stt = { applyCmds: applyCmds };

  /* ---- destek ---- */
  if (!SR) {
    MT.state(st, MT.isFirefox
      ? { type: "error", title: "Firefox konuşmayı yazıya çeviremiyor", html: "Firefox'ta tarayıcı içi ses tanıma yok. Bu sayfayı <b>Chrome</b> ya da <b>Edge</b> ile aç; Android'de Chrome, iPhone'da Safari çalışır." }
      : { type: "error", title: "Bu tarayıcı ses tanımayı desteklemiyor", html: "Chrome, Edge (bilgisayar ve Android) ya da Safari (iPhone, Mac) kullan. Instagram, TikTok gibi uygulama içi tarayıcılarda mikrofon çoğu zaman kapalıdır; sağ üstteki menüden “Tarayıcıda aç” de." });
    mic.disabled = true; return;
  }
  if (!MT.secure) { MT.state(st, MT.errorInfo({}, "Mikrofon")); mic.disabled = true; return; }
  if (/Brave/.test(navigator.userAgent) || navigator.brave) MT.state(st, { type: "warn", title: "Brave'de ses tanıma kapalı olabilir", html: "Brave, Google'ın ses tanıma hizmetini engeller ve “ağ hatası” verir. Chrome veya Edge ile açman gerekebilir." });

  function setUi(on) {
    mic.setAttribute("aria-pressed", String(on));
    mic.querySelector("span").textContent = on ? "Dinlemeyi durdur" : "Konuşmaya başla";
    langSel.disabled = on;
    stat.textContent = on ? "Dinleniyor… konuşabilirsin" : "Hazır";
    stat.classList.toggle("is-on", on);
    if (!on) interim.textContent = "";
  }
  function startRec() {
    rec = new SR();
    rec.lang = langSel.value;
    rec.continuous = !isAndroid;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.onstart = function () { startedAt = Date.now(); setUi(true); };
    rec.onresult = function (e) {
      var tmp = "";
      for (var i = e.resultIndex; i < e.results.length; i++) {
        var r = e.results[i];
        if (r.isFinal) append(r[0].transcript);
        else tmp += r[0].transcript;
      }
      interim.textContent = tmp;
      restarts = 0;
    };
    rec.onerror = function (e) {
      var er = e.error;
      if (er === "no-speech" || er === "aborted") return;
      want = false;
      var map = {
        "not-allowed": MT.errorInfo({ name: "NotAllowedError" }, "Mikrofon"),
        "service-not-allowed": { type: "error", title: "Ses tanıma hizmeti kapalı", html: "Tarayıcı ses tanıma hizmetine izin vermiyor. Chrome veya Edge'in güncel sürümünü dene; Brave ve bazı gizlilik eklentileri bu hizmeti engeller." },
        "audio-capture": MT.errorInfo({ name: "NotFoundError" }, "Mikrofon"),
        "network": { type: "error", title: "Ses tanıma sunucusuna ulaşılamadı", html: "Chrome ve Edge konuşmayı yazıya çevirmek için internet bağlantısı kullanır. Bağlantını kontrol et. Brave tarayıcıda bu özellik çalışmaz." },
        "language-not-supported": { type: "error", title: "Bu dil desteklenmiyor", html: "Seçilen dil bu tarayıcıda tanınmıyor. Türkçe (tr-TR) seçip tekrar dene." }
      };
      MT.state(st, map[er] || { type: "error", title: "Ses tanıma durdu", html: "Hata: " + MT.esc(er) });
    };
    rec.onend = function () {
      if (interim.textContent) { append(interim.textContent); interim.textContent = ""; }
      if (want && restarts < 30) { restarts++; clearTimeout(timer); timer = setTimeout(function () { try { startRec(); } catch (x) { want = false; setUi(false); } }, 250); }
      else { want = false; setUi(false); }
    };
    rec.start();
  }
  mic.addEventListener("click", function () {
    if (want) { want = false; try { rec.stop(); } catch (e) {} setUi(false); if (ta.value.trim()) UI.done("Metnin hazır"); return; }
    MT.state(st, null); want = true; restarts = 0;
    try { startRec(); UI.track("tool_use", { tool: "sesi-yaziya-cevirme", lang: langSel.value }); }
    catch (e) { want = false; MT.state(st, { type: "error", title: "Başlatılamadı", html: MT.esc(e.message) }); }
  });
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); mic.click(); }
  });
  $("#copy").addEventListener("click", function () { if (!ta.value.trim()) return UI.toast("Kopyalanacak metin yok"); UI.copy(ta.value); });
  $("#dl").addEventListener("click", function () {
    if (!ta.value.trim()) return UI.toast("İndirilecek metin yok");
    UI.download(new Blob(["﻿" + ta.value.replace(/\n/g, "\r\n")], { type: "text/plain;charset=utf-8" }), "sesli-yazi_" + MT.stamp() + ".txt");
  });
  $("#clr").addEventListener("click", function () { if (!ta.value || confirm("Metin silinsin mi?")) { ta.value = ""; save(); } });
  $("#cmds").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-p]"); if (!b) return;
    var p = b.getAttribute("data-p").replace(/\\n/g, "\n"), prev = ta.value;
    ta.value = prev.replace(/ +$/, "") + p + (/\n$/.test(p) ? "" : " "); save(); ta.focus();
  });
});
