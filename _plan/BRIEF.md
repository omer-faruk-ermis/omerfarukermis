# omerfarukermis.com — Ortak çalışma kuralları (tüm ajanlar okur)

Proje kökü: `C:/Youtube/omerfarukermis` (git dalı `yeniden-kurgu`, **commit/push YAPMA**, sadece dosya yaz).
Hedef: GitHub Pages'te çalışan **tamamen statik** site (build adımı yok, sunucu yok). Her sayfa `klasör/index.html`.
Dil: tüm site metni **Türkçe**, doğal, insan yazmış gibi. "AI kokan" kalıp cümle yok ("dijital dünyada", "hayalinizdeki", "bir adım önde", "sınırları zorlayan", "yolculuk", "kusursuz", emoji yağmuru, "🚀"). Kısa, somut, rakamlı cümleler.

## Kişi
- Ömer Faruk Ermiş — Ankara'da yaşayan, kendi işini yapan yazılımcı. Şirket içi CRM ve yapay zekâ servisi geliştiriyor. 15 yıldır içerik üretiyor. Kısa videolarında yapay zekâ araçları, ücretsiz siteler ve içerik üretimi anlatıyor. Kodu büyük ölçüde yapay zekâya yazdırıp yöneten "operatör yazılımcı".
- Konumlandırma: **"Yazılımcıyım. Yapay zekâyla iş yapmanın pratik tarafını anlatıyorum."**
- İletişim: WhatsApp `https://wa.me/905535846263` (0553 584 62 63), e-posta `omerfarukermis171@gmail.com`.
- Sosyal: YouTube `https://www.youtube.com/@ermisfaruk`, Instagram `https://www.instagram.com/labfaruk`, Threads `https://www.threads.com/@labfaruk`, TikTok `https://www.tiktok.com/@omerfarukermis`, GitHub `https://github.com/omer-faruk-ermis`.
- **Uydurma sosyal kanıt YOK**: sahte müşteri yorumu, sahte isimli referans, sahte "1.250 öğrenci", sahte puan/yıldız, sahte "son 3 kontenjan" yazma (Türkiye'de yanıltıcı reklam yasak, ayrıca Google cezalandırır). Bunun yerine gerçek olanı kullan: 15 yıllık içerik tecrübesi, kendi kurduğu sistemler, bu site, açık iade/garanti politikası, "ilk dönem" erken kayıt fiyatı. Müfredat, paket içeriği, fiyat, süreç gibi teklif içerikleri serbestçe kurgulanabilir.

## Marka / tasarım sistemi ("labfaruk")
- Grafit `#15171C`, kâğıt `#F4F1EA`, tek vurgu lab yeşili `#9BE564`, seyrek kehribar `#FFB547`, gri `#8A9099`.
- Fontlar: Space Grotesk (başlık), Inter (gövde), JetBrains Mono (etiket/kod). Google Fonts linki aşağıdaki şablonda.
- Ortak CSS: `/assets/css/core.css` — token'lar (`--bg --surface --text --muted --accent --line ...`), bileşenler: `.container .section .grid-2/3/4 .btn(.btn--primary/--ghost/--wa/--lg/--sm) .card .tag .eyebrow .lead .display .prose .panel .result .stat-grid .dropzone .file-list .faq .tool-grid .tool-card .cta-band .breadcrumb .seg .input .select .textarea .field .reveal .bg-grid .noise .privacy-note .progress`. **Önce bu dosyayı oku**, var olanı kullan; bölüme özel stil gerekiyorsa sayfanın `<style>` bloğuna ya da kendi klasöründe `style.css`'e yaz. core.css'i DEĞİŞTİRME (gerekirse not düş, ana ajan ekler).
- Açık/koyu tema token'larla otomatik. Marka sayfaları (portfolyo, eğitim, yazılım) koyu başlasın: `<html lang="tr" data-default-theme="dark">`. Araç sayfaları sistem temasını izler.
- Ortak JS: `/assets/js/site-config.js` + `/assets/js/core.js` (ikisi de `defer`). `window.UI` yardımcıları: `UI.fmt(n,d) UI.money(n) UI.num("1.234,5") UI.bytes(b) UI.toast(msg) UI.copy(text) UI.download(blob,name) UI.dropzone(el,{accept,multiple,onFiles}) UI.load(cdnUrl)->Promise UI.wa(msg) UI.track(name,params)`. Sayfa kodu `UI`'yi kullanacaksa `document.addEventListener("DOMContentLoaded", ...)` içinde başlat (defer script'ler ondan önce çalışır).
- Bağlantı nitelikleri: `<a data-wa="Hazır WhatsApp mesajı">` → otomatik wa.me linki + takip. `<a data-mail="Konu satırı">` → mailto. Her CTA'da bağlama uygun hazır mesaj yaz (ör. "Merhaba Ömer, Gold davetiye paketi için bilgi almak istiyorum.").
- Kendi reklam alanları: `<div data-ad="card" data-ad-context="pdf"></div>` veya `data-ad="banner"`. Bağlamlar: `pdf gorsel hesap metin zaman gelistirici video genel`. Belirli reklamı zorlamak: `data-ad-id="davetiye"`. Reklamlar `core.js` içindeki `ADS` dizisinde.
- Header/footer elle yazılmaz, işaret çiftleri konur; derleyici doldurur:
  - Marka sayfaları: `<!--@header--><!--/@header-->` ve `<!--@footer--><!--/@footer-->`
  - Araç sayfaları: `<!--@header-tools--><!--/@header-tools-->` ve `<!--@footer-tools--><!--/@footer-tools-->`
  - Araç sayfası "benzer araçlar": `<!--@related:KATEGORI--><!--/@related:KATEGORI-->`
