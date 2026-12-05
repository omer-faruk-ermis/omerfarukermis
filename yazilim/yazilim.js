/* /yazilim landing: yapay zekâ sınıflandırma demosu + proje maliyeti hesaplayıcı.
   Her şey tarayıcıda, hazır verilerle çalışır. Hiçbir veri gönderilmez. */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================= DEMO ================= */
  var CAT = {
    fatura: { label: "Fatura / iade", chip: "b", dep: "Muhasebe" },
    teklif: { label: "Teklif talebi", chip: "g", dep: "Satış" },
    destek: { label: "Teknik destek", chip: "m", dep: "Destek ekibi" },
    sikayet: { label: "Şikâyet", chip: "r", dep: "Müşteri hizmetleri + yönetici" },
    ortak: { label: "İş ortaklığı", chip: "g", dep: "Satış · bayi kanalı" },
    tesekkur: { label: "Olumlu geri bildirim", chip: "g", dep: "Pazarlama" },
    genel: { label: "Genel soru", chip: "m", dep: "Müşteri hizmetleri" }
  };
  var PRI = { acil: ["Acil", "r"], yuksek: ["Yüksek", "a"], orta: ["Orta", "m"], dusuk: ["Düşük", "m"] };
  var SAMPLES = [
    { cat: "fatura", pri: "yuksek", conf: 94, sent: "rahatsız ama kibar", ms: 0.8,
      sum: "Müşteri aynı sipariş için iki fatura ve iki tahsilat bildiriyor, birinin iadesini istiyor. Ton: rahatsız ama kibar.",
      draft: "Merhaba, bildiriminiz için teşekkür ederiz. Siparişinizi kontrol ettik; mükerrer tahsilatın iadesini bugün başlatıyoruz, 3-5 iş günü içinde kartınıza yansır. İade dekontunu bu yazışmaya ekleyeceğiz." },
    { cat: "teklif", pri: "yuksek", conf: 97, sent: "olumlu", ms: 0.7,
      sum: "40 kişilik bir firma, Excel'deki müşteri ve teklif takibini panele taşımak istiyor. Sıcak satış fırsatı; süre ve fiyat soruyor.",
      draft: "Merhaba, ilginiz için teşekkürler. Doğru fiyat verebilmek için mevcut Excel yapınızı 30 dakikalık bir görüşmede görmek isteriz. Bu hafta Salı 14:00 ya da Perşembe 10:00 size uyar mı?" },
    { cat: "destek", pri: "orta", conf: 91, sent: "nötr", ms: 0.6,
      sum: "Kullanıcı giriş yapamıyor, şifre sıfırlama e-postası ulaşmıyor; spam klasörünü kontrol etmiş.",
      draft: "Merhaba, e-posta adresinizi kontrol ettik ve sıfırlama bağlantısını yeniden gönderdik. 5 dakika içinde gelmezse bu mesaja yanıt verin, hesabınızı telefonla doğrulayıp elle açalım." },
    { cat: "sikayet", pri: "acil", conf: 96, sent: "öfkeli", ms: 0.9,
      sum: "Üçüncü kez yazan müşteri, kargosunun 10 gündür aynı şubede beklediğini ve dönüş alamadığını söylüyor. Kaybetme riski yüksek.",
      draft: "Haklısınız, bu kadar beklemeniz kabul edilemez ve özür dileriz. Kargo firmasıyla şu an görüşüyoruz; en geç bugün 17:00'ye kadar size takip numarası ve kesin teslim günüyle dönüyoruz." },
    { cat: "ortak", pri: "orta", conf: 89, sent: "olumlu", ms: 0.7,
      sum: "İzmir'de iki mağazası olan bir işletme bayilik şartlarını soruyor.",
      draft: "Merhaba, bayilik ilginiz için teşekkürler. Şartlarımızı ve fiyat listemizi içeren dosyayı e-posta adresinize göndermek isteriz; mağazalarınızın adını ve bir e-posta adresini paylaşır mısınız?" }
  ];
  /* Kural sırası önemli: önce net şikâyet işaretleri, sonra iş birliği, sonra satış.
     Türkçe harfler \b ile çalışmadığı için kelime sınırını elle yazıyoruz. */
  var B = "(^|[^a-zçğıöşüâî])", E = "([^a-zçğıöşüâî]|$)";
  var RULES = [
    ["sikayet", /rezalet|şikay|şikâyet|kimse (dönüş|dönmüyor|cevap|aramıyor|ilgilenmiyor)|cevap (yok|vermiyor)|bıktım|kabul edilemez|berbat|hâlâ|hala (bekl|gelmedi|ulaşmadı|çözülmedi)|\d+\.? ?(kez|kere) yazıyorum|kaç (kez|kere)|\d+ ?(gündür|haftadır|aydır)|gecikti|gecikme/],
    ["ortak", /bayi|iş birliği|işbirliği|ortaklık|distribüt|toptan|tedarikçi/],
    ["teklif", /teklif|fiyat|ne kadar|bütçe|ücretlendir|satın al|paket|demo/],
    /* arıza kelimeleri, "sistem/panel" gibi satış kelimelerinden önce gelir */
    ["destek", /giriş|şifre|hata|çalışmıyor|açılmıyor|bağlan|yüklen|güncelle|sorun|bozuk|donuyor|yavaş|görünmüyor/],
    ["teklif", /proje|sistem|panel|yazılım|lazım|istiyoruz|istiyorum|kişilik|firma|şirket|ihtiyacımız|takip edecek/],
    ["fatura", new RegExp("fatura|iade|tahsil|ücret|" + B + "para(m|mı|yı)?" + E + "|kart(ım|tan|ımdan)|ödeme|çekildi|indirim")],
    ["tesekkur", /harika|teşekkür|memnun|süper|eline sağlık|elinize sağlık|bayıldım|çok iyi/]
  ];
  var DRAFT = {
    fatura: "Merhaba, bildiriminiz için teşekkürler. Ödeme kaydınızı kontrol edip bugün içinde size net bir bilgiyle döneceğiz. Sipariş ya da fatura numaranızı paylaşırsanız süreç hızlanır.",
    teklif: "Merhaba, ilginiz için teşekkürler. İhtiyacınızı netleştirmek için 30 dakikalık bir görüşme ayarlayalım; size uygun iki gün ve saat yazar mısınız?",
    destek: "Merhaba, sorunu yaşadığınız ekranın görüntüsünü ve kullandığınız cihazı paylaşabilir misiniz? Ekibimiz kayıtları kontrol edip size dönecek.",
    sikayet: "Yaşadığınız sorun için özür dileriz. Talebiniz öncelikli olarak yöneticimize iletildi; bugün içinde sizi arayıp çözüm planını paylaşacağız.",
    ortak: "Merhaba, iş birliği ilginiz için teşekkürler. Şartlarımızı içeren dosyayı göndermek için firma adınızı ve e-posta adresinizi paylaşır mısınız?",
    tesekkur: "Güzel sözleriniz için çok teşekkür ederiz! Yorumunuzu ekibimizle paylaşıyoruz; bir ihtiyacınız olursa buradayız.",
    genel: "Merhaba, mesajınız için teşekkürler. Doğru kişiye ilettik; en kısa sürede size dönüş yapacağız."
  };
  var TOPIC = { fatura: "fatura ve ödeme", teklif: "yeni bir iş talebi", destek: "teknik bir sorun", sikayet: "yaşadığı bir sorun", ortak: "iş birliği" };

  function classify(text) {
    var t = text.toLocaleLowerCase("tr-TR"), cat = "genel";
    for (var i = 0; i < RULES.length; i++) { if (RULES[i][1].test(t)) { cat = RULES[i][0]; break; } }
    var bang = (text.match(/!/g) || []).length, urgent = /acil|hemen|derhal|bugün/.test(t);
    var pri = cat === "sikayet" ? (bang || urgent || /(kez|kere) yazıyorum/.test(t) ? "acil" : "yuksek") :
      cat === "teklif" ? "yuksek" : urgent ? "yuksek" : (cat === "genel" || cat === "tesekkur") ? "dusuk" : "orta";
    var sent = cat === "sikayet" ? (bang ? "öfkeli" : "rahatsız") : cat === "tesekkur" ? "olumlu" : /teşekkür|rica|lütfen|merhaba|iyi günler/.test(t) ? "kibar" : "nötr";
    var short = text.trim().replace(/\s+/g, " ");
    if (short.length > 110) short = short.slice(0, 107) + "…";
    var q = "\"" + short + "\"";
    var sum = cat === "genel" ? "Müşteri genel bir soru soruyor: " + q + " Ton: " + sent + "." :
      cat === "tesekkur" ? "Müşteri memnuniyetini paylaşıyor: " + q :
      "Müşteri " + TOPIC[cat] + " hakkında yazıyor: " + q + " Ton: " + sent + ".";
    return { cat: cat, pri: pri, sent: sent, ms: 0.6 + Math.random() * 0.4,
      conf: cat === "genel" ? 58 : Math.min(90, 76 + Math.min(12, short.length / 10 | 0)), sum: sum, draft: DRAFT[cat] };
  }

  function chip(label, kind) { return '<span class="chip chip--' + kind + '">' + label + "</span>"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function jsonOf(r, text) {
    var o = { kategori: CAT[r.cat].label, oncelik: PRI[r.pri][0].toLocaleLowerCase("tr-TR"), ton: r.sent, yonlendir: CAT[r.cat].dep, guven: +(r.conf / 100).toFixed(2), ozet: r.sum, yanit_taslagi: r.draft, insan_onayi: true };
    return esc(JSON.stringify(o, null, 2)).replace(/&quot;([a-z_]+)&quot;:/g, '<span class="k">"$1"</span>:').replace(/: &quot;(.*?)&quot;/g, ': <span class="s">"$1"</span>');
  }

  function initDemo() {
    var root = $("#demo"); if (!root) return;
    var el = { status: $("#aiStatus"), quote: $("#aiQuote"), cat: $("#aiCat"), pri: $("#aiPri"), dep: $("#aiDep"), conf: $("#aiConf"), confT: $("#aiConfT"), sum: $("#aiSum"), draft: $("#aiDraft"), json: $("#aiJson"), jsonBtn: $("#aiJsonBtn"), approve: $("#aiApprove") };
    var msgs = $$("#msgList .msg"), timer = null, typer = null, auto = null, current = null, currentText = "", userTouched = false;

    function render(r, text, animate) {
      clearTimeout(timer); clearInterval(typer);
      current = r; currentText = text;
      el.quote.textContent = text;
      var finish = function () {
        el.status.innerHTML = '<span class="live-dot"></span>Analiz tamam · ' + UIfmt(r.ms) + " sn";
        el.cat.innerHTML = chip(CAT[r.cat].label, CAT[r.cat].chip);
        el.pri.innerHTML = chip(PRI[r.pri][0], PRI[r.pri][1]);
        el.dep.textContent = CAT[r.cat].dep;
        el.conf.style.setProperty("--p", r.conf + "%"); el.confT.textContent = "%" + r.conf;
        el.sum.textContent = r.sum;
        el.json.innerHTML = jsonOf(r, text);
        el.approve.disabled = false; el.approve.textContent = "Onayla ve gönder";
        if (!animate || reduce) { el.draft.textContent = r.draft; el.draft.classList.remove("caret"); return; }
        var i = 0; el.draft.textContent = ""; el.draft.classList.add("caret");
        typer = setInterval(function () {
          i += 3; el.draft.textContent = r.draft.slice(0, i);
          if (i >= r.draft.length) { clearInterval(typer); el.draft.classList.remove("caret"); }
        }, 22);
      };
      if (!animate) return finish();
      el.status.innerHTML = '<span class="spin" aria-hidden="true"></span>Model çağrılıyor · kategori, öncelik, özet, taslak…';
      el.cat.innerHTML = el.pri.innerHTML = '<span class="chip chip--m">…</span>';
      el.dep.textContent = "…"; el.sum.textContent = ""; el.draft.textContent = "";
      el.conf.style.setProperty("--p", "0%"); el.confT.textContent = "—";
      el.approve.disabled = true;
      timer = setTimeout(finish, 650 + Math.random() * 350);
    }
    function UIfmt(n) { return String(n.toFixed(1)).replace(".", ","); }
    function pick(i, animate) {
      msgs.forEach(function (b, j) { b.setAttribute("aria-pressed", String(i === j)); });
      render(SAMPLES[i], msgs[i].querySelector("p").textContent, animate);
    }
    msgs.forEach(function (b, i) { b.addEventListener("click", function () { userTouched = true; clearInterval(auto); pick(i, true); }); });
    $("#ownForm").addEventListener("submit", function (e) {
      e.preventDefault(); userTouched = true; clearInterval(auto);
      var v = $("#ownMsg").value.trim();
      if (v.length < 6) { if (window.UI) UI.toast("Birkaç kelimelik bir müşteri mesajı yazın"); $("#ownMsg").focus(); return; }
      msgs.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      render(classify(v), v, true);
      if (window.UI) UI.track("ai_demo_custom", {});
    });
    el.jsonBtn.addEventListener("click", function () {
      var open = el.json.hidden; el.json.hidden = !open; el.jsonBtn.setAttribute("aria-expanded", String(open));
      el.jsonBtn.textContent = open ? "JSON'u gizle" : "JSON çıktısı";
    });
    el.approve.addEventListener("click", function () {
      el.approve.textContent = "Gönderildi ✓ (demo)"; el.approve.disabled = true;
      var c = $("#demoCount"); var n = parseInt(c.textContent, 10); if (n > 0) c.textContent = (n - 1) + " yeni";
    });
    pick(0, false);
    /* kullanıcı dokunana kadar örnekler arasında dolaş */
    if (!reduce && "IntersectionObserver" in window) {
      var k = 0, visible = false;
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(root);
      auto = setInterval(function () { if (userTouched || !visible || document.hidden) return; k = (k + 1) % msgs.length; pick(k, true); }, 7000);
    }
  }

  /* ================= ESTIMATOR ================= */
  /* floor = paket / hizmet kartındaki "başlangıç" fiyatı. Hesaplayıcı bunun altında rakam göstermez.
     Süre: analiz 1 hafta + 2 haftalık geliştirme sprintleri + yayın. */
  var TYPES = {
    site: { name: "Kurumsal site / landing", base: 26000, unit: 2500, floor: 25000, unitName: "Sayfa sayısı", unitShort: "sayfa", hint: "ana sayfa, hizmetler, iletişim…", min: 1, max: 20, def: 5, w0: 1, wu: 0.18 },
    panel: { name: "Web yazılımı / panel", base: 90000, unit: 15000, floor: 120000, unitName: "Modül sayısı", unitShort: "modül", hint: "müşteri, teklif, stok, rapor…", min: 1, max: 15, def: 4, w0: 3, wu: 1 },
    crm: { name: "CRM / ERP entegrasyonu", base: 90000, unit: 9000, floor: 90000, unitName: "Modül sayısı", unitShort: "modül", hint: "müşteri, fırsat, teklif, sözleşme…", min: 1, max: 15, def: 4, w0: 3, wu: 0.9 },
    ai: { name: "Yapay zekâ entegrasyonu", base: 60000, unit: 0, floor: 60000, unitName: "Kullanım senaryosu", unitShort: "senaryo", hint: "", min: 1, max: 1, def: 1, w0: 3, wu: 0 },
    auto: { name: "Süreç otomasyonu", base: 30000, unit: 9000, floor: 30000, unitName: "Otomasyon akışı", unitShort: "akış", hint: "ör. form → tablo → bildirim = 1", min: 1, max: 10, def: 2, w0: 1, wu: 0.6 }
  };
  var INT = { pay: ["Online ödeme", 14000, 0.6], msg: ["WhatsApp / SMS", 9000, 0.4], erp: ["ERP / muhasebe", 28000, 1.2], mail: ["E-posta servisi", 5000, 0.2], api: ["Harici API", 12000, 0.6], excel: ["Excel veri taşıma", 10000, 0.6] };
  var AI = { bot: ["Chatbot", 35000, 1.5], doc: ["Belge okuma", 38000, 1.5], cls: ["Sınıflandırma / özet", 24000, 1], rep: ["Otomatik rapor", 20000, 0.8], agent: ["Ajan", 55000, 2] };
  var URG = { flex: ["Esnek", 0.95, 1.3], normal: ["Normal", 1, 1], rush: ["Acil", 1.3, 0.75] };

  function n0(n) { return new Intl.NumberFormat("tr-TR").format(n); }
  function tl(n) { return n0(n) + " TL"; }
  function range(lo, hi) { return n0(lo) + "–" + n0(hi) + " TL"; }
  function round5(n) { return Math.round(n / 5000) * 5000; }

  function initEstimator() {
    var form = $("#est"); if (!form) return;
    var size = $("#size"), out = $("#sizeOut"), lastType = null, sizeQ = size.closest(".est-q");
    function val(name) { var c = form.querySelector('input[name="' + name + '"]:checked'); return c ? c.value : null; }
    function vals(name) { return $$('input[name="' + name + '"]:checked', form).map(function (i) { return i.value; }); }

    function calc() {
      var type = val("type"), T = TYPES[type];
      if (type !== lastType) {
        lastType = type; sizeQ.hidden = type === "ai";
        size.min = T.min; size.max = T.max; size.value = T.def;
        $("#sizeLabel").textContent = T.unitName; $("#sizeHint").textContent = T.hint;
        sizeQ.querySelector(".range-ticks span:last-child").textContent = T.max;
      }
      var ais = vals("ai"), lines = [], total, weeks;
      if (type === "ai") {
        /* senaryo sayısı = işaretlenen yapay zekâ özelliği; ilki temel bedelde */
        total = T.base; weeks = T.w0;
        lines.push([T.name + " · " + Math.max(1, ais.length) + " senaryo", T.base]);
      } else {
        var n = +size.value; out.value = n; out.textContent = n;
        total = T.base + T.unit * Math.max(0, n - 1); weeks = T.w0 + T.wu * Math.max(0, n - 1);
        lines.push([T.name + " · " + n + " " + T.unitShort, total]);
      }
      vals("int").forEach(function (k) { total += INT[k][1]; weeks += INT[k][2]; lines.push([INT[k][0], INT[k][1]]); });
      ais.forEach(function (k, i) {
        var inBase = type === "ai" && i === 0, cost = inBase ? 0 : AI[k][1];
        total += cost; weeks += inBase ? 0 : AI[k][2];
        lines.push([AI[k][0] + (inBase ? " (temel bedelde)" : ""), cost]);
      });
      if (type === "ai" && !ais.length) lines.push(["4. sorudan bir senaryo seçin", 0]);
      var u = URG[val("urg") || "normal"];
      total *= u[1]; weeks *= u[2];
      if (u[1] !== 1) lines.push([u[0] + " takvim", u[1] > 1 ? "+%" + Math.round((u[1] - 1) * 100) : "−%" + Math.round((1 - u[1]) * 100)]);
      var lo = Math.max(T.floor, round5(total * 0.9)), hi = Math.max(round5(total * 1.3), round5(lo * 1.25));
      var wk = Math.max(1, Math.round(weeks)), wkHi = Math.max(wk + 1, Math.round(weeks * 1.3));
      var sprints = Math.max(1, Math.ceil((wk - 1) / 2));
      $("#estRange").textContent = range(lo, hi);
      var pk = $("#estPeek"); if (pk) pk.textContent = range(lo, hi);
      $("#estWeeks").textContent = wk + "-" + wkHi + " hafta";
      $("#estSprints").textContent = String(sprints);
      $("#estBreak").innerHTML = lines.map(function (l) { return "<li><span>" + esc(l[0]) + "</span><b>" + (typeof l[1] === "number" ? (l[1] ? "~" + tl(Math.round(l[1] / 1000) * 1000) : "—") : l[1]) + "</b></li>"; }).join("");
      var host = type === "site" ? "0-300 TL" : "750-2.500 TL", aiRun = ais.length || type === "ai" ? " + yapay zekâ API kullanımı ~1.000-6.000 TL (hacme göre)" : "";
      $("#estRun").innerHTML = "<b>Aylık işletme tahmini:</b> sunucu " + host + aiRun + ". Bu ücretler doğrudan sizin hesabınızdan ödenir.";

      var summary = [
        "Merhaba Ömer, sitendeki hesaplayıcıdan geliyorum.",
        "Proje türü: " + T.name,
        type === "ai" ? "Senaryo sayısı: " + Math.max(1, ais.length) : T.unitName + ": " + size.value,
        "Entegrasyonlar: " + (vals("int").map(function (k) { return INT[k][0]; }).join(", ") || "yok"),
        "Yapay zekâ: " + (ais.map(function (k) { return AI[k][0]; }).join(", ") || "yok"),
        "Takvim: " + u[0],
        "Tahmin: " + range(lo, hi) + ", " + wk + "-" + wkHi + " hafta, " + sprints + " sprint",
        "Kısaca işimiz: "
      ].join("\n");
      $("#estWa").href = window.UI ? UI.wa(summary) : "https://wa.me/905535846263?text=" + encodeURIComponent(summary);
      $("#estMail").href = "mailto:omerfarukermis171@gmail.com?subject=" + encodeURIComponent("Proje maliyeti tahmini — " + T.name) + "&body=" + encodeURIComponent(summary);
    }
    form.addEventListener("input", calc);
    form.addEventListener("change", calc);
    $("#estWa").addEventListener("click", function () { if (window.UI) UI.track("generate_lead", { method: "whatsapp", source: "estimator" }); });
    $("#estMail").addEventListener("click", function () { if (window.UI) UI.track("generate_lead", { method: "email", source: "estimator" }); });
    calc();
  }

  /* mobilde demo varsayılan kapalı: fiyata ulaşmak için 4 ekran kaydırmasın */
  function initDemoWrap() {
    var d = $(".demo-wrap"); if (!d) return;
    if (window.matchMedia && matchMedia("(max-width: 640px)").matches) d.open = false;
  }

  function init() { initDemoWrap(); initDemo(); initEstimator(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
