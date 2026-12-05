// Vaka sayfalarını ve /yazilim/projeler/ listesini üretir (statik çıktı; sitede build adımı yok).
// node gen.mjs   -> C:/Youtube/omerfarukermis/yazilim/projeler/** yazar
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = "C:/Youtube/omerfarukermis";
const SITE = "https://www.omerfarukermis.com";
const DATE = "2026-11-06";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const J = (o) => JSON.stringify(o);

const THUMBS = Object.fromEntries(fs.readFileSync(path.join(HERE, "thumbs.html"), "utf8").split(/^@@/m).filter(Boolean).map((b) => { const i = b.indexOf("\n"); return [b.slice(0, i).trim(), b.slice(i + 1).trim()]; }));

export const CASES = [
  { slug: "crm-ve-yapay-zeka-servisi", short: "Kurumsal CRM + yapay zekâ servisi",
    title: "Kurumsal CRM ve Yapay Zekâ Servisi — Vaka Çalışması",
    desc: "Teklif, sözleşme, onay akışı ve proje takibini tek panelde toplayan şirket içi CRM ile ona bağlı ayrı yapay zekâ servisinin mimarisi ve dersleri.",
    eyebrow: "Vaka çalışması · Kurumsal yazılım",
    h1: "Excel'den tek panele: kurumsal CRM ve yanındaki yapay zekâ servisi",
    lead: "Saha operasyonu olan bir B2B şirketin teklif, sözleşme, onay, proje ve personel süreçlerini tek bir yönetim paneline taşıdım. Yapay zekâ işlerini ise CRM'in içine gömmek yerine, CRM'in kontrollü biçimde çağırdığı ayrı bir servis olarak kurdum.",
    meta: [["Rol", "Analiz, mimari, geliştirme"], ["Müşteri", "Bir B2B şirket (gizli)"], ["Yığın", "Laravel · Filament · MySQL"], ["Durum", "CRM canlıda, AI servisi aşamalı"]],
    tags: ["Laravel", "Filament", "LLM"], card: "Teklif, sözleşme, onay akışı ve proje takibi tek panelde; yanında CRM'in çağırdığı ayrı bir yapay zekâ servisi.",
    wa: "Merhaba Ömer, kurumsal CRM ve yapay zekâ servisi vaka çalışmasını inceledim. Benzer bir sistem istiyoruz, görüşebilir miyiz?",
    about: ["CRM yazılımı", "Yapay zekâ entegrasyonu", "Yönetim paneli"] },
  { slug: "sosyal-medya-ajan-paneli", short: "“Merkez” sosyal medya ajan paneli",
    title: "Sosyal Medya Ajan Paneli “Merkez” — Vaka Çalışması",
    desc: "Birden çok hesabın içerik planını, zamanlamasını ve yapay zekâ ajan görevlerini tek ekranda yöneten yerel panelin mimarisi, test ortamı ve kararları.",
    eyebrow: "Vaka çalışması · Ajan + otomasyon",
    h1: "“Merkez”: içerik planı, zamanlama ve ajan görevleri tek ekranda",
    lead: "Birden çok sosyal medya hesabını yönetirken her kanal için ayrı tablo, ayrı not, ayrı hatırlatıcı tutmak sürdürülemez oldu. Kendi bilgisayarımda çalışan bir yönetim paneli ve ona bağlı yapay zekâ ajanları kurdum: plan, metin, görsel ve paylaşım takibi tek yerde.",
    meta: [["Rol", "Tasarım ve geliştirme"], ["Kullanım", "Kendi kanallarım"], ["Yığın", "Node.js · yerel web paneli · LLM"], ["Durum", "Günlük kullanımda"]],
    tags: ["Yerel ajan", "Zamanlama", "Çoklu kanal"], card: "Birden çok hesabın içerik planı, zamanlaması ve ajan görevleri tek ekranda; canlı ve test ortamı ayrı.",
    wa: "Merhaba Ömer, sosyal medya ajan paneli (Merkez) vaka çalışmasını inceledim. Şirketimiz için benzer bir panel istiyoruz.",
    about: ["Sosyal medya yönetimi", "Yapay zekâ ajanları", "İş süreçleri otomasyonu"] },
  { slug: "ai-video-uretim-hatti", short: "Yapay zekâ video üretim hattı",
    title: "Yapay Zekâ Video Üretim Hattı — Vaka Çalışması",
    desc: "Senaryo, seslendirme, görsel, Remotion animasyonu, altyazı ve dikey shorts render'ını adım adım çalıştıran çok kanallı video üretim hattının mimarisi.",
    eyebrow: "Vaka çalışması · Üretim hattı",
    h1: "Senaryodan dikey videoya: yapay zekâ destekli video üretim hattı",
    lead: "Kısa video üretiminde zamanın çoğu yaratıcı kısma değil, tekrarlayan işlere gidiyordu: ses kaydı, kesim, altyazı, format. Bunu her adımı ayrı çalışan, ara çıktıları saklayan ve insan kontrolüne açık bir hatta dönüştürdüm.",
    meta: [["Rol", "Tasarım ve geliştirme"], ["Kullanım", "Birden çok YouTube kanalı"], ["Yığın", "Node.js · Remotion · FFmpeg · LLM/TTS"], ["Durum", "Üretimde kullanılıyor"]],
    tags: ["Remotion", "TTS", "Pipeline"], card: "Senaryodan dikey shorts render'ına kadar adım adım çalışan, birden çok kanala üretim yapan hat.",
    wa: "Merhaba Ömer, yapay zekâ video üretim hattı vaka çalışmasını inceledim. Markamız için benzer bir video hattı kurmak istiyoruz.",
    about: ["Video otomasyonu", "Yapay zekâ", "Remotion"] },
  { slug: "dijital-davetiye-platformu", short: "Dijital davetiye platformu",
    title: "Dijital Davetiye Platformu — Vaka Çalışması",
    desc: "Müzikli, geri sayımlı, konumlu ve galerili dijital davetiyeleri tek linkle yayınlayan, sunucu masrafı olmayan statik platformun mimarisi ve kararları.",
    eyebrow: "Vaka çalışması · Ürün",
    h1: "Tek link, sıfır sunucu: dijital davetiye platformu",
    lead: "Basılı davetiye pahalı, WhatsApp'tan atılan tek bir görsel ise konum, saat ve detaylar için yetersiz. Müzikli, geri sayımlı, haritalı ve galerili davetiyeleri tek linkle yayınlayan, barındırma maliyeti neredeyse sıfır olan bir yapı kurdum.",
    meta: [["Rol", "Ürün, tasarım, geliştirme"], ["Kullanım", "Bu sitede yayında"], ["Yığın", "Statik HTML/CSS/JS · GitHub Pages"], ["Durum", "Satışta"]],
    tags: ["Statik", "Mobil", "Yayında"], card: "Müzikli, geri sayımlı, konumlu davetiyeler; tek link, uygulama indirme yok, sunucu masrafı yok.",
    wa: "Merhaba Ömer, dijital davetiye sayfanı inceledim. Davetiye ya da link ile paylaşılan benzer bir sayfa için bilgi almak istiyorum.", cta2: { href: "/davetiye/", label: "Davetiye paketlerini gör" },
    about: ["Dijital davetiye", "Statik web", "Mobil web"] },
  { slug: "ucretsiz-arac-sitesi", short: "Ücretsiz online araçlar sitesi",
    title: "Ücretsiz Online Araçlar Sitesi — SEO Vaka Çalışması",
    desc: "Dosyaları sunucuya göndermeden tarayıcıda işleyen 80'den fazla araç: bağımlılıksız derleyiciyle yönetilen statik SEO sitesinin mimarisi ve kararları.",
    eyebrow: "Vaka çalışması · SEO + statik site",
    h1: "Sunucusuz, aramadan büyüyen ücretsiz araçlar sitesi",
    lead: "PDF birleştirme, görsel küçültme, KDV ve maaş hesabı gibi araçları dosyayı hiçbir sunucuya göndermeden tarayıcıda çalıştıran bir site kurdum. Amaç: arama motorundan trafik alan, barındırma maliyeti olmayan ve tek kişinin yönetebileceği bir yapı.",
    meta: [["Rol", "Mimari, SEO, geliştirme"], ["Kullanım", "Bu sitede yayında"], ["Yığın", "Statik HTML · Vanilla JS · Node derleyici"], ["Durum", "Yayında, büyüyor"]],
    tags: ["SEO", "Tarayıcı içi", "Yayında"], card: "80'den fazla araç; dosyayı sunucuya göndermeden tarayıcıda işleyen, aramadan trafik alan statik site.",
    wa: "Merhaba Ömer, ücretsiz araçlar sitesi vaka çalışmasını inceledim. SEO odaklı benzer bir site/araç sayfası istiyoruz.",
    about: ["SEO", "Statik site", "Web araçları"] },
  { slug: "sms-api-servisi", short: "SMS gönderim API servisi",
    title: "SMS Gönderim API Servisi (Spring Boot) — Vaka Çalışması",
    desc: "Java 21 ve Spring Boot ile yazılmış SMS gönderim API'si: doğrulama, durum takibi, sayfalı listeleme, Flyway ve sağlayıcıdan bağımsız gateway katmanı.",
    eyebrow: "Vaka çalışması · Backend API",
    h1: "Java ve Spring Boot ile SMS gönderim API servisi",
    lead: "Yüksek hacimli mesajlaşma sistemlerinin çekirdeğini küçük ama gerçekçi bir REST API olarak kurdum: telefon numarası doğrulama, mesaj durum takibi, rehber yönetimi, sayfalı listeleme ve SMS sağlayıcısını değiştirilebilir kılan bir gateway katmanı.",
    meta: [["Rol", "Mimari ve geliştirme"], ["Tür", "Referans mimari / çekirdek"], ["Yığın", "Java 21 · Spring Boot · JPA · MySQL"], ["Durum", "Çekirdek hazır, sağlayıcı mock"]],
    tags: ["Java 21", "Spring Boot", "REST API"], card: "Doğrulama, durum takibi, sayfalı listeleme ve sağlayıcıdan bağımsız gateway katmanı olan REST API.",
    wa: "Merhaba Ömer, SMS API servisi vaka çalışmasını inceledim. Benzer bir API / entegrasyon ihtiyacımız var.",
    about: ["REST API", "Spring Boot", "SMS entegrasyonu"] },
];
/* B2B alıcıya göre sıralama + proje türü rozeti (kaçı gerçek müşteri işi sorusuna cevap) */
const ORDER = ["crm-ve-yapay-zeka-servisi", "sms-api-servisi", "ucretsiz-arac-sitesi", "dijital-davetiye-platformu", "sosyal-medya-ajan-paneli", "ai-video-uretim-hatti"];
const KIND = { "crm-ve-yapay-zeka-servisi": "Şirket projesi", "sms-api-servisi": "Referans mimari", "ucretsiz-arac-sitesi": "Kendi ürünüm · yayında", "dijital-davetiye-platformu": "Kendi ürünüm · yayında", "sosyal-medya-ajan-paneli": "Kendi aracım", "ai-video-uretim-hatti": "Kendi aracım" };
CASES.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));
CASES.forEach((c) => { c.kind = KIND[c.slug]; });

