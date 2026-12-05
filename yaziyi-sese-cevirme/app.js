/* Yazıyı sese çevirme: Web Speech API (speechSynthesis), Türkçe ses seçimi, hız/ton, okunan kelimeyi vurgulama. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$;
  var st = $("#st"), ta = $("#text"), reader = $("#reader"), vSel = $("#voice"), allL = $("#allLang");
  var playB = $("#play"), pauseB = $("#pause"), stopB = $("#stop"), rate = $("#rate"), pitch = $("#pitch"), vol = $("#vol");
  var synth = window.speechSynthesis, voices = [], chunks = [], ci = 0, words = [], spans = [], speaking = false, gotBoundary = false, lastWord = null, runId = 0;

  function counter() { $("#chars").textContent = UI.fmt(ta.value.length) + " karakter · ≈ " + Math.max(1, Math.round(ta.value.trim().split(/\s+/).filter(Boolean).length / (140 * +rate.value) * 60)) + " sn"; }
  ta.addEventListener("input", counter);
  [rate, pitch, vol].forEach(function (r) { r.addEventListener("input", function () { $("#" + r.id + "O").textContent = r.id === "vol" ? Math.round(r.value * 100) + "%" : UI.fmt(+r.value, 1) + "×"; counter(); }); });
  counter();

  if (!synth || typeof window.SpeechSynthesisUtterance !== "function") {
    MT.state(st, { type: "error", title: "Tarayıcın metin seslendirmeyi desteklemiyor", html: "Chrome, Edge, Safari ya da Firefox'un güncel sürümüyle aç. Instagram, TikTok gibi uygulama içi tarayıcılarda bu özellik kapalı olabilir." });
    playB.disabled = true; return;
  }

  /* ---- sesler ---- */
  function isTr(v) { return /^tr([-_]|$)/i.test(v.lang); }
  function loadVoices() {
    voices = synth.getVoices() || [];
    var prev = vSel.value, tr = voices.filter(isTr), list = allL.checked || !tr.length ? voices.slice() : tr;
    list.sort(function (a, b) { return (isTr(b) - isTr(a)) || (b.localService === false) - (a.localService === false) || a.name.localeCompare(b.name); });
    vSel.innerHTML = list.map(function (v) {
      var i = voices.indexOf(v);
      return '<option value="' + i + '">' + MT.esc(v.name.replace(/\s+-\s+.*$/, "") + " · " + v.lang + (v.localService === false ? " · çevrim içi" : "")) + "</option>";
    }).join("") || "<option value=\"\">Ses bulunamadı</option>";
    if (prev && vSel.querySelector('option[value="' + prev + '"]')) vSel.value = prev;
    $("#vCount").textContent = tr.length ? tr.length + " Türkçe ses bulundu" : voices.length ? "Türkçe ses yok · " + voices.length + " başka dil" : "Sesler yükleniyor…";
    if (voices.length && !tr.length) MT.state(st, { type: "warn", title: "Bu cihazda Türkçe ses yüklü değil", html: "Metin başka dildeki bir sesle okunur ve aksanlı çıkar. Türkçe ses eklemek için: <b>Windows</b> Ayarlar › Saat ve dil › Konuşma › Ses ekle › Türkçe. <b>Android</b> Ayarlar › Metin okuma çıkışı › Google › Dil: Türkçe. <b>iPhone</b> Ayarlar › Erişilebilirlik › Seslendirilen İçerik › Sesler › Türkçe. Chrome'da “Google Türkçe” sesi internet varken otomatik gelir." });
    else if (tr.length) MT.state(st, null);
  }
  loadVoices();
  if (synth.addEventListener) synth.addEventListener("voiceschanged", loadVoices); else synth.onvoiceschanged = loadVoices;
  var tries = 0, poll = setInterval(function () { if (voices.length || ++tries > 20) clearInterval(poll); else loadVoices(); }, 250);
  allL.addEventListener("change", loadVoices);

  /* ---- metni parçala ---- */
  function split(text) {
    var out = [], re = /[^.!?…;:\n]+[.!?…;:]*[\s\n]*|\n+/g, m;
    while ((m = re.exec(text))) {
      var s = m[0], start = m.index;
      if (!s.trim()) continue;
      /* çok uzun cümleyi virgüllerden böl (Chrome'un 15 sn kesme hatasına karşı) */
      while (s.length > 220) {
        var cut = s.lastIndexOf(",", 200); if (cut < 60) cut = s.lastIndexOf(" ", 200); if (cut < 60) cut = 200;
        out.push({ t: s.slice(0, cut + 1), o: start }); start += cut + 1; s = s.slice(cut + 1);
      }
      out.push({ t: s, o: start });
    }
    return out;
  }
  function renderReader(text) {
    words = []; var re = /\S+/g, m, h = "", last = 0;
    while ((m = re.exec(text))) {
      h += MT.esc(text.slice(last, m.index)) + '<span data-i="' + words.length + '">' + MT.esc(m[0]) + "</span>";
      words.push([m.index, m.index + m[0].length]); last = m.index + m[0].length;
    }
    h += MT.esc(text.slice(last));
    reader.innerHTML = h;
    spans = reader.querySelectorAll("span[data-i]");
  }
  function wordAt(off) {
    var lo = 0, hi = words.length - 1;
    while (lo <= hi) { var mid = (lo + hi) >> 1; if (words[mid][1] <= off) lo = mid + 1; else if (words[mid][0] > off) hi = mid - 1; else return mid; }
    return Math.min(lo, words.length - 1);
  }
  function mark(i) {
    if (lastWord !== null && spans[lastWord]) spans[lastWord].classList.remove("is-on");
    if (spans[i]) { spans[i].classList.add("is-on"); lastWord = i; var r = spans[i].offsetTop - reader.scrollTop; if (r < 20 || r > reader.clientHeight - 40) reader.scrollTop = spans[i].offsetTop - reader.clientHeight / 3; }
  }
  function markSentence(c) {
    Array.prototype.forEach.call(reader.querySelectorAll(".is-sent"), function (e) { e.classList.remove("is-sent"); });
    if (!c) return;
    var a = wordAt(c.o), b = wordAt(c.o + c.t.trimEnd().length - 1);
    for (var i = a; i <= b; i++) if (spans[i]) spans[i].classList.add("is-sent");
  }

  /* ---- oynatma ---- */
  function setUi(mode) {
    speaking = mode !== "idle";
    playB.hidden = speaking; pauseB.hidden = stopB.hidden = !speaking;
    pauseB.textContent = mode === "paused" ? "Devam et" : "Duraklat";
    ta.hidden = speaking; reader.hidden = !speaking;
    [vSel, allL].forEach(function (e) { e.disabled = speaking; });
  }
  function speakNext(id) {
    if (id !== runId) return;
    if (ci >= chunks.length) { finish(true); return; }
    var c = chunks[ci], u = new SpeechSynthesisUtterance(c.t), v = voices[+vSel.value];
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "tr-TR";
    u.rate = +rate.value; u.pitch = +pitch.value; u.volume = +vol.value;
    markSentence(c);
    var firstW = wordAt(c.o); if (!gotBoundary) mark(firstW);
    u.onboundary = function (e) { if (id !== runId) return; if (e.name && e.name !== "word") return; gotBoundary = true; mark(wordAt(c.o + e.charIndex)); };
    u.onend = function () { if (id !== runId) return; ci++; speakNext(id); };
    u.onerror = function (e) {
      if (id !== runId || e.error === "interrupted" || e.error === "canceled") return;
      finish(false);
      MT.state(st, { type: "error", title: "Seslendirme durdu", html: e.error === "not-allowed" ? "Tarayıcı sesi otomatik başlatmaya izin vermedi. Oku düğmesine tekrar bas." : e.error === "network" ? "Çevrim içi ses için internet bağlantısı gerekiyor. Listeden “çevrim içi” yazmayan bir ses seç." : e.error === "synthesis-unavailable" || e.error === "voice-unavailable" ? "Seçilen ses kullanılamıyor. Listeden başka bir ses seç." : "Hata: " + MT.esc(e.error || "bilinmiyor") });
    };
    synth.speak(u);
  }
  function finish(done) {
    runId++; synth.cancel(); setUi("idle"); lastWord = null;
    if (done) { UI.done("Okuma bitti"); UI.track("tool_use", { tool: "yaziyi-sese-cevirme", chars: ta.value.length }); }
  }
  playB.addEventListener("click", function () {
    var text = ta.value;
    if (!text.trim()) { UI.toast("Önce okunacak metni yaz."); ta.focus(); return; }
    MT.state(st, null);
    synth.cancel();
    chunks = split(text); ci = 0; gotBoundary = false; lastWord = null;
    renderReader(text); setUi("playing"); reader.scrollTop = 0;
    var id = ++runId;
    /* Chrome: cancel sonrası hemen speak bazen yutulur */
    setTimeout(function () { speakNext(id); }, 60);
  });
  pauseB.addEventListener("click", function () {
    if (synth.paused) { synth.resume(); setUi("playing"); } else { synth.pause(); setUi("paused"); }
  });
  stopB.addEventListener("click", function () { finish(false); });
  reader.addEventListener("click", function (e) {
    /* bir kelimeye tıklayınca oradan devam et */
    var s = e.target.closest("span[data-i]"); if (!s) return;
    var off = words[+s.dataset.i][0], idx = 0;
    for (var i = 0; i < chunks.length; i++) if (chunks[i].o <= off) idx = i;
    runId++; synth.cancel(); ci = idx; gotBoundary = false; setUi("playing");
    var id = runId; setTimeout(function () { speakNext(id); }, 60);
  });
  ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); playB.click(); } });
  $("#clear").addEventListener("click", function () { ta.value = ""; counter(); ta.focus(); });
  $("#sample").addEventListener("click", function () { ta.value = ta.dataset.sample; counter(); });
  window.addEventListener("beforeunload", function () { synth.cancel(); });
});