- Derleme/denetim: kendi klasörün için `node _scripts/build.mjs <klasör> [klasör2...]` (partial basar + eksik SEO + kırık iç link raporlar). **Argümansız çalıştırma** (tüm siteyi yazar, diğer ajanlarla çakışır). Henüz yapılmamış başka bölümlere giden kırık link uyarılarını görmezden gel.
- Önizleme: yerel sunucu `http://localhost:4610/` açık (kapalıysa `node _scripts/serve.mjs 4610` arka planda başlat). Ekran görüntüsü + konsol hatası + yatay taşma kontrolü:
  `node C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/tools/shot.cjs <url> <çıktı.png> [genişlik] [yükseklik] [fullPage 1|0]`
  Çıktıyı `C:/Youtube/omerfarukermis/_review/<senin-bölümün>/` altına koy ve Read ile görüntüyü GERÇEKTEN incele. Her sayfayı 1440 ve 390 genişlikte kontrol et. Gördüğün kusuru düzelt, tekrar çek.
- Harici kütüphane: yalnız `cdnjs.cloudflare.com` veya `cdn.jsdelivr.net/npm/` ve **tam sürüm** (ör. `pdf-lib@1.17.1`). Görsel: kendi SVG'n, CSS, ya da `https://images.unsplash.com/photo-<id>?w=1600&q=70&auto=format` (gerçek, var olan Unsplash foto ID'si; emin değilsen SVG/CSS kullan).

## SEO kuralları (her indekslenebilir sayfa)
- `<title>` ≤ 60 karakter, ana anahtar kelime başta; `<meta name="description">` 140-155 karakter; `<link rel="canonical" href="https://www.omerfarukermis.com/<yol>/">`; OG + twitter meta; tek `<h1>`; mantıklı h2/h3; `lang="tr"`.
- JSON-LD: araçlar → `WebApplication` + `BreadcrumbList` + `FAQPage`; eğitim → `Course` (+ `Offer`), davetiye → `Service`/`Product` + `Offer` + `FAQPage`; yazılım → `Service` + `FAQPage`; portfolyo ana sayfa → `Person` + `WebSite`. FAQ'daki metin sayfada görünür olmalı (aynı metin).
- Her araç/landing sayfasında 400-900 kelime gerçekten faydalı Türkçe içerik (nasıl yapılır, örnekler, tablo), anahtar kelimeyi doğal kullan. İç bağlantılar ver.
- Görsellerde `alt`, `width/height`, `loading="lazy"`. Performans: ağır kütüphaneyi kullanıcı dosya seçince `UI.load()` ile tembel yükle.
- İndekslenmesin istenen sayfalar (portfolyo tasarım örnekleri gibi): `<meta name="robots" content="noindex, follow">`.

## Sayfa şablonu
Referans uygulama: `/hesap-makinesi/index.html` — head, JSON-LD, tool-hero, tool-shell (main + aside), panel, reklam yerleri, prose, FAQ, related, footer yapısını birebir buradan al.

```html
<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>…</title>
<meta name="description" content="…">
<link rel="canonical" href="https://www.omerfarukermis.com/…/">
<meta name="theme-color" content="#15171c">
<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR">
<meta property="og:title" content="…"><meta property="og:description" content="…">
<meta property="og:url" content="https://www.omerfarukermis.com/…/">
<meta property="og:image" content="https://www.omerfarukermis.com/assets/og/<slug>.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/core.css">
<script>try{var r=document.documentElement,t=localStorage.getItem("theme");if(t)r.setAttribute("data-theme",t);else if(r.dataset.defaultTheme!=="dark"&&matchMedia("(prefers-color-scheme: light)").matches)r.setAttribute("data-theme","light")}catch(e){}</script>
<script type="application/ld+json">…</script>
</head>
<body>
<!--@header--><!--/@header-->
<main id="main">…</main>
<!--@footer--><!--/@footer-->
<script src="/assets/js/site-config.js" defer></script>
<script src="/assets/js/core.js" defer></script>
</body>
</html>
```
OG görseli (`/assets/og/<slug>.png`, 1200x630) ana ajan sonradan toplu üretecek; sen sadece meta'yı yaz.

## Kalite çıtası
- 2026 hissi: büyük ve iddialı tipografi, grid düzeni, ince çizgiler, mono etiketler, az ama anlamlı hareket (CSS scroll-driven animation, View Transitions, IntersectionObserver `.reveal`). Mor gradyan, ortada başlık + 3 emoji kartı, her yerde glassmorphism, stok "rocket" ikonları YASAK.
- Mobil öncelikli; 390px'te yatay kaydırma yok, dokunma hedefleri ≥ 44px.
- Erişilebilirlik: kontrast, `label`'lar, `aria-*`, klavye ile kullanım.
- Konsolda hata yok. Ölü link yok (kendi bölümünde).
- Bitirince kendi bölümün için `_plan/DONE-<bölüm>.md` yaz: oluşturulan URL'ler, kısa açıklama, bilinen eksikler.
