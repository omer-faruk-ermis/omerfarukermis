/* Kelime sayacı — sayfa davranışı */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.getElementById(s); };
  var S = window.TRSayac, txt = $("txt"), KEY = "ks-draft", GKEY = "ks-goal";
  var nf = new Intl.NumberFormat("tr-TR"), nf1 = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
  var SAMPLE = "Kelime sayacı, yazdığın metnin uzunluğunu anında ölçer. Ödev hazırlarken öğretmenin istediği 500 kelimeyi tutturdun mu? Blog yazısında ana anahtar kelimeyi kaç kez kullandın? Bu sorular artık tahmin işi değil.\n\nAraç Türkçe yazıma göre çalışır: Ankara'da tek kelime, çay-şeker tek kelime, 1.250,50 da tek kelimedir. Dr. Ayşe Yılmaz gibi kısaltmalar cümleyi bölmez. Metin tarayıcıda kalır ve hiçbir sunucuya gönderilmez.";
  var raf = 0, wpm = 200;

  function update() {
    raf = 0;
    var v = txt.value, kwOpts = { includeStop: $("kwStop").checked, minLength: $("kwShort").checked ? 1 : 3, wpm: wpm, limit: 10 };
    var a = S.analyze(v, kwOpts);
    $("s-words").textContent = nf.format(a.words);
    $("s-chars").textContent = nf.format(a.chars);
    $("s-nospace").textContent = nf.format(a.charsNoSpace);
    $("s-sent").textContent = nf.format(a.sentences);
    $("s-para").textContent = nf.format(a.paragraphs);
    $("s-read").textContent = S.duration(a.readingSeconds);
    $("s-speak").textContent = S.duration(a.speakingSeconds);
    $("s-syl").textContent = nf.format(a.syllables);
    var g = parseInt($("goal").value, 10);
    $("peek").textContent = nf.format(a.words) + (g > 0 ? " / " + nf.format(g) : "") + " kelime · " + nf.format(a.chars) + " karakter";
    $("d-uniq").textContent = nf.format(a.unique);
    $("d-letters").textContent = nf.format(a.letters);
    $("d-lines").textContent = nf.format(v ? a.lines : 0);
    $("d-avg").textContent = nf1.format(a.avgWordLength) + " harf";
    $("d-avgs").textContent = a.sentences ? nf1.format(a.words / a.sentences) + " kelime" : "0";
    $("d-long").textContent = a.longest || "—";
    renderKw(a.keywords);
    renderGoal(a.words);
    try { if (v.length < 500000) localStorage.setItem(KEY, v); } catch (e) {}
  }
  function schedule() { if (!raf) raf = requestAnimationFrame(update); }

  function renderKw(list) {
    var ol = $("kw");
    if (!list.length) { ol.innerHTML = '<li class="kw-empty">Metin yazınca burada kelime yoğunluğu görünür.</li>'; return; }
    var max = list[0].count;
    ol.innerHTML = list.map(function (k) {
      return '<li><span class="w" title="' + esc(k.word) + '">' + esc(k.word) + '</span><span class="bar"><i style="--p:' + (k.count / max * 100).toFixed(1) + '%"></i></span><span class="n">' + k.count + " · %" + nf1.format(k.density) + "</span></li>";
    }).join("");
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function renderGoal(words) {
    var g = parseInt($("goal").value, 10);
    var bar = $("goalBar"), wrap = bar.parentNode;
    document.querySelectorAll("[data-goal]").forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.goal === g)); });
    if (!(g > 0)) { bar.style.setProperty("--p", "0%"); $("goalPct").textContent = "%0"; $("goalLeft").textContent = "Hedef seç"; wrap.classList.remove("is-done"); return; }
    var p = Math.min(100, words / g * 100);
    bar.style.setProperty("--p", p.toFixed(1) + "%");
    $("goalPct").textContent = "%" + Math.floor(words / g * 100);
    $("goalLeft").textContent = words >= g ? (words === g ? "Tam hedefte" : nf.format(words - g) + " kelime fazla") : nf.format(g - words) + " kelime kaldı";
    wrap.classList.toggle("is-done", words >= g);
  }

  txt.addEventListener("input", schedule);
  $("kwStop").addEventListener("change", schedule);
  $("kwShort").addEventListener("change", schedule);
  $("wpm").addEventListener("change", function () { wpm = +this.value; schedule(); });
  $("goal").addEventListener("input", function () { try { localStorage.setItem(GKEY, this.value); } catch (e) {} schedule(); });
  $("goalChips").addEventListener("click", function (e) {
    var b = e.target.closest("[data-goal]"); if (!b) return;
    $("goal").value = b.dataset.goal; try { localStorage.setItem(GKEY, b.dataset.goal); } catch (er) {} schedule();
  });
  $("sample").addEventListener("click", function () { txt.value = SAMPLE; schedule(); txt.focus(); });
  $("copy").addEventListener("click", function () { if (txt.value) UI.copy(txt.value); else UI.toast("Kopyalanacak metin yok"); });
  $("clear").addEventListener("click", function () { txt.value = ""; try { localStorage.removeItem(KEY); } catch (e) {} schedule(); txt.focus(); });
  $("open").addEventListener("click", function () { $("file").click(); });
  $("file").addEventListener("change", function () {
    var f = this.files[0]; if (!f) return;
    if (f.size > 5 * 1024 * 1024) { UI.toast("Dosya 5 MB'tan büyük"); return; }
    f.text().then(function (t) {
      if (/\.html?$/i.test(f.name)) { var d = new DOMParser().parseFromString(t, "text/html"); t = d.body ? d.body.innerText || d.body.textContent : t; }
      txt.value = t; schedule();
    });
    this.value = "";
  });

  try { txt.value = localStorage.getItem(KEY) || ""; $("goal").value = localStorage.getItem(GKEY) || ""; } catch (e) {}
  update();
  var used = false;
  txt.addEventListener("input", function () { if (!used) { used = true; UI.track("tool_use", { tool: "kelime-sayaci" }); } });
});