function head({ title, desc, url, ogTitle, ld, robots = "" }) {
  return `<!doctype html>
<html lang="tr" data-default-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">${robots}
<meta name="theme-color" content="#15171c">
<meta property="og:type" content="article">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="Ömer Faruk Ermiş">
<meta property="og:title" content="${esc(ogTitle || title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/og/${url.replace(SITE + "/", "").replace(/\/$/, "").replace(/\//g, "-")}.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/core.css">
<link rel="stylesheet" href="/yazilim/style.css">
<script>try{var r=document.documentElement,t=localStorage.getItem("theme");if(t)r.setAttribute("data-theme",t);else if(r.dataset.defaultTheme!=="dark"&&matchMedia("(prefers-color-scheme: light)").matches)r.setAttribute("data-theme","light")}catch(e){}</script>
<script type="application/ld+json">
${ld}
</script>
</head>
<body class="yz">
<!--@header--><!--/@header-->
`;
}
const FOOT = `<!--@footer--><!--/@footer-->
<script src="/assets/js/site-config.js" defer></script>
<script src="/assets/js/core.js" defer></script>
</body>
</html>
`;
const PERSON = { "@type": "Person", "@id": SITE + "/#person", name: "Ömer Faruk Ermiş", url: SITE + "/" };

function casePage(c, i) {
  const url = `${SITE}/yazilim/projeler/${c.slug}/`;
  const body = fs.readFileSync(path.join(HERE, "cases", c.slug + ".html"), "utf8");
  const ld = J({ "@context": "https://schema.org", "@graph": [
    { "@type": ["Article", "CreativeWork"], "@id": url + "#article", headline: c.h1, name: c.short, description: c.desc, inLanguage: "tr", datePublished: DATE, dateModified: DATE,
      author: PERSON, publisher: PERSON, mainEntityOfPage: url, url, image: `${SITE}/assets/og/yazilim-projeler-${c.slug}.png`, about: c.about, keywords: c.tags.join(", "),
      isPartOf: { "@type": "CollectionPage", "@id": SITE + "/yazilim/projeler/", name: "Yazılım vaka çalışmaları" } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Yazılım", item: SITE + "/yazilim/" },
      { "@type": "ListItem", position: 2, name: "Projeler", item: SITE + "/yazilim/projeler/" },
      { "@type": "ListItem", position: 3, name: c.short, item: url }] }] });
  const others = [1, 2, 3].map((k) => CASES[(i + k) % CASES.length]);
  return head({ title: c.title, desc: c.desc, url, ld }) + `<main id="main">
  <section class="cs-hero">
    <div class="container">
      <ol class="breadcrumb"><li><a href="/yazilim/">Yazılım</a></li><li><a href="/yazilim/projeler/">Projeler</a></li><li>${esc(c.short)}</li></ol>
      <span class="eyebrow">${esc(c.eyebrow)}</span>
      <h1>${esc(c.h1)}</h1>
      <p class="lead">${esc(c.lead)}</p>
      <div class="row" style="margin-top:22px">
        <a class="btn btn--primary" data-wa="${esc(c.wa)}" href="https://wa.me/905535846263">Benzerini istiyorum</a>
${c.cta2 ? `        <a class="btn btn--primary" href="${c.cta2.href}">${esc(c.cta2.label)}</a>\n` : ""}        <a class="btn btn--ghost" href="#mimari">Mimariye git</a>
      </div>
      <dl class="cs-meta">
        ${c.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("\n        ")}
      </dl>
    </div>
  </section>
${body.trim()}
  <section class="section">
    <div class="container">
      <div class="cta-band yz-cta">
        <div>
          <span class="eyebrow">Benzerini istiyorum</span>
          <h2>Sizin işiniz için benzerini kuralım</h2>
          <p class="lead">Ücretsiz 30 dakikalık keşif görüşmesinde mevcut akışınızı konuşalım; yapılabilirlik, kaba maliyet ve ilk sprint önerisiyle dönerim.</p>
          <ul><li>Yazılı kapsam ve sabit fiyat</li><li>2 haftada ilk çalışan sürüm</li><li>Kaynak kod ve sunucu sizde</li></ul>
        </div>
        <div class="cta-actions">
          <a class="btn btn--wa btn--lg" data-wa="${esc(c.wa)}" href="https://wa.me/905535846263">WhatsApp'tan yaz</a>
          <a class="btn btn--ghost btn--lg" data-mail="${esc("Benzerini istiyorum: " + c.short)}" href="mailto:omerfarukermis171@gmail.com">E-posta gönder</a>
          <a class="btn btn--ghost" href="/yazilim/#hesaplayici">Önce maliyeti hesapla</a>
          <a class="link-arrow" href="/yazilim/" style="justify-self:center">Özel yazılım ve CRM hizmetleri</a>
        </div>
      </div>
    </div>
  </section>
  <section class="section section--tight">
    <div class="container">
      <div class="row between" style="margin-bottom:16px"><h2 style="margin:0;font-size:var(--fs-xl)">Diğer vaka çalışmaları</h2><a class="link-arrow" href="/yazilim/projeler/">Tümü</a></div>
      <nav class="next-nav" aria-label="Diğer projeler">
        ${others.map((o) => `<a href="/yazilim/projeler/${o.slug}/"><small>${esc(o.tags.join(" · "))}</small><b>${esc(o.short)}</b></a>`).join("\n        ")}
      </nav>
    </div>
  </section>
</main>
` + FOOT;
}

