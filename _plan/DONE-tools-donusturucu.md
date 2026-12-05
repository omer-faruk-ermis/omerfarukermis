# DONE — Dönüştürücü + geliştirici araçları (2. dalga)

Tarih: 6 Kasım 2026. Araştırma notu: `_plan/tools-donusturucu-research.md`. Kayıt: `assets/data/tools-donusturucu.json` (17 araç).

## Sayfalar (17)
**Çevirici (`cat: donusturucu`, reklam bağlamı `hesap`)**
- `/doviz-cevirici/` (popular): canlı kur. Birincil kaynak frankfurter.dev (ECB, `?base=TRY`). ECB'de olmayan SAR, AED, RUB, AZN, KWD, QAR, GEL için open.er-api.com (atıf linki var). ECB düşerse yalnız er-api kullanılır, ikisi de düşerse localStorage'taki `fx-cache-v1`. Yer değiştirme, hazır tutarlar, 18 satırlık TL tablosu (satıra dokununca o para birimi seçilir), kur tarihi ve alınma saati, "referans kur, banka kuru değil" notu, `?from=&to=&tutar=` paylaşılabilir URL.
- `/birim-cevirici/` (popular): 8 sekme (uzunluk, ağırlık, sıcaklık, alan, hacim, hız, veri, zaman), iki yönlü canlı çeviri, "tüm birimlerde" ızgarası, formül satırı, veri için 1024/1000 tabanı. Yerel birimler: dönüm 1000 m², evlek 250, ar 100, eski dönüm 919,3, okka, su bardağı/yemek kaşığı/çay kaşığı. `?cat=&from=&to=&v=` ile ön doldurma.
- Hazır çift sayfaları (aynı motor, sekmesiz, Node'da üretilmiş statik tablolarla): `/cm-inc-cevirme/`, `/kg-lb-cevirme/`, `/mil-km-cevirme/`, `/fahrenheit-celsius-cevirme/`, `/metrekare-donum-cevirme/`, `/mb-gb-cevirme/`.
- `/romen-rakami-cevirme/`: iki yön, 1-3999, standart dışı yazımı (IIII, IC) yakalayıp doğru yazımı öneriyor, basamak basamak açıklama, tarih → Romen rakamı (ayraç ve sıra seçimi; dövme kullanımı).

**Geliştirici (`cat: gelistirici`, reklam bağlamı `gelistirici`)**
- `/qr-kod-okuyucu/`: görsel yükleme, sürükle-bırak, Ctrl+V ile yapıştırma, kamera (getUserMedia, arka kamera). Önce BarcodeDetector, yoksa jsQR 1.4.0 (jsDelivr, tembel yüklenir), görsel 4 farklı boyutta denenir, ters renkli QR da okunur. Tür algılama: URL, Wi-Fi, vCard/MeCard (.vcf indirme), tel, SMS, mailto, geo, uygulama şeması (açılmaz). URL güvenlik uyarıları: http, kısaltıcı, punycode, IP adresi, @ ile kullanıcı bilgisi, riskli TLD, çok alt alan adı, giriş/banka/kargo kelimeleri. Bağlantı iki dokunuşla açılır (`noopener,noreferrer`). Oturum geçmişi.
- `/json-formatlayici/`: biçimlendirme (2/4/sekme), küçültme, A→Z anahtar sıralama, kendi ayrıştırıcısıyla Türkçe hata + satır:sütun + işaretli alıntı + "hatanın yerine git", ağaç görünümü, istatistik, dosya açma, kopyalama ve indirme.
- `/base64-donusturucu/`: UTF-8 güvenli encode/decode, Base64URL, 76 karakterde satır bölme. Decode boşluk, eksik `=`, data: önekiyle başa çıkıyor. İkili veri algılama (PNG/JPG/GIF/WebP/PDF/ZIP/SVG), önizleme ve indirme. Dosya → data URL / ham / CSS / HTML img / JSON.
- `/metin-karsilastirma/`: kendi Myers O(ND) uygulaması. Satır, kelime ve karakter modu. Yan yana ya da birleşik görünüm (390 px'te varsayılan birleşik), değişen satırda kelime vurgusu, Türkçe büyük/küçük harf ve boşluk yok sayma, aynı satırları katlama, benzerlik oranı, farkı kopyalama, dosya açma.
- `/renk-kodu-donusturucu/`: HEX/RGB/HSL/HSV/CMYK (her kutu düzenlenebilir; Türkçe renk adları da kabul ediliyor), renk seçici, 9 ton, WCAG kontrastı (AA/AAA rozetleri, örnek önizleme), görselden k-means palet (HEX listesi ya da CSS değişkeni olarak kopyalama).
- `/lorem-ipsum-olusturucu/`: Latince ya da 50 nötr Türkçe cümleden dolgu metin. Paragraf, cümle ya da kelime birimi, HTML `<p>` seçeneği, sayaç, .txt indirme.
- `/url-encode-decode/`: encodeURIComponent/encodeURI, + ile boşluk, hatalı % dizisinin konumu, URL parçaları ve çözülmüş sorgu parametreleri.
- `/uuid-olusturucu/`: v4 (crypto.randomUUID) ve v7 (RFC 9562, aynı ms içinde sıralı), en fazla 1000 adet, büyük harf / tiresiz / süslü parantez / tırnak-virgül biçimi, doğrulayıcı (sürüm, varyant, v1/v7 zamanı).

## Ortak dosyalar
- `assets/css/conv.css`: çevirici, metin giriş/çıkış, diff, renk ve QR bileşenleri. core.css'e dokunulmadı. Döviz, Romen ve renk sayfaları ayrıca `hesap-tools.css` yüklüyor.
- `assets/js/units.js`: birim motoru ve `Units.mount()` arayüzü (UMD, Node'da da çalışıyor).
- `assets/js/conv/`: `roman.js`, `b64.js`, `diff.js`, `color.js`, `jsonfmt.js`, `lorem.js`, `uuid.js` saf UMD modülleri. Sayfa arayüzleri: `page-qr.js`, `page-json.js`, `page-b64.js`, `page-diff.js`, `page-color.js`, `page-misc.js` (lorem/url/uuid). Hepsi `defer` ile yükleniyor, mantık DOMContentLoaded içinde çalışıyor.
- Sayfa üreticisi: `_review/tools-donusturucu/src/gen.mjs` + `pages-units.mjs` + `pages-dev.mjs`. SSS metni tek kaynaktan hem JSON-LD'ye hem görünür bölüme aynen yazılıyor. Metin değişikliğinden sonra önce `node _review/tools-donusturucu/src/gen.mjs`, sonra `node _scripts/build.mjs $(cat _review/tools-donusturucu/slugs.txt)` çalıştırılmalı.

## Test
- `node _review/tools-donusturucu/unit.test.cjs` → **128/128**. Kapsam: tüm birim çiftlerinde gidiş-dönüş, dönüm=1000 m², evlek, sıcaklık (−40, 98,6 °F, Kelvin), 1024/1000 veri, Romen 1-3999 gidiş-dönüş ve standart dışı yazım, Base64'ün Türkçe karakter ve emojide Buffer ile birebir aynı olması (url-safe, padding, data URL), Myers (klasik örnek, 300 rastgele fuzz, 5000 satırın 500 ms altında karşılaştırılması), renk dönüşümleri ve WCAG, JSON hata konumları ve JSON.parse ile tutarlılık, lorem, UUID v4/v7/v1.
- `node _review/tools-donusturucu/browser.test.cjs` → **118/118** (playwright-core + Chrome, localhost:4610). Döviz testinde API'ler taklit ediliyor (ECB+er, yalnız er, çevrimdışı önbellek, önbelleksiz hata). QR fikstürleri tarayıcıda qrcode-generator 1.4.4 ile üretiliyor (`_review/tools-donusturucu/fixtures/`): URL+kısaltıcı, güvenli URL, Wi-Fi (kaçışlı `;`), vCard + .vcf indirme, kenar boşluklu Türkçe metin, ters renk, QR olmayan görsel. 17 sayfanın tümünde konsol hatası yok.
- Ekran görüntüleri: `_review/tools-donusturucu/shots/`. Her sayfa 1440 ve 390 px'te çekildi; yatay taşma ve konsol hatası yok. Etkileşim durumları için `state-shots.cjs`, koyu tema için `dark-shots.cjs`.
- SEO: title ≤60, description 146-155 karakter, tek h1, SSS ile JSON-LD birebir aynı, related blokları dolu, gen.mjs sayacına göre sayfa başına 450-550 kelime.

## Bilinen eksikler / notlar
- Kamera taraması gerçek cihazda elle test edilmedi. Headless ortamda kamera yok; kod yolu görsel çözücüyle aynı. HTTPS gerektiriyor; GitHub Pages bunu sağlıyor.
- BarcodeDetector Windows ve Linux Chrome'da yok, orada jsQR kullanılıyor; macOS ve Android'de yerel çözücü devreye girer. Yerel çözücü yolu testte çalıştırılamadı.
- Döviz: ECB hafta sonu ve tatilde kur yayımlamıyor; son iş gününün kuru gösteriliyor ve sayfada bu yazıyor. Altın ve kripto yok.
- JSON: 2^53 üstündeki tam sayılar biçimlendirmede hassasiyet kaybediyor (sayfada anlatıldı). Ağaç görünümü ilk 4.000 öğeyi gösteriyor.
- OG görselleri (`/assets/og/<slug>.png`) ana ajan tarafından üretilecek.
- build.mjs breadcrumb'ı `/cevirici-araclar/` ve `/gelistirici-araclari/` hub sayfalarına çeviriyor; gen.mjs de aynı hub'ları kullanacak şekilde güncellendi.