function listPage() {
  const url = `${SITE}/yazilim/projeler/`;
  const desc = "Kurumsal CRM, yapay zekâ servisi, sosyal medya ajan paneli, video üretim hattı, SMS API ve statik siteler: mimarisi ve sonucuyla yazılım vaka çalışmaları.";
  const ld = J({ "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": url, name: "Yazılım vaka çalışmaları", description: desc, inLanguage: "tr", url, author: PERSON,
      mainEntity: { "@type": "ItemList", itemListElement: CASES.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/yazilim/projeler/${c.slug}/`, name: c.short })) } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Yazılım", item: SITE + "/yazilim/" },
      { "@type": "ListItem", position: 2, name: "Projeler", item: url }] }] });
  const cards = CASES.map((c) => `        <a class="proj" href="/yazilim/projeler/${c.slug}/">
          ${THUMBS[c.slug]}
          <div class="proj-body"><span class="proj-kind">${esc(c.kind)}</span><div class="proj-tags">${c.tags.map((t, i) => `<span class="tag${i === 2 ? " tag--accent" : ""}">${esc(t)}</span>`).join("")}</div><h3>${esc(c.short)}</h3><p>${esc(c.card)}</p><span class="link-arrow">Vaka çalışması</span></div>
        </a>`).join("\n");
  return head({ title: "Yazılım Projeleri ve Vaka Çalışmaları | Ö. F. Ermiş", desc, url, ogTitle: "Yazılım projeleri ve vaka çalışmaları", ld }).replace('content="article"', 'content="website"') + `<main id="main">
  <section class="cs-hero">
    <div class="container">
      <ol class="breadcrumb"><li><a href="/yazilim/">Yazılım</a></li><li>Projeler</li></ol>
      <span class="eyebrow">Vaka çalışmaları</span>
      <h1>Yazılım projeleri ve vaka çalışmaları</h1>
      <p class="lead">Kendi kurduğum ve kullanılan sistemler. Müşteri adı ya da gizli veri paylaşmıyorum; her sayfada sorunu, yaklaşımı, mimari diyagramı, kullanılan teknolojileri ve dürüst bir sonuç değerlendirmesini bulacaksınız. Arayüz görselleri temsili veriyle yeniden çizildi.</p>
    </div>
  </section>
  <section class="section section--tight" style="border-top:0">
    <div class="container">
      <div class="proj-grid">
${cards}
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <article class="prose">
        <h2>Bu projeler neden önemli?</h2>
        <p>Bir yazılımcıyı seçerken en sağlam veri, daha önce neyi kurup çalıştırdığıdır. Buradaki projeler farklı türden işleri kapsıyor:</p>
        <ul>
          <li><b>Kurumsal yönetim paneli:</b> rol ve yetki, onay akışı, sürümlü belgeler, PDF çıktılar. <a href="/yazilim/projeler/crm-ve-yapay-zeka-servisi/">CRM vaka çalışması</a>.</li>
          <li><b>Yapay zekâ ve ajanlar:</b> modeli kontrollü çağıran servis, insan onaylı ajan görevleri. <a href="/yazilim/projeler/sosyal-medya-ajan-paneli/">Ajan paneli</a> ve <a href="/yazilim/projeler/ai-video-uretim-hatti/">video hattı</a>.</li>
          <li><b>API ve entegrasyon:</b> doğrulama, durum takibi, sağlayıcıdan bağımsız katman. <a href="/yazilim/projeler/sms-api-servisi/">SMS API servisi</a>.</li>
          <li><b>Statik, hızlı, SEO'lu web:</b> sunucu masrafı olmadan trafik alan siteler. <a href="/yazilim/projeler/ucretsiz-arac-sitesi/">Araçlar sitesi</a> ve <a href="/yazilim/projeler/dijital-davetiye-platformu/">davetiye platformu</a>.</li>
        </ul>
        <h2>Hangi işte hangi vaka size yakın?</h2>
        <table>
          <tr><th>İhtiyacınız</th><th>En yakın vaka</th></tr>
          <tr><td>Saha ekibi, teklif ve sözleşme takibi, onay zinciri</td><td><a href="/yazilim/projeler/crm-ve-yapay-zeka-servisi/">Kurumsal CRM + yapay zekâ servisi</a></td></tr>
          <tr><td>Müşteriye SMS / WhatsApp bildirimi, doğrulama kodu</td><td><a href="/yazilim/projeler/sms-api-servisi/">SMS gönderim API servisi</a></td></tr>
          <tr><td>Google'dan teklif toplayan hızlı kurumsal site</td><td><a href="/yazilim/projeler/ucretsiz-arac-sitesi/">Ücretsiz araçlar sitesi</a></td></tr>
          <tr><td>Etkinlik, lansman ya da kampanya için link ile paylaşılan sayfa</td><td><a href="/yazilim/projeler/dijital-davetiye-platformu/">Dijital davetiye platformu</a></td></tr>
          <tr><td>Pazarlama ekibinin içerik planı, onay akışı, yapay zekâ taslakları</td><td><a href="/yazilim/projeler/sosyal-medya-ajan-paneli/">Sosyal medya ajan paneli</a></td></tr>
          <tr><td>Ürün tanıtım ya da eğitim videolarını seri üretmek</td><td><a href="/yazilim/projeler/ai-video-uretim-hatti/">Yapay zekâ video üretim hattı</a></td></tr>
        </table>
        <h2>Vaka çalışmalarında ne yok, neden?</h2>
        <p><b>Müşteri adı ve logo yok.</b> Şirket projelerinde gizlilik esas; izin almadığım hiçbir şirketin adını ya da ekran görüntüsünü yayınlamıyorum. Arayüzler bu yüzden temsili veriyle yeniden çizildi.</p>
        <p><b>Rakamsal "yüzde 60 verim artışı" yok.</b> Ölçülmemiş ya da paylaşılmasına izin verilmemiş metrik yazmak yanıltıcı olur. Onun yerine her sayfada neyin değiştiğini ve sistemin sınırlarını açıkça yazdım.</p>
        <p><b>Her proje müşteri işi değil.</b> Kartlardaki rozet bunu gösteriyor: "Şirket projesi" gerçek bir şirkette kullanılan sistem, "Kendi ürünüm" bu sitede yayında ve satışta olan iş, "Kendi aracım" günlük işimde kullandığım iç araç, "Referans mimari" ise bir sistemin çekirdeğini gerçekçi biçimde kurduğum çalışma.</p>
        <h2>Bir vaka çalışmasını nasıl okumalısınız?</h2>
        <p>Ekran görüntüsünden çok mimari diyagrama bakın. İyi bir sistemde dış servisler (yapay zekâ sağlayıcısı, SMS operatörü, ödeme altyapısı) kenarda durur ve değiştirilebilir; iş kuralları tek bir yerde toplanır; her önemli işlem kayda geçer. Sonra "Sonuç" bölümündeki sınırları okuyun: neyin henüz yapılmadığını açıkça yazan bir geliştirici, teklifte de sürpriz bırakmaz. Kendi projeniz için aynı soruları keşif görüşmesinde birlikte cevaplıyoruz.</p>
        <p>Sizin işiniz bunlardan birine benziyorsa <a href="/yazilim/#hesaplayici">maliyet hesaplayıcıyla</a> kaba bir aralık görebilir ya da doğrudan <a href="/yazilim/">hizmetler sayfasından</a> ücretsiz keşif görüşmesi isteyebilirsiniz.</p>
      </article>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="cta-band yz-cta">
        <div><span class="eyebrow">Keşif görüşmesi</span><h2>Projenizi 30 dakikada konuşalım</h2><p class="lead">Ücretsiz. Yapılabilirlik, kaba maliyet ve nereden başlanacağıyla dönerim.</p></div>
        <div class="cta-actions">
          <a class="btn btn--wa btn--lg" data-wa="Merhaba Ömer, vaka çalışmalarını inceledim. Projemiz için ücretsiz keşif görüşmesi istiyorum." href="https://wa.me/905535846263">WhatsApp'tan yaz</a>
          <a class="btn btn--ghost btn--lg" data-mail="Keşif görüşmesi — vaka çalışmaları sayfasından" href="mailto:omerfarukermis171@gmail.com">E-posta gönder</a>
        </div>
      </div>
    </div>
  </section>
</main>
` + FOOT;
}

const only = process.argv[2];
fs.mkdirSync(path.join(ROOT, "yazilim/projeler"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "yazilim/projeler/index.html"), listPage());
CASES.forEach((c, i) => {
  if (only && only !== c.slug) return;
  if (!fs.existsSync(path.join(HERE, "cases", c.slug + ".html"))) { console.log("eksik fragment:", c.slug); return; }
  const dir = path.join(ROOT, "yazilim/projeler", c.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), casePage(c, i));
  console.log("yazıldı:", c.slug, "| title", c.title.length, "| desc", c.desc.length);
});
