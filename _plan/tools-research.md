# omerfarukermis.com – Ücretsiz Online Araçlar: Anahtar Kelime ve Ürün Planı

Hazırlanma: 6 Kasım 2026 · Hedef: Türkiye Google trafiği · Kısıt: GitHub Pages (statik), %100 tarayıcıda çalışan vanilla JS + CDN kütüphaneleri, sunucu yok, anahtar isteyen ücretli API yok.

## 0. Önemli notlar (önce bunu oku)

- **Arama hacimleri tahmindir.** Kullanılan WebSearch aracı ABD tabanlı; Türkiye SERP'i ve Google Ads/Semrush hacim verisi hiçbir açık kaynakta bulunamadı. Aşağıdaki aylık hacimler, Türkiye pazarındaki tipik Google Ads aralıklarına ve rakip yoğunluğuna dayalı **büyüklük sırası tahminleridir**. Yayından sonra Google Search Console ile doğrulanmalı; mümkünse Google Keyword Planner (konum: Türkiye, dil: Türkçe) ile bir kez kontrol edilmeli.
- **Rekabet tablosu (gözlem):** Finans hesaplamalarında güçlü alan adları ilk sayfayı tutuyor: hesapkurdu.com, hesap.com, hemenhesap.com, teklifimgelsin.com, enuygunfinans.com ve haber sitelerinin "hesaplama araçları" bölümleri (cnnturk.com, milliyet.com.tr, haberturk.com, bloomberght.com, gazetevatan.com). PDF/görselde ilovepdf, smallpdf (tr), pdf24 (tr), adobe.com/tr güçlü. Yeni bir site için **farklılaştırıcılar**: (1) "Dosyanız sunucuya yüklenmez, tarayıcıda işlenir" gizlilik vaadi, (2) Türkçeye özgü doğruluk (İ/ı, "yalnız … TL" yazımı, 2026 mevzuat parametreleri), (3) hız (tek HTML, hafif), (4) her sayfada hesaplama örneği + SSS (FAQPage schema).
- **Hariç tutulanlar:** Namaz vakti (Diyanet'le tutarsızlık riski + aşırı rekabet), altın fiyatı (anahtarsız güvenilir CORS kaynağı yok), Word↔PDF / PDF→Word (istemci tarafında kalite kabul edilemez), arka plan silme (tarayıcı modeli ~40 MB+, 2. faza), YKS/LGS puan hesaplama (yıllık ÖSYM/MEB katsayısı ister, hatalı sonuç itibar riski).
- **Döviz (opsiyonel, 2. faz):** Anahtarsız ve CORS açık iki kaynak test edildi (6 Kasım 2026, `Origin` başlığıyla curl):
  - `https://api.frankfurter.dev/v1/latest?from=USD&to=TRY,EUR` → 200, `access-control-allow-origin: *` (ECB verisi, iş günü günceller; eski `api.frankfurter.app` 301 ile .dev'e yönleniyor — doğrudan .dev kullan).
  - `https://open.er-api.com/v6/latest/USD` → 200, `access-control-allow-origin: *` (günde 1 güncelleme, ücretsiz kullanımda atıf ister: "Rates by Exchange Rate API").
  - Yedek: `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json` → 200, CORS açık.
  - "dolar kaç TL" SERP'ini Google kendi widget'ıyla tutuyor; düşük öncelik.

---

## 1. Önceliklendirilmiş araç tablosu (40 araç)

Sıralama = (tahmini hacim × kazanılabilirlik × yapım kolaylığı). Hacim: aylık, Türkiye, ana + yakın varyasyonlar. Rekabet: Y = yüksek, O = orta, D = düşük. Tüm slug'lar site kökünde: `https://omerfarukermis.com/<slug>/`.

| # | Araç (TR) | Slug | Ana kelime | İkincil kelimeler | Hacim (tahmin) | Rekabet | Kategori | Kütüphane |
|---|---|---|---|---|---|---|---|---|
| 1 | Yüzde Hesaplama | /yuzde-hesaplama/ | yüzde hesaplama | yüzde kaç hesaplama, yüzde artış hesaplama, indirim hesaplama, yüzdelik hesaplama, iki sayı arası yüzde fark | 200K–400K | Y | hesaplama | yok (vanilla) |
| 2 | KDV Hesaplama | /kdv-hesaplama/ | kdv hesaplama | kdv dahil hesaplama, kdv hariç hesaplama, tersten kdv hesaplama, %20 kdv hesaplama, kdv oranları 2026 | 150K–300K | Y | hesaplama | yok |
| 3 | JPG'den PDF'e | /jpg-to-pdf/ | jpg to pdf | jpg pdf çevirme, resmi pdf yapma, fotoğrafı pdf yapma, png to pdf, resimleri tek pdf yapma | 150K–300K | Y | pdf | pdf-lib 1.17.1, Sortable 1.15.6 |
| 4 | PDF Birleştirme | /pdf-birlestirme/ | pdf birleştirme | pdf birleştir, pdf dosyalarını birleştirme, merge pdf, iki pdf'i birleştirme | 100K–200K | Y | pdf | pdf-lib 1.17.1, Sortable 1.15.6 |
| 5 | Resim Küçültme | /resim-kucultme/ | resim küçültme | fotoğraf boyutu küçültme, kb küçültme, resim boyutu küçültme, fotoğraf sıkıştırma, jpg küçültme | 60K–150K | O | görsel | browser-image-compression 2.0.2, JSZip 3.10.1 |
| 6 | Brüt Net Maaş Hesaplama | /brut-net-maas-hesaplama/ | brüt net maaş hesaplama | netten brüte hesaplama, maaş hesaplama 2026, bordro hesaplama, işveren maliyeti hesaplama | 60K–150K (Ocak zirve) | Y | hesaplama | yok |
| 7 | Kıdem Tazminatı Hesaplama | /kidem-tazminati-hesaplama/ | kıdem tazminatı hesaplama | kıdem tazminatı tavanı 2026, kıdem tazminatı ne kadar, tazminat hesaplama, 1 yıllık kıdem tazminatı | 100K–200K | Y | hesaplama | yok |
| 8 | Yaş Hesaplama | /yas-hesaplama/ | yaş hesaplama | kaç yaşındayım, doğum tarihinden yaş hesaplama, gün olarak yaş, doğum günüme kaç gün var | 60K–120K | O | zaman | yok |
| 9 | Gün Hesaplama | /gun-hesaplama/ | gün hesaplama | iki tarih arası gün hesaplama, tarih hesaplama, iş günü hesaplama, tarihe gün ekleme | 50K–100K | O | zaman | yok |
| 10 | PDF'den JPG'ye | /pdf-to-jpg/ | pdf to jpg | pdf jpg çevirme, pdf'i resme çevirme, pdf to png, pdf sayfalarını resim yapma | 50K–120K | Y | pdf | pdf.js 3.11.174, JSZip 3.10.1 |
| 11 | Not Ortalaması Hesaplama | /not-ortalamasi-hesaplama/ | not ortalaması hesaplama | lise not ortalaması, takdir teşekkür hesaplama, gano hesaplama, üniversite ortalama hesaplama, agno hesaplama | 50K–150K (dönem sonu) | O | hesaplama | yok |
| 12 | Vize Final Hesaplama | /vize-final-hesaplama/ | vize final hesaplama | finalden kaç almalıyım, vize final ortalama hesaplama, ders geçme notu hesaplama, büt hesaplama | 30K–100K (sınav dönemi) | O | hesaplama | yok |
| 13 | Gebelik Hesaplama | /gebelik-hesaplama/ | gebelik hesaplama | hamilelik haftası hesaplama, kaç haftalık hamileyim, doğum tarihi hesaplama, tahmini doğum tarihi | 60K–150K | O | hesaplama | yok |
| 14 | Çark Çevir | /cark-cevir/ | çark çevir | şans çarkı, isimli çark çevir, çarkıfelek, çekiliş çarkı, karar çarkı | 50K–150K | O | eğlence | canvas-confetti 1.9.3 (ops.) |
| 15 | Kronometre | /kronometre/ | kronometre | online kronometre, saniye ölçer, turlu kronometre, salise kronometre | 60K–150K | O | zaman | yok |
| 16 | PDF Sıkıştırma | /pdf-sikistirma/ | pdf sıkıştırma | pdf boyutu küçültme, pdf küçültme, pdf mb düşürme, pdf compress | 40K–100K | Y | pdf | pdf.js 3.11.174, pdf-lib 1.17.1 |
| 17 | Kira Artış Hesaplama | /kira-artis-hesaplama/ | kira artış hesaplama | kira artış oranı 2026, kira zammı hesaplama, tüfe kira artışı, yasal kira artışı | 80K–200K (her ayın 3'ü zirve) | Y | hesaplama | yok |
| 18 | Vücut Kitle İndeksi | /vucut-kitle-indeksi-hesaplama/ | vücut kitle indeksi hesaplama | bmi hesaplama, vki hesaplama, kilo boy endeksi, obezite hesaplama | 40K–100K | O | hesaplama | yok |
| 19 | QR Kod Oluşturucu | /qr-kod-olusturucu/ | qr kod oluşturma | karekod oluşturma, qr kod yapma, wifi qr kod, link qr kod, ücretsiz qr kod | 40K–100K | O | geliştirici | qrcode-generator 1.4.4 |
| 20 | Kelime Sayacı | /kelime-sayaci/ | kelime sayacı | kelime sayma, metin kelime sayısı, online kelime sayacı, cümle sayacı | 20K–50K | D | metin | yok |
| 21 | Karakter Sayacı | /karakter-sayaci/ | karakter sayacı | karakter sayma, boşluksuz karakter sayısı, harf sayacı, twitter karakter sayısı | 15K–40K | D | metin | yok |
| 22 | Kredi Hesaplama | /kredi-hesaplama/ | kredi hesaplama | kredi taksit hesaplama, ihtiyaç kredisi hesaplama, konut kredisi hesaplama, taşıt kredisi hesaplama, ödeme planı | 200K+ | Y (çok) | hesaplama | yok |
| 23 | İşsizlik Maaşı Hesaplama | /issizlik-maasi-hesaplama/ | işsizlik maaşı hesaplama | işsizlik maaşı 2026, işsizlik ödeneği ne kadar, işsizlik maaşı kaç ay, işkur maaş hesaplama | 30K–80K | O | hesaplama | yok |
| 24 | Kura Çekme | /kura-cekme/ | kura çekme | isimden kura çekme, online çekiliş, takım kura çekme, rastgele isim seçici | 30K–80K | O | eğlence | yok |
| 25 | PNG'den JPG'ye | /png-to-jpg/ | png to jpg | png jpg çevirme, png'yi jpg yapma, toplu png jpg | 20K–50K | O | görsel | JSZip 3.10.1 |
| 26 | WebP'den JPG'ye | /webp-to-jpg/ | webp to jpg | webp jpg çevirme, webp png çevirme, webp dönüştürücü | 15K–40K | O | görsel | JSZip 3.10.1 |
| 27 | HEIC'den JPG'ye | /heic-to-jpg/ | heic to jpg | heic jpg çevirme, iphone fotoğraf jpg yapma, heic dönüştürücü, heif to jpg | 10K–30K | D | görsel | heic2any 0.0.4, JSZip 3.10.1 |
| 28 | Resim Boyutlandırma | /resim-boyutlandirma/ | resim boyutlandırma | fotoğraf boyutlandırma, piksel değiştirme, resim ölçüsü değiştirme, vesikalık boyut | 15K–40K | O | görsel | yok (canvas) |
| 29 | PDF Bölme | /pdf-bolme/ | pdf bölme | pdf sayfa ayırma, pdf sayfa çıkarma, pdf sayfa silme, pdf ayırma | 15K–40K | O | pdf | pdf-lib 1.17.1, pdf.js 3.11.174 (önizleme), JSZip 3.10.1 |
| 30 | İdeal Kilo Hesaplama | /ideal-kilo-hesaplama/ | ideal kilo hesaplama | boya göre kilo, olmam gereken kilo, ideal kilo kaç | 30K–60K | O | hesaplama | yok |
| 31 | Geri Sayım | /geri-sayim/ | geri sayım | geri sayım sayacı, online zamanlayıcı, alarm sayaç, kaç gün kaldı | 15K–40K | D | zaman | yok |
| 32 | Hesap Makinesi | /hesap-makinesi/ | hesap makinesi | online hesap makinesi, bilimsel hesap makinesi, hesap makinesi aç | 500K+ (Google widget, düşük CTR) | Y | hesaplama | yok |
| 33 | İhbar Tazminatı Hesaplama | /ihbar-tazminati-hesaplama/ | ihbar tazminatı hesaplama | ihbar süresi hesaplama, ihbar tazminatı 2026, ihbar süreleri | 20K–50K | O | hesaplama | yok |
| 34 | Yıllık İzin Hesaplama | /yillik-izin-hesaplama/ | yıllık izin hesaplama | yıllık izin kaç gün, izin hakkı hesaplama, yıllık ücretli izin | 15K–40K | D | hesaplama | yok |
| 35 | Tapu Harcı Hesaplama | /tapu-harci-hesaplama/ | tapu harcı hesaplama | tapu harcı 2026, tapu masrafı hesaplama, tapu harcı ne kadar | 30K–80K | O | hesaplama | yok |
| 36 | Yazı Tura | /yazi-tura/ | yazı tura | yazı tura at, online yazı tura, para at | 20K–50K | D | eğlence | yok |
| 37 | Rastgele Sayı Üretici | /rastgele-sayi-uretici/ | rastgele sayı | rastgele sayı üretici, sayı seçici, random sayı, 1-100 arası sayı | 10K–25K | D | eğlence | yok |
| 38 | Şifre Oluşturucu | /sifre-olusturucu/ | şifre oluşturucu | güçlü şifre oluşturma, rastgele şifre, güvenli şifre üretici | 5K–15K | D | geliştirici | yok (crypto.getRandomValues) |
| 39 | Büyük Küçük Harf Çevirme | /buyuk-kucuk-harf-cevirme/ | büyük küçük harf çevirme | büyük harfe çevirme, küçük harfe çevirme, baş harfleri büyütme | 5K–15K | D | metin | yok |
| 40 | Sayıyı Yazıya Çevirme | /sayiyi-yaziya-cevirme/ | sayıyı yazıya çevirme | rakamı yazıya çevirme, çek yazımı, para yazıyla, tutarı yazıyla yazma | 10K–25K | D | metin | yok |

**Önerilen yapım dalgaları:**
- Dalga 1 (en hızlı kazanç, 12 araç): 1, 2, 3, 4, 5, 8, 9, 10, 15, 20, 21, 19
- Dalga 2 (mevzuat hesapları, 2026 parametreleriyle): 6, 7, 17, 23, 33, 34, 35, 22
- Dalga 3: kalanlar. 2. faz adayları: /pdf-sayfa-silme/, /resim-kirpma/ (cropperjs 1.6.2), /qr-kod-okuyucu/ (html5-qrcode 2.3.8), /roma-rakamlari-cevirme/, /birim-cevirici/, /doviz-cevirici/, /zar-at/, /takdir-tesekkur-hesaplama/ (11'in alt sayfası).

### 1a. CDN kütüphaneleri (tüm URL'ler 6 Kasım 2026'da HTTP 200 doğrulandı; hepsi en az birkaç aylık sürümler)

| Kütüphane | Sürüm | URL | Kullanım |
|---|---|---|---|
| pdf-lib | 1.17.1 | `https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js` | Birleştirme, bölme, sayfa silme, JPG→PDF (`embedJpg`/`embedPng`), sıkıştırmada yeni PDF yazma. Global: `PDFLib` |
| pdf.js | 3.11.174 (UMD) | `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js` + worker `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js` | PDF→JPG, küçük resim önizleme, sıkıştırma (sayfayı canvas'a çiz). Global: `pdfjsLib`; `pdfjsLib.GlobalWorkerOptions.workerSrc = <worker URL>`. (4.x+ yalnız ESM `.mjs`; vanilla için 3.11.174 UMD daha basit) |
| jsPDF | 2.5.1 (cdnjs) / 2.5.2 (jsdelivr) | `https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js` | Opsiyonel; pdf-lib yeterli. Global: `window.jspdf.jsPDF` |
| qrcode-generator | 1.4.4 | `https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js` | QR üretimi, `createSvgTag()` ve `createDataURL()` ile SVG/PNG. Türkçe karakter için `qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8']` |
| browser-image-compression | 2.0.2 | `https://cdn.jsdelivr.net/npm/browser-image-compression@2.0.2/dist/browser-image-compression.js` | Resim küçültme (`maxSizeMB`, `maxWidthOrHeight`, `useWebWorker`). Global: `imageCompression` |
| JSZip | 3.10.1 | `https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js` | Toplu çıktıyı ZIP indirme |
| heic2any | 0.0.4 | `https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js` | HEIC→JPG/PNG (büyük dosya ~1.3 MB; yalnız bu sayfada yükle) |
| SortableJS | 1.15.6 | `https://cdnjs.cloudflare.com/ajax/libs/Sortable/1.15.6/Sortable.min.js` | Dosya/sayfa sıralama sürükle-bırak |
| canvas-confetti | 1.9.3 | `https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js` | Çark/kura kazanan efekti (opsiyonel) |
| FileSaver.js | 2.0.5 | `https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js` | Opsiyonel (yerine `<a download>` + `URL.createObjectURL` yeterli) |
| Cropper.js | 1.6.2 | `https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.6.2/cropper.min.js` (+ `cropper.min.css`) | 2. faz resim kırpma |
| html5-qrcode | 2.3.8 | `https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js` | 2. faz QR okuyucu |

Teknik notlar:
- **PDF sıkıştırma (istemci tarafı):** pdf.js ile her sayfayı seçilen ölçekte (düşük 1.0 / orta 1.5 / yüksek 2.0) canvas'a çiz → `canvas.toBlob('image/jpeg', q)` (q: 0.5/0.65/0.8) → pdf-lib ile yeni PDF'e `embedJpg` + orijinal sayfa ölçüsünde `drawImage`. Sonuç boyutu orijinalden büyükse orijinali öner. Uyarı metni: "Metin seçilemez hale gelir; taranmış belgeler için idealdir."
- **WebP/PNG/HEIC→JPG:** `createImageBitmap` → canvas → `toBlob('image/jpeg', q)`. PNG şeffaflığı için önce `fillRect` ile beyaz (seçilebilir) arka plan.
- **Türkçe büyük/küçük harf:** `toLocaleUpperCase('tr-TR')` / `toLocaleLowerCase('tr-TR')` (i→İ, ı→I). "Başlık düzeni"nde kelime başına da `tr-TR` uygulanmalı.
- **Rastgelelik (çark, kura, yazı tura, şifre, rastgele sayı):** `crypto.getRandomValues` ile reddetme örneklemesi (modulo yanlılığı olmadan).
- Her araç sayfası: H1 = ana kelime, araç ekranın üstünde (above the fold), altında "Nasıl kullanılır" (HowTo), örnek hesap, 3 SSS (FAQPage JSON-LD), ilgili araçlar kutusu (bölüm 4), `BreadcrumbList` + `WebApplication`/`SoftwareApplication` schema (`applicationCategory: "UtilitiesApplication"`, `offers.price: 0`).
- Title'larda marka eki yok (60 karakter sınırı); istenirse sonuna " | ÖFE" gibi kısa ek sadece sınır izin veriyorsa eklenmeli.

---

## 1b. SEO title ve meta description (birebir kopyalanacak)

Tüm title'lar ≤ 60, description'lar ≤ 155 karakter (betikle sayıldı).

| # | Slug | `<title>` | `<meta name="description">` |
|---|---|---|---|
| 1 | /yuzde-hesaplama/ | Yüzde Hesaplama – Yüzde Kaç, Artış ve İndirim Hesapla | Bir sayının yüzdesini, yüzde artış ve azalışı, iki sayı arasındaki yüzde farkı anında hesaplayın. Ücretsiz, hızlı, kayıt gerektirmez. |
| 2 | /kdv-hesaplama/ | KDV Hesaplama 2026 – %1, %10, %20 KDV Dahil ve Hariç | KDV dahil ve KDV hariç tutarı 2026 oranlarıyla (%1, %10, %20) saniyeler içinde hesaplayın. Tersten KDV ve KDV tutarı tek ekranda. |
| 3 | /jpg-to-pdf/ | JPG to PDF – Resimleri PDF'e Çevir (Ücretsiz) | JPG, PNG ve WebP resimleri tek PDF dosyasına çevirin, sayfa sırasını sürükleyerek ayarlayın. Dosyalarınız yüklenmez, tarayıcıda işlenir. |
| 4 | /pdf-birlestirme/ | PDF Birleştirme – PDF Dosyalarını Ücretsiz Birleştir | Birden fazla PDF dosyasını sıralayıp tek PDF'te birleştirin. Kayıt yok, dosyanız sunucuya yüklenmez; işlem tamamen tarayıcınızda yapılır. |
| 5 | /resim-kucultme/ | Resim Küçültme – Fotoğraf Boyutunu KB Olarak Küçült | Fotoğraf ve resimlerin dosya boyutunu kaliteyi koruyarak KB/MB cinsinden küçültün. e-Devlet ve başvuru formları için ideal; dosyanız yüklenmez. |
| 6 | /brut-net-maas-hesaplama/ | Brüt Net Maaş Hesaplama 2026 – Aylık Bordro | 2026 vergi dilimleri, SGK kesintileri ve asgari ücret istisnasıyla brütten nete, netten brüte maaşınızı ay ay hesaplayın. İşveren maliyeti dahil. |
| 7 | /kidem-tazminati-hesaplama/ | Kıdem Tazminatı Hesaplama 2026 – Güncel Tavanla | Giriş-çıkış tarihi ve brüt ücretle kıdem tazminatınızı 2026 tavanına göre (73.729,87 TL) hesaplayın. Damga vergisi kesintisi ve net tutar dahil. |
| 8 | /yas-hesaplama/ | Yaş Hesaplama – Kaç Yaşındayım? Yıl, Ay, Gün | Doğum tarihinizi girin; yaşınızı yıl, ay, gün ve saat olarak, bir sonraki doğum gününüze kalan süreyle birlikte anında öğrenin. |
| 9 | /gun-hesaplama/ | Gün Hesaplama – İki Tarih Arası Kaç Gün? | İki tarih arasındaki gün, hafta, ay ve iş günü sayısını hesaplayın; bir tarihe gün ekleyin veya çıkarın. Hafta sonlarını hariç tutma seçeneğiyle. |
| 10 | /pdf-to-jpg/ | PDF to JPG – PDF'i Resme Çevir (Ücretsiz) | PDF sayfalarını yüksek kaliteli JPG veya PNG resimlere dönüştürün, tek tek ya da ZIP olarak indirin. Dosyanız sunucuya gönderilmez. |
| 11 | /not-ortalamasi-hesaplama/ | Not Ortalaması Hesaplama – Lise ve Üniversite GANO | Lise için ders saatine göre ağırlıklı ortalama ve takdir-teşekkür durumu, üniversite için kredili GANO/AGNO ortalamanızı kolayca hesaplayın. |
| 12 | /vize-final-hesaplama/ | Vize Final Hesaplama – Finalden Kaç Almalıyım? | Vize ve final yüzdelerini girin; dönem sonu ortalamanızı ve dersi geçmek için finalden almanız gereken en düşük notu anında hesaplayın. |
| 13 | /gebelik-hesaplama/ | Gebelik Hesaplama – Kaç Haftalık Hamileyim? | Son adet tarihinize göre gebelik haftanızı, tahmini doğum tarihinizi ve trimester bilgisini hesaplayın. Ücretsiz hamilelik haftası hesaplama. |
| 14 | /cark-cevir/ | Çark Çevir – İsimli Şans Çarkı (Online) | İsimleri veya seçenekleri yazın, çarkı çevirin, rastgele kazananı belirleyin. Çekiliş, sınıf etkinliği ve karar vermek için ücretsiz şans çarkı. |
| 15 | /kronometre/ | Kronometre – Online Turlu Saniye Ölçer | Tarayıcıda çalışan, tur kaydı tutan, salise hassasiyetinde ücretsiz online kronometre. Tam ekran modu ve klavye kısayollarıyla kullanın. |
| 16 | /pdf-sikistirma/ | PDF Sıkıştırma – PDF Boyutunu Küçült (Ücretsiz) | PDF dosyasının boyutunu küçültün, kalite seviyesini siz seçin. Taranmış belgeler için ideal. Dosyanız yüklenmez, işlem tarayıcınızda yapılır. |
| 17 | /kira-artis-hesaplama/ | Kira Artış Hesaplama 2026 – Güncel TÜFE Oranı | Mevcut kiranızı girin; 12 aylık TÜFE ortalamasına göre yasal üst sınırla yeni kiranızı hesaplayın. 2026 aylık kira artış oranları tablosu. |
| 18 | /vucut-kitle-indeksi-hesaplama/ | Vücut Kitle İndeksi Hesaplama – BMI Hesapla | Boy ve kilonuzu girin; vücut kitle indeksinizi (BMI/VKİ) ve Dünya Sağlık Örgütü sınıflamasına göre kilo durumunuzu anında öğrenin. |
| 19 | /qr-kod-olusturucu/ | QR Kod Oluşturucu – Ücretsiz Karekod Yap | Link, metin, Wi-Fi, telefon ve e-posta için ücretsiz QR kod oluşturun, PNG veya SVG indirin. Süresi dolmaz, kayıt gerekmez, takip yok. |
| 20 | /kelime-sayaci/ | Kelime Sayacı – Online Kelime ve Cümle Sayma | Metninizi yapıştırın; kelime, karakter, cümle, paragraf sayısını ve tahmini okuma süresini anında görün. Ödev ve makaleler için ideal. |
| 21 | /karakter-sayaci/ | Karakter Sayacı – Boşluklu ve Boşluksuz Sayma | Metindeki karakter sayısını boşluklu ve boşluksuz sayın. X (Twitter), Instagram, meta açıklama ve SMS karakter sınırlarını kontrol edin. |
| 22 | /kredi-hesaplama/ | Kredi Hesaplama – Taksit ve Ödeme Planı | Kredi tutarı, vade ve faizle aylık taksiti, toplam geri ödemeyi ve ödeme planını hesaplayın. İhtiyaç, taşıt ve konut kredisi; KKDF ve BSMV dahil. |
| 23 | /issizlik-maasi-hesaplama/ | İşsizlik Maaşı Hesaplama 2026 – Ne Kadar Alırım? | Son 4 aylık brüt ücretinize göre 2026 işsizlik maaşınızı ve kaç ay alacağınızı hesaplayın. 2026 brüt taban 13.212 TL, tavan 26.424 TL. |
| 24 | /kura-cekme/ | Kura Çekme – Online İsimden Kura ve Çekiliş | İsim listesinden rastgele kazanan seçin, takım veya grup oluşturun. Tekrarsız, adil ve ücretsiz online kura çekme aracı; kayıt gerekmez. |
| 25 | /png-to-jpg/ | PNG to JPG – PNG'yi JPG'ye Çevir (Toplu) | PNG resimlerinizi kalite ayarıyla JPG'ye dönüştürün, toplu çevirip ZIP indirin. Şeffaf alan için arka plan rengi seçin. Dosyanız yüklenmez. |
| 26 | /webp-to-jpg/ | WebP to JPG – WebP'yi JPG veya PNG'ye Çevir | Web'den indirdiğiniz WebP resimleri saniyeler içinde JPG veya PNG'ye dönüştürün. Toplu dönüştürme ve kalite ayarı; işlem tarayıcınızda. |
| 27 | /heic-to-jpg/ | HEIC to JPG – iPhone Fotoğrafını JPG'ye Çevir | iPhone'un HEIC/HEIF fotoğraflarını JPG veya PNG'ye dönüştürün. Toplu çevirme ve ZIP indirme. Fotoğraflarınız cihazınızdan dışarı çıkmaz. |
| 28 | /resim-boyutlandirma/ | Resim Boyutlandırma – Piksel ve Yüzdeyle Ayarla | Resim ve fotoğrafları piksel, yüzde veya hazır ölçülerle (vesikalık, Instagram, YouTube) yeniden boyutlandırın. En-boy oranı korunur. |
| 29 | /pdf-bolme/ | PDF Bölme – PDF Sayfa Ayırma ve Çıkarma | PDF dosyasını sayfa aralıklarına bölün, istediğiniz sayfaları ayrı PDF olarak çıkarın veya silin. Ücretsiz, kayıtsız ve tamamen tarayıcıda. |
| 30 | /ideal-kilo-hesaplama/ | İdeal Kilo Hesaplama – Boyuma Göre Kaç Kilo? | Boy ve cinsiyetinize göre ideal kilonuzu Devine, Robinson ve BMI yöntemleriyle hesaplayın, sağlıklı kilo aralığınızı öğrenin. |
| 31 | /geri-sayim/ | Geri Sayım Sayacı – Online Zamanlayıcı | Dakika ve saniye girin, alarmlı geri sayımı başlatın ya da bir tarihe kaç gün kaldığını sayın. Sınav, yemek ve sunumlar için online sayaç. |
| 32 | /hesap-makinesi/ | Hesap Makinesi – Online Bilimsel Hesap Makinesi | Dört işlem, yüzde, karekök, üs, trigonometri ve logaritma içeren ücretsiz online bilimsel hesap makinesi. Klavyeyle çalışır, geçmişi gösterir. |
| 33 | /ihbar-tazminati-hesaplama/ | İhbar Tazminatı Hesaplama 2026 – İhbar Süresi | Çalışma sürenize göre ihbar sürenizi (2-8 hafta) ve brüt/net ihbar tazminatınızı hesaplayın. Gelir vergisi ve damga vergisi kesintisi dahil. |
| 34 | /yillik-izin-hesaplama/ | Yıllık İzin Hesaplama – Kaç Gün İzin Hakkım Var? | İşe giriş tarihinize ve yaşınıza göre İş Kanunu'ndaki yıllık ücretli izin gün sayınızı hesaplayın: 14, 20 veya 26 gün. |
| 35 | /tapu-harci-hesaplama/ | Tapu Harcı Hesaplama 2026 – Alıcı ve Satıcı Payı | Satış bedelini girin; 2026 binde 20 + binde 20 oranıyla alıcı ve satıcının ödeyeceği tapu harcını ve toplam tapu masrafını hesaplayın. |
| 36 | /yazi-tura/ | Yazı Tura At – Online Para Atma | Tek tıkla sanal parayı atın, yazı mı tura mı öğrenin. Adil rastgelelik, istatistik sayacı ve animasyonlu online yazı tura. |
| 37 | /rastgele-sayi-uretici/ | Rastgele Sayı Üretici – Aralıktan Sayı Seç | Belirlediğiniz aralıkta tekrarsız veya tekrarlı rastgele sayılar üretin. Çekiliş, loto ve oyunlar için ücretsiz rastgele sayı seçici. |
| 38 | /sifre-olusturucu/ | Şifre Oluşturucu – Güçlü ve Güvenli Şifre Üret | Uzunluk ve karakter türlerini seçin; tarayıcınızda kriptografik olarak güvenli, güçlü şifreler üretin. Şifreler hiçbir yere gönderilmez. |
| 39 | /buyuk-kucuk-harf-cevirme/ | Büyük Küçük Harf Çevirme – Türkçe İ/ı Uyumlu | Metni BÜYÜK HARF, küçük harf, Cümle düzeni veya Her Kelime Baş Harfi biçimine çevirin. Türkçe İ, ı, Ş, Ğ harfleriyle doğru çalışır. |
| 40 | /sayiyi-yaziya-cevirme/ | Sayıyı Yazıya Çevirme – Rakamı Yazıyla Yaz | Rakamla yazılan tutarı Türkçe yazıya çevirin. Çek, senet ve fatura için TL ve kuruş destekli, "yalnız ... TL" formatında doğru yazım. |

---

## 2. SSS (FAQPage schema için, her araç 3 soru)

### 1. /yuzde-hesaplama/
- **Bir sayının yüzdesi nasıl hesaplanır?** — Sayı yüzde oranıyla çarpılıp 100'e bölünür. Örnek: 250'nin %20'si = 250 × 20 / 100 = 50.
- **Yüzde artış nasıl hesaplanır?** — (Yeni değer − Eski değer) / Eski değer × 100. Örnek: 80'den 100'e çıkış %25 artıştır.
- **İndirimli fiyat nasıl bulunur?** — Fiyat × (1 − indirim/100). Örnek: 1.000 TL'ye %15 indirim = 850 TL.

### 2. /kdv-hesaplama/
- **2026'da KDV oranları nedir?** — Genel oran %20, indirimli oranlar %10 ve %1'dir (Temmuz 2023'ten beri değişmedi).
- **KDV dahil fiyattan KDV hariç tutar nasıl bulunur?** — KDV dahil tutar (1 + oran)'a bölünür. Örnek: 1.200 TL / 1,20 = 1.000 TL; KDV 200 TL.
- **KDV hariç tutara KDV nasıl eklenir?** — Tutar (1 + oran) ile çarpılır. Örnek: 1.000 TL × 1,20 = 1.200 TL.

### 3. /jpg-to-pdf/
- **Birden fazla resmi tek PDF yapabilir miyim?** — Evet. Resimleri seçin, sırasını sürükleyerek ayarlayın; hepsi tek PDF dosyasında birleşir.
- **Resimlerim bir sunucuya yükleniyor mu?** — Hayır. Dönüştürme tamamen tarayıcınızda yapılır; dosyalar cihazınızdan çıkmaz.
- **Hangi formatlar destekleniyor?** — JPG, JPEG, PNG ve WebP. Sayfa boyutu olarak A4 veya resmin orijinal boyutu seçilebilir.

### 4. /pdf-birlestirme/
- **PDF birleştirme ücretli mi?** — Hayır, ücretsizdir; kayıt, filigran veya dosya sayısı sınırı yoktur.
- **PDF'lerin sırasını değiştirebilir miyim?** — Evet, dosyaları sürükleyip bırakarak birleştirme sırasını belirleyebilirsiniz.
- **Şifreli PDF birleştirilebilir mi?** — Açılış şifresi olan PDF'ler önce şifresi kaldırılmadan birleştirilemez; şifresiz PDF'ler sorunsuz birleşir.

### 5. /resim-kucultme/
- **Fotoğrafı belirli bir KB'ye nasıl düşürürüm?** — Hedef boyutu (ör. 200 KB) girin; araç kaliteyi ve çözünürlüğü otomatik ayarlayarak bu sınırın altına indirir.
- **Küçültme kaliteyi bozar mı?** — JPEG sıkıştırma hafif kayıplıdır; %70–80 kalite ayarında fark gözle neredeyse görülmez.
- **e-Devlet veya başvuru formları için kullanılabilir mi?** — Evet. Kurumların istediği KB ve piksel sınırına göre fotoğrafınızı küçültebilirsiniz.

### 6. /brut-net-maas-hesaplama/
- **2026'da brüt maaştan hangi kesintiler yapılır?** — %14 SGK işçi payı, %1 işsizlik sigortası, gelir vergisi (%15–40 dilimli) ve binde 7,59 damga vergisi.
- **Asgari ücret istisnası nedir?** — Her çalışanın gelir ve damga vergisinden asgari ücrete isabet eden kısım düşülür; 2026'da damga istisnası aylık 250,70 TL'dir.
- **Net maaş neden yıl içinde düşer?** — Kümülatif vergi matrahı arttıkça üst gelir vergisi dilimine geçilir; bu yüzden yılın son aylarında net maaş azalabilir.

### 7. /kidem-tazminati-hesaplama/
- **2026 kıdem tazminatı tavanı ne kadar?** — 1 Ocak–30 Haziran 2026 için 64.948,77 TL, 1 Temmuz–31 Aralık 2026 için 73.729,87 TL'dir.
- **Kıdem tazminatı nasıl hesaplanır?** — Her tam yıl için 30 günlük giydirilmiş brüt ücret ödenir; artan süre orantılı eklenir. Ücret tavanı aşarsa tavan esas alınır.
- **Kıdem tazminatından vergi kesilir mi?** — Gelir vergisi kesilmez; yalnızca binde 7,59 damga vergisi kesilir.

### 8. /yas-hesaplama/
- **Yaşımı gün olarak nasıl öğrenirim?** — Doğum tarihinizi girin; araç yaşınızı yıl, ay, gün ve toplam gün sayısı olarak gösterir.
- **Artık yıllar hesaba katılıyor mu?** — Evet, 29 Şubat dahil tüm takvim günleri doğru hesaplanır.
- **29 Şubat doğumlular için doğum günü nasıl sayılır?** — Artık yıl olmayan yıllarda yaş, 1 Mart itibarıyla bir artmış kabul edilir.

### 9. /gun-hesaplama/
- **İki tarih arasındaki gün sayısı nasıl hesaplanır?** — Başlangıç ve bitiş tarihini seçin; araç gün, hafta ve ay farkını anında gösterir.
- **Bitiş günü dahil ediliyor mu?** — Varsayılan olarak hariçtir; "bitiş gününü dahil et" seçeneğiyle bir gün eklenir.
- **İş günü sayısı hesaplanabilir mi?** — Evet, Cumartesi ve Pazar günlerini hariç tutma seçeneğiyle iş günü sayısını hesaplayabilirsiniz.

### 10. /pdf-to-jpg/
- **PDF'in tüm sayfaları resme çevrilir mi?** — Evet. Tüm sayfaları veya seçtiğiniz sayfaları JPG/PNG olarak ayrı ayrı ya da ZIP halinde indirebilirsiniz.
- **Çözünürlüğü seçebilir miyim?** — Evet; standart (96 DPI), yüksek (150 DPI) ve baskı kalitesi (300 DPI) seçenekleri vardır.
- **PDF dosyam güvende mi?** — Dosya sunucuya gönderilmez; dönüştürme tamamen tarayıcınızda yapılır.

### 11. /not-ortalamasi-hesaplama/
- **Lise not ortalaması nasıl hesaplanır?** — Her dersin puanı haftalık ders saatiyle çarpılır, toplam ders saatine bölünür.
- **Takdir ve teşekkür için kaç ortalama gerekir?** — Teşekkür için 70,00–84,99, takdir için 85,00 ve üzeri ortalama gerekir; ayrıca başarısız ders olmamalı ve davranış notu uygun olmalıdır.
- **Üniversite GANO nasıl hesaplanır?** — Her dersin harf notu katsayısı (AA=4,0 … FF=0) kredisiyle çarpılır, toplam krediye bölünür.

### 12. /vize-final-hesaplama/
- **Vize final ortalaması nasıl hesaplanır?** — Vize × vize oranı + Final × final oranı. Örnek: %40 vize 50, %60 final 70 ise ortalama 62.
- **Finalden kaç almam gerektiğini nasıl bulurum?** — (Geçme notu − Vize × vize oranı) / final oranı. Araç bunu otomatik hesaplar.
- **Final barajı varsa ne olur?** — Ortalama yeterli olsa bile final notu baraj altındaysa ders geçilemez; baraj değerini ayrıca girebilirsiniz.

### 13. /gebelik-hesaplama/
- **Gebelik haftası nasıl hesaplanır?** — Son adet tarihinin ilk gününden bugüne geçen gün sayısı 7'ye bölünür.
- **Tahmini doğum tarihi nasıl bulunur?** — Naegele kuralına göre son adet tarihine 280 gün (40 hafta) eklenir.
- **Hesaplama kesin sonuç verir mi?** — Hayır, tahminidir. Bebeklerin yalnızca küçük bir kısmı tam tahmini tarihte doğar; kesin bilgi için doktorunuza danışın.

### 14. /cark-cevir/
- **Çarka kaç isim ekleyebilirim?** — Sınır yoktur; okunabilirlik için 2–100 seçenek önerilir.
- **Çark sonucu gerçekten rastgele mi?** — Evet, sonuç tarayıcının kriptografik rastgele sayı üreteciyle belirlenir.
- **Kazananı çarktan çıkarabilir miyim?** — Evet, "kazananı listeden çıkar" seçeneğiyle aynı kişi tekrar seçilmez.

### 15. /kronometre/
- **Tur (lap) kaydı tutabilir miyim?** — Evet, her tur süresi ve toplam süre liste halinde kaydedilir ve kopyalanabilir.
- **Sekmeyi kapatırsam süre durur mu?** — Başka sekmeye geçince süre doğru saymaya devam eder; sayfayı kapatırsanız sıfırlanır.
- **Klavye kısayolu var mı?** — Boşluk tuşu başlat/durdur, L tur, R sıfırla için kullanılır.

### 16. /pdf-sikistirma/
- **PDF boyutu ne kadar küçülür?** — Taranmış ve resim ağırlıklı PDF'lerde genellikle %50–90 küçülme sağlanır; metin ağırlıklı PDF'lerde kazanç az olabilir.
- **Sıkıştırma sonrası metin seçilebilir mi?** — Hayır; sayfalar resme dönüştürülerek sıkıştırıldığı için metin seçilemez hale gelir.
- **Dosyam yükleniyor mu?** — Hayır, sıkıştırma tamamen tarayıcınızda yapılır; dosya cihazınızdan çıkmaz.

### 17. /kira-artis-hesaplama/
- **Kira artış oranı nasıl belirlenir?** — Türk Borçlar Kanunu 344. madde gereği, yenilenen dönem artışı önceki 12 aylık TÜFE ortalamasını aşamaz.
- **Ekim 2026 kira artış oranı ne kadar?** — Ekim 2026'da yenilenen sözleşmeler için yasal üst sınır %31,49'dur (Eylül 2026: %31,79).
- **Yeni kira nasıl hesaplanır?** — Mevcut kira × (1 + oran/100). Örnek: 20.000 TL × 1,3149 = 26.298 TL.

### 18. /vucut-kitle-indeksi-hesaplama/
- **Vücut kitle indeksi nasıl hesaplanır?** — Kilo (kg), boyun (m) karesine bölünür. Örnek: 70 / (1,75 × 1,75) = 22,9.
- **Normal VKİ aralığı nedir?** — Dünya Sağlık Örgütü'ne göre 18,5–24,9 normal, 25–29,9 fazla kilolu, 30 ve üzeri obezdir.
- **VKİ herkes için doğru mu?** — Kas kütlesi yüksek sporcular, hamileler ve çocuklarda yanıltıcı olabilir; çocuklarda yaşa göre persentil kullanılır.

### 19. /qr-kod-olusturucu/
- **Oluşturulan QR kodun süresi dolar mı?** — Hayır. Kod statiktir; içerik doğrudan koda gömülür, hiçbir sunucuya bağlı değildir.
- **Wi-Fi için QR kod yapabilir miyim?** — Evet. Ağ adı, şifre ve şifreleme türünü girin; telefon kamerayla okutunca ağa bağlanır.
- **Baskı için hangi formatı indirmeliyim?** — Baskıda kalite kaybı olmaması için SVG; web ve sosyal medya için PNG önerilir.

### 20. /kelime-sayaci/
- **Kelime sayısı nasıl hesaplanır?** — Boşluk ve satır sonlarıyla ayrılan her karakter grubu bir kelime sayılır; noktalama işaretleri kelime sayılmaz.
- **Okuma süresi nasıl hesaplanıyor?** — Ortalama dakikada 200 kelime okuma hızı esas alınır.
- **Metnim kaydediliyor mu?** — Hayır, metin yalnızca tarayıcınızda işlenir ve hiçbir yere gönderilmez.

### 21. /karakter-sayaci/
- **Boşluklu ve boşluksuz karakter farkı nedir?** — Boşluklu sayımda boşluklar da karakterdir; boşluksuz sayım yalnızca harf, rakam ve işaretleri sayar.
- **X (Twitter) karakter sınırı kaç?** — Ücretsiz hesaplarda gönderi sınırı 280 karakterdir.
- **Meta açıklama kaç karakter olmalı?** — Google arama sonuçlarında kesilmemesi için yaklaşık 150–160 karakter önerilir.

### 22. /kredi-hesaplama/
- **Kredi taksiti nasıl hesaplanır?** — Eşit taksitli (anüite) formülle: Taksit = Tutar × r × (1+r)^n / ((1+r)^n − 1); r aylık faiz, n vade.
- **KKDF ve BSMV nedir?** — İhtiyaç ve taşıt kredilerinde faiz tutarı üzerinden alınan vergi ve fondur; konut kredileri her ikisinden muaftır.
- **Hesaplanan taksit bankayla aynı mı olur?** — Yaklaşıktır; bankaların tahsis ücreti, sigorta ve masrafları toplam maliyeti değiştirebilir.

### 23. /issizlik-maasi-hesaplama/
- **2026'da işsizlik maaşı ne kadar?** — Son 4 aylık brüt ortalamanın %40'ıdır; brüt alt sınır 13.212 TL, üst sınır 26.424 TL (brüt asgari ücretin %80'i).
- **İşsizlik maaşı kaç ay ödenir?** — 600 gün prim 6 ay, 900 gün 8 ay, 1080 gün 10 ay ödenir; son 120 gün kesintisiz çalışmış olmak gerekir.
- **İşsizlik maaşından kesinti yapılır mı?** — Yalnızca binde 7,59 damga vergisi kesilir; örneğin en yüksek tutar net 26.223,44 TL'dir.

### 24. /kura-cekme/
- **Kura çekme sonucu adil mi?** — Evet, seçim tarayıcının kriptografik rastgele sayı üreteciyle yapılır; her isimin şansı eşittir.
- **Birden fazla kazanan seçebilir miyim?** — Evet, kazanan sayısını girin; aynı isim tekrar seçilmez.
- **Takımlara ayırma yapılabilir mi?** — Evet, isim listesini istediğiniz sayıda rastgele ve dengeli gruba bölebilirsiniz.

### 25. /png-to-jpg/
- **PNG'yi JPG'ye çevirince ne değişir?** — Dosya boyutu genellikle küçülür; JPG şeffaflığı desteklemediği için şeffaf alanlar seçtiğiniz renkle doldurulur.
- **Toplu dönüştürme yapabilir miyim?** — Evet, çok sayıda PNG'yi aynı anda çevirip tek ZIP olarak indirebilirsiniz.
- **Kaliteyi ayarlayabilir miyim?** — Evet, %10–100 arasında JPG kalitesi seçilebilir; %85 iyi bir dengedir.

### 26. /webp-to-jpg/
- **WebP nedir, neden JPG'ye çevrilir?** — Google'ın web için geliştirdiği resim formatıdır; bazı eski programlar ve siteler WebP kabul etmediği için JPG'ye çevrilir.
- **WebP'yi PNG'ye de çevirebilir miyim?** — Evet, çıktı formatı olarak JPG veya PNG seçebilirsiniz; PNG şeffaflığı korur.
- **Hareketli WebP destekleniyor mu?** — Hareketli WebP dosyalarında yalnızca ilk kare dönüştürülür.

### 27. /heic-to-jpg/
- **HEIC dosyası nedir?** — iPhone'ların varsayılan fotoğraf formatıdır; JPG'ye göre daha küçük ama Windows ve birçok sitede doğrudan açılmaz.
- **iPhone'da fotoğrafları JPG çekebilir miyim?** — Evet: Ayarlar > Kamera > Formatlar > "En Uyumlu" seçilirse fotoğraflar JPG olarak kaydedilir.
- **Fotoğraflarım yükleniyor mu?** — Hayır, dönüştürme cihazınızda yapılır; fotoğraflarınız hiçbir sunucuya gönderilmez.

### 28. /resim-boyutlandirma/
- **Resmi bozmadan nasıl boyutlandırırım?** — "En-boy oranını koru" seçeneğiyle yalnızca genişlik veya yüksekliği girin; diğeri otomatik hesaplanır.
- **Vesikalık fotoğraf ölçüsü kaç piksel?** — Vesikalık 4,5 × 6 cm'dir; 300 DPI'da yaklaşık 531 × 709 piksele karşılık gelir.
- **Resmi büyütmek kaliteyi düşürür mü?** — Evet, orijinalden büyük boyutlara çıkarmak bulanıklığa yol açar; küçültme kaliteyi korur.

### 29. /pdf-bolme/
- **PDF'ten belirli sayfaları nasıl çıkarırım?** — Sayfa numaralarını veya aralığı (ör. 1-3, 5) girin; seçilen sayfalar yeni PDF olarak indirilir.
- **Her sayfayı ayrı PDF yapabilir miyim?** — Evet, "her sayfayı ayır" seçeneğiyle tüm sayfalar ayrı PDF'ler halinde ZIP olarak iner.
- **PDF'ten sayfa silebilir miyim?** — Evet, silmek istediğiniz sayfaları işaretleyin; kalan sayfalar yeni PDF olarak kaydedilir.

### 30. /ideal-kilo-hesaplama/
- **İdeal kilo nasıl hesaplanır?** — Devine formülü: erkek 50 kg + 2,3 kg × (boy inç − 60), kadın 45,5 kg + 2,3 kg × (boy inç − 60).
- **Sağlıklı kilo aralığım nedir?** — VKİ 18,5–24,9 aralığına denk gelen kilolardır; örneğin 1,70 m için yaklaşık 53,5–72 kg.
- **Hangi yöntem daha doğru?** — Formüller ortalama tahmin verir; vücut yapısı ve kas oranı için bir uzmana danışmak en doğrusudur.

### 31. /geri-sayim/
- **Süre bitince uyarı veriyor mu?** — Evet, süre dolduğunda sesli alarm çalar ve sekme başlığı yanıp söner.
- **Bir tarihe kaç gün kaldığını sayabilir miyim?** — Evet, hedef tarih ve saati girin; gün, saat, dakika ve saniye olarak geri sayar.
- **Ekran kapanırsa süre bozulur mu?** — Hayır, süre sistem saatine göre hesaplandığı için arka planda doğru kalır.

### 32. /hesap-makinesi/
- **Klavyeyle kullanabilir miyim?** — Evet, rakamlar, + − * / tuşları, Enter (=) ve Backspace (sil) desteklenir.
- **Bilimsel fonksiyonlar var mı?** — Evet; karekök, üs, sin, cos, tan, log, ln, π ve faktöriyel kullanılabilir.
- **İşlem önceliği dikkate alınıyor mu?** — Evet, çarpma ve bölme toplama ve çıkarmadan önce yapılır; parantez desteklenir.

### 33. /ihbar-tazminati-hesaplama/
- **İhbar süreleri ne kadar?** — 6 aydan az çalışmada 2 hafta, 6 ay–1,5 yıl 4 hafta, 1,5–3 yıl 6 hafta, 3 yıldan fazla 8 haftadır.
- **İhbar tazminatı nasıl hesaplanır?** — İhbar süresi (gün) × günlük giydirilmiş brüt ücret; kıdem tazminatındaki tavan uygulanmaz.
- **İhbar tazminatından vergi kesilir mi?** — Evet, gelir vergisi ve binde 7,59 damga vergisi kesilir.

### 34. /yillik-izin-hesaplama/
- **Yıllık izin hakkı kaç gün?** — 1–5 yıl (5 dahil) 14 gün, 5–15 yıl arası 20 gün, 15 yıl ve üzeri 26 gündür.
- **Yaşa göre fark var mı?** — 18 yaşından küçük ve 50 yaşından büyük çalışanlara en az 20 gün izin verilir.
- **İzin hakkı ne zaman doğar?** — Deneme süresi dahil en az 1 yıl çalışmış olmak gerekir.

### 35. /tapu-harci-hesaplama/
- **2026 tapu harcı oranı nedir?** — Alıcı ve satıcı ayrı ayrı binde 20 (%2), toplamda binde 40 (%4) öder.
- **Tapu harcı hangi bedel üzerinden hesaplanır?** — Beyan edilen satış bedeli ile emlak vergi değerinden yüksek olanı esas alınır.
- **Tapu harcı dışında masraf var mı?** — Evet, tapu müdürlüğü döner sermaye hizmet bedeli ödenir; tutar ile yöresel katsayıya göre değişir.

### 36. /yazi-tura/
- **Online yazı tura adil mi?** — Evet, her atışta yazı ve tura gelme olasılığı tam %50'dir.
- **Atış geçmişini görebilir miyim?** — Evet, kaç kez yazı ve tura geldiği sayaçta gösterilir.
- **Birden fazla para atabilir miyim?** — Evet, aynı anda 1–10 para atabilirsiniz.

### 37. /rastgele-sayi-uretici/
- **Tekrarsız rastgele sayı üretebilir miyim?** — Evet, "tekrar etmesin" seçeneğiyle aynı sayı iki kez çıkmaz.
- **Negatif veya ondalık sayı seçilebilir mi?** — Evet, negatif aralıklar ve istenen basamakta ondalık sayılar desteklenir.
- **Sonuçlar gerçekten rastgele mi?** — Tarayıcının kriptografik rastgele sayı üreteci kullanılır; sonuçlar tahmin edilemez.

### 38. /sifre-olusturucu/
- **Güçlü şifre kaç karakter olmalı?** — En az 12, tercihen 16 karakter; büyük-küçük harf, rakam ve sembol içermelidir.
- **Oluşturulan şifreler kaydediliyor mu?** — Hayır, şifreler yalnızca tarayıcınızda üretilir ve hiçbir yere gönderilmez.
- **Şifre nasıl üretiliyor?** — Tarayıcının kriptografik olarak güvenli `crypto.getRandomValues` fonksiyonuyla üretilir.

### 39. /buyuk-kucuk-harf-cevirme/
- **Türkçe İ ve ı harfleri doğru çevriliyor mu?** — Evet; "i" → "İ", "ı" → "I" olarak Türkçe kurallara göre çevrilir.
- **Hangi dönüşümler var?** — BÜYÜK HARF, küçük harf, Cümle düzeni, Her Kelimenin Baş Harfi Büyük ve tErS çevirme.
- **Çevrilen metni nasıl kopyalarım?** — "Kopyala" düğmesine basın; metin panoya alınır.

### 40. /sayiyi-yaziya-cevirme/
- **Çeke tutar yazıyla nasıl yazılır?** — Tutar bitişik yazılır ve başına "yalnız" eklenir. Örnek: 12.500 TL → "Yalnız onikibinbeşyüz Türk Lirası".
- **"Bin" sayısı nasıl yazılır?** — Türkçede "bir bin" denmez; 1.000 "bin", 1.500 "binbeşyüz" olarak yazılır.
- **Kuruşlu tutarlar destekleniyor mu?** — Evet. Örnek: 150,75 TL → "yüzelli Türk Lirası yetmişbeş kuruş".

---

## 3. 2026 Türkiye parametreleri (doğrulanmış; kaynaklı)

> Bu değerleri `assets/js/params-2026.js` gibi tek bir dosyada sabit olarak tut; yıl değişince tek yerden güncellensin. Sayfalarda "Son güncelleme: Kasım 2026" ve kaynak linki göster.

### 3.1 Asgari ücret 2026 (1 Ocak–31 Aralık 2026; Temmuz'da ara zam yapılmadı)
| Kalem | Tutar |
|---|---|
| Brüt aylık | 33.030,00 TL |
| Günlük brüt | 1.101,00 TL |
| SGK işçi payı (%14) | 4.624,20 TL |
| İşsizlik işçi payı (%1) | 330,30 TL |
| Gelir vergisi matrahı | 28.075,50 TL |
| Gelir vergisi / damga vergisi | İstisna nedeniyle 0 |
| **Net aylık** | **28.075,50 TL** |
| İşveren SGK (%21,75) + işsizlik (%2) | 7.184,03 + 660,60 TL |
| İşveren toplam maliyeti (teşviksiz %23,75) | 40.874,63 TL |
| İşveren maliyeti, 5 puan indirim (imalat, %18,75) / 2 puan (imalat dışı, %21,75) | 39.223,13 / 40.214,03 TL |
| Asgari ücret desteği (işverene) | 1.270 TL/ay |
| SGK prime esas kazanç taban / tavan | 33.030,00 / 297.270,00 TL (tavan = 9 × brüt asgari ücret) |

Kaynaklar: https://www.alomaliye.com/2025/12/23/2026-yili-asgari-ucreti-2026-yili-asgari-ucret-bilgilendirme/ · https://kpmgvergi.com/yayinlar/mali-bultenler/sosyal-guvenlik/2026-yili-asgari-ucreti-aciklandi/3342 · https://www.ey.com/tr_tr/insights/tax/2026-asgari-ucret (karar: 26 Aralık 2025 Resmî Gazete, artış %27,01)

### 3.2 SGK prim oranları 2026 (standart, KVSK %2,25 varsayımı)
| | İşçi | İşveren |
|---|---|---|
| Malullük-yaşlılık-ölüm | %9 | %12 (2026'da 1 puan arttı) |
| Genel sağlık sigortası | %5 | %7,5 |
| Kısa vadeli sigorta kolları | – | %2,25 (risk sınıfına göre değişebilir) |
| İşsizlik sigortası | %1 | %2 |
| **Toplam** | **%15** | **%23,75** |
| Hazine teşviki | – | İmalat 5 puan, imalat dışı 2 puan (2026'da 4 puandan 2'ye düştü) |

Kaynak: https://www.alomaliye.com/2025/12/21/2025-2026-isveren-tesvik-ve-sgk-prim-oranlari-karsilastirma-tablosu/ · https://www.alomaliye.com/2026/07/29/sgk-primleri-rehberi-2026/

### 3.3 Gelir vergisi tarifesi 2026 (GVK 103; 332 Seri No'lu GV Genel Tebliği, RG 31.12.2025; yeniden değerleme %25,49)
**Ücret gelirleri (bordro hesaplarında bunu kullan):**
| Kümülatif matrah | Oran | Vergi formülü |
|---|---|---|
| 0 – 190.000 TL | %15 | M × 0,15 |
| 190.000 – 400.000 TL | %20 | 28.500 + (M − 190.000) × 0,20 |
| 400.000 – 1.500.000 TL | %27 | 70.500 + (M − 400.000) × 0,27 |
| 1.500.000 – 5.300.000 TL | %35 | 367.500 + (M − 1.500.000) × 0,35 |
| 5.300.000 TL üzeri | %40 | 1.697.500 + (M − 5.300.000) × 0,40 |

**Ücret dışı gelirler:** 190.000 %15 · 400.000'e kadar %20 (28.500) · 1.000.000'a kadar %27 (70.500) · 5.300.000'e kadar %35 (232.500) · üzeri %40 (1.737.500).

Kaynaklar: https://www.alomaliye.com/2025/12/31/2026-yili-vergi-dilimleri/ · https://www.ey.com/tr_tr/services/tax/sosyal-guvenlikte-gundem/sirkuler/2026/sirkuler-no-1 · https://www.pwc.com.tr/tr/hizmetlerimiz/vergi/bultenler/2026/2026-yili-bazi-gelir-vergisi-rakamlari.html

### 3.4 Asgari ücret gelir/damga vergisi istisnası 2026 (aylık)
İstisna = asgari ücret matrahının (28.075,50 TL/ay) kümülatif olarak tarifeye tabi tutulmasıyla bulunan aylık vergi. Kümülatif AÜ matrahı 7. ayda 190.000 TL'yi aştığı için tutar değişir (kendim doğruladım: 6 × 28.075,50 = 168.453; Temmuz = 21.547 × 0,15 + 6.528,50 × 0,20):
| Ay | GV istisnası | Damga istisnası |
|---|---|---|
| Ocak–Haziran | 4.211,33 TL | 250,70 TL |
| Temmuz | 4.537,75 TL | 250,70 TL |
| Ağustos–Aralık | 5.615,10 TL | 250,70 TL |

Not: Bazı kaynaklar (EY, Ekonomi Gazetesi) yalnız Ocak değerini (4.211,33) veriyor; doğru bordro hesabı yukarıdaki aylık tablodur (alomaliye ile aynı). Kod bunu sabit tablo yerine formülle üretsin.

### 3.5 Damga vergisi
- Ücretlerde binde 7,59 (0,00759). Asgari ücret: 33.030 × 0,00759 = 250,70 TL (istisna).
- Kıdem tazminatı, ihbar tazminatı ve işsizlik ödeneğinde de binde 7,59 uygulanır.

### 3.6 Brüt → net algoritması (builder için)
```
sgkMatrah   = min(max(brut, 33030), 297270)
sgkIsci     = sgkMatrah * 0.14
issizIsci   = sgkMatrah * 0.01
gvMatrahAy  = brut - sgkIsci - issizIsci
kumOnce     = önceki ayların gvMatrah toplamı (yıl başından)
gv          = tarife(kumOnce + gvMatrahAy) - tarife(kumOnce)
auKumOnce   = (ay-1) * 28075.50
gvIstisna   = tarife(auKumOnce + 28075.50) - tarife(auKumOnce)
gvOdenecek  = max(0, gv - gvIstisna)
damga       = max(0, brut * 0.00759 - 250.70)
net         = brut - sgkIsci - issizIsci - gvOdenecek - damga
isverenSgk  = sgkMatrah * 0.2175   // teşvikli: -0.05 (imalat) veya -0.02 (imalat dışı)
isverenIssz = sgkMatrah * 0.02
maliyet     = brut + isverenSgk + isverenIssz
```
Netten brüte: yukarıdaki fonksiyon üzerinde ikili arama (binary search). Kontrol: brüt 33.030 → net 28.075,50 her ayda. 12 aylık tabloyu tek ekranda göster.

### 3.7 Kıdem tazminatı tavanı (çıkış tarihine göre)
| Dönem | Tavan |
|---|---|
| 01.01.2025 – 30.06.2025 | 46.655,43 TL (bilgim; kaynakla teyit edilmedi) |
| 01.07.2025 – 31.12.2025 | 53.919,68 TL (bilgim; kaynakla teyit edilmedi) |
| **01.01.2026 – 30.06.2026** | **64.948,77 TL** |
| **01.07.2026 – 31.12.2026** | **73.729,87 TL** (+%13,52; bazı haberlerde 73.729,84 — Hürriyet/Paraşüt genelge rakamı .87) |

- Formül: `min(giydirilmisBrut, tavan) × (toplamGün / 365)`; 1 yıldan az çalışmada hak yok (kontrol uyarısı göster). Kesinti: sadece damga vergisi (binde 7,59). Gelir vergisi yok.
- Örnek: 5 yıl, brüt 50.000 TL → brüt kıdem 250.000 TL, damga 1.897,50 TL, net 248.102,50 TL.
- Kaynaklar: https://www.hurriyet.com.tr/yazarlar/noyan-dogan/calisanin-kidem-tazminati-artti-43232416 · https://www.turkgun.com/ekonomi/kidem-tazminati-tavani-2026-temmuz-ne-kadar-oldu/383361 · https://www.parasut.com/blog/kidem-tazminati-hesaplamak · https://www.alomaliye.com/2026/07/06/2026-kidem-tazminati-tavani-2-donem-guncel-tutar-ve-merak-edilenler/
- 1 Ocak 2027 tavanı Aralık 2026 sonunda (memur katsayısı genelgesiyle) açıklanacak → o tarihte güncelle.

### 3.8 İhbar süreleri (4857 s. İş Kanunu md. 17)
| Kıdem | Süre |
|---|---|
| 0 – 6 ay | 2 hafta (14 gün) |
| 6 ay – 1,5 yıl | 4 hafta (28 gün) |
| 1,5 – 3 yıl | 6 hafta (42 gün) |
| 3 yıldan fazla | 8 hafta (56 gün) |
İhbar tazminatı = gün × (giydirilmiş brüt / 30). Tavan yok. Gelir vergisi (kümülatif matrahla; kullanıcıya "o yılki vergi dilimi" seçtir, varsayılan %15) + damga binde 7,59.

### 3.9 Yıllık izin (İş Kanunu md. 53)
1 yıl (dahil) – 5 yıl (dahil): 14 gün · 5 yıldan fazla – 15 yıldan az: 20 gün · 15 yıl ve üzeri: 26 gün · 18 yaş altı ve 50 yaş üstü: en az 20 gün. Yer altı işlerinde +4 gün.

### 3.10 İşsizlik ödeneği 2026
- Günlük ödenek = son 4 aylık prime esas brüt kazanç ortalamasının günlük tutarının %40'ı; üst sınır brüt asgari ücretin %80'i.
- Aylık brüt: taban 13.212,00 TL (33.030 × %40), tavan 26.424,00 TL (33.030 × %80). Net (yalnız damga): 13.111,72 / 26.223,44 TL.
- Süre: 600 gün prim → 180 gün, 900 → 240 gün, 1080 → 300 gün; son 120 gün kesintisiz hizmet şartı.
- Kaynak: https://www.haberturk.com/2026-issizlik-maasi-ne-kadar-oldu-zamli-issizlik-maasi-kac-tl-ye-yukseldi-en-dusuk-ve-en-yuksek-issizlik-odenegi-ne-kadar-3849742 · https://www.kariyer.net/kariyer-rehberi/?p=22851

### 3.11 KDV oranları 2026
%1 (temel gıda vb.), %10 (giyim/tekstil, bazı hizmetler vb.), %20 (genel oran). 10 Temmuz 2023'ten beri değişmedi; 2026'daki KDV düzenlemeleri oranları değil istisna/usulleri ilgilendiriyor. Kaynak: https://www.tahanci.av.tr/kdv-hesaplama/ · https://www.karekod.org/blog/?p=45069 (resmî teyit için GİB KDV kanunu sayfası).

### 3.12 Kira artış oranı (TBK md. 344: konut ve çatılı işyeri; 12 aylık TÜFE ortalaması)
| Kira yenileme ayı | Yasal üst sınır |
|---|---|
| Eylül 2026 | %31,79 |
| Ekim 2026 | %31,49 |
| Kasım 2026 | TÜİK 3 Kasım 2026 Ekim TÜFE bülteniyle açıklandı — **bu araştırmada doğrulanamadı; builder TÜİK'ten (https://data.tuik.gov.tr) kontrol edip eklemeli** |
- Kaynak: https://www.capital.com.tr/haberler/tum-haberler/ekim-2026-kira-artis-orani-aciklandi-iste-konut-ve-is-yerleri-icin-yeni-kira-artis-hesaplamasi
- Araç tasarımı: Ay seçince oran tablodan gelsin + "oranı elle gir" kutusu. Tablo her ayın 3'ünde güncellenmeli (bu sayfanın en büyük trafik günleri).

### 3.13 Tapu harcı 2026
- Alıcı binde 20 + satıcı binde 20 (toplam %4); 2026 için indirimli oran kararı yok.
- Matrah: beyan edilen bedel ile emlak vergi değerinden yüksek olan.
- Döner sermaye bedeli: kaynaklarda tutarsız (2.534 TL temel / yöresel katsayıya göre ~6.681 TL); araçta kullanıcı girdisi olsun, varsayılanı boş bırak, açıklamada "il/ilçeye göre değişir" de.
- Kaynak: https://www.kazimceylan.av.tr/tapu-harci-hesaplama · https://www.allianz.com.tr/tr_TR/seninle-guzel/tapu-harci-ne-kadar.html

### 3.14 Kredi vergileri
- İhtiyaç ve taşıt kredisi: KKDF %15 + BSMV %15 (faiz tutarı üzerinden). Konut kredisi: KKDF ve BSMV muaf.
- Kaynaklar BSMV için tutarsız (%5/%10/%15 görülüyor); araçta iki alan da düzenlenebilir olsun, varsayılan %15/%15. Etkin aylık oran: `r = faiz × (1 + KKDF + BSMV)`.
- Kaynak: https://www.hesapkurdu.com/konut-kredisi/rehber/kredi-faizleri-dusecek-mi · https://www.enuygunfinans.com/finans-rehberi/ihtiyac-kredisi-sozlesmesinde-sik-gecen-terimler-ve-anlamlari/

### 3.15 Sağlık formülleri (araç 13, 18, 30)
- Gebelik: Tahmini doğum = SAT + 280 gün; hafta = floor((bugün − SAT)/7). Trimester: 1–13, 14–27, 28–40.
- VKİ (WHO): <18,5 zayıf · 18,5–24,9 normal · 25–29,9 fazla kilolu · 30–34,9 obez I · 35–39,9 obez II · ≥40 obez III.
- İdeal kilo: Devine (E 50 + 2,3×(inç−60), K 45,5 + 2,3×(inç−60)), Robinson (E 52 + 1,9×(inç−60), K 49 + 1,7×(inç−60)), BMI 22 × boy².

### 3.16 Not sistemleri
- Lise (MEB): ağırlıklı ortalama = Σ(puan × haftalık ders saati) / Σ ders saati. Teşekkür 70,00–84,99, takdir ≥85,00 (başarısız ders yok + davranış şartı).
- Üniversite 4'lük: AA 4,00 · BA 3,50 · BB 3,00 · CB 2,50 · CC 2,00 · DC 1,50 · DD 1,00 · FD 0,50 · FF 0. (Üniversiteye göre değişebilir; katsayıları düzenlenebilir yap.)

---

## 4. İç linkleme kümeleri

Her araç sayfasının altında "İlgili araçlar" kutusu (4–6 link), ana sayfada ve kategori sayfalarında küme başlıkları. Kategori sayfaları: `/pdf-araclari/`, `/resim-araclari/`, `/hesaplama-araclari/`, `/metin-araclari/`, `/zaman-araclari/`, `/eglence-araclari/`. Anchor text = hedef sayfanın ana kelimesi (ör. "pdf birleştirme").

**Küme A – PDF (hub: /pdf-araclari/)**
- /jpg-to-pdf/ ↔ /pdf-birlestirme/ ↔ /pdf-sikistirma/ ↔ /pdf-to-jpg/ ↔ /pdf-bolme/
- /jpg-to-pdf/ → /resim-kucultme/, /heic-to-jpg/ (köprü: "iPhone fotoğrafınızı önce JPG'ye çevirin")
- /pdf-sikistirma/ → /resim-kucultme/ ("resim de mi küçültmek istiyorsunuz?")

**Küme B – Görsel (hub: /resim-araclari/)**
- /resim-kucultme/ ↔ /resim-boyutlandirma/ ↔ /png-to-jpg/ ↔ /webp-to-jpg/ ↔ /heic-to-jpg/
- Hepsi → /jpg-to-pdf/; /resim-kucultme/ → /qr-kod-olusturucu/ (zayıf bağ, sadece hub'da)

**Küme C – Maaş & İş hukuku (hub: /hesaplama-araclari/#is-hukuku)** — en değerli küme, birbirine yoğun linkle
- /brut-net-maas-hesaplama/ ↔ /kidem-tazminati-hesaplama/ ↔ /ihbar-tazminati-hesaplama/ ↔ /issizlik-maasi-hesaplama/ ↔ /yillik-izin-hesaplama/
- Kıdem sayfası "İşten ayrılınca alacaklarınız" kutusu: ihbar + işsizlik + yıllık izin + gün hesaplama
- Hepsi → /gun-hesaplama/ (çalışma süresi), /yuzde-hesaplama/

**Küme D – Finans günlük (hub: /hesaplama-araclari/#finans)**
- /kdv-hesaplama/ ↔ /yuzde-hesaplama/ ↔ /kredi-hesaplama/ ↔ /kira-artis-hesaplama/ ↔ /tapu-harci-hesaplama/
- /kira-artis-hesaplama/ ↔ /tapu-harci-hesaplama/ (konut ekseni); /kredi-hesaplama/ → /tapu-harci-hesaplama/ ("ev alırken")
- /kdv-hesaplama/ → /sayiyi-yaziya-cevirme/ (fatura tutarı yazıyla), /hesap-makinesi/

**Küme E – Eğitim (hub: /hesaplama-araclari/#egitim)**
- /not-ortalamasi-hesaplama/ ↔ /vize-final-hesaplama/ ↔ /yuzde-hesaplama/
- → /kelime-sayaci/ (ödev), /geri-sayim/ (sınava kaç gün kaldı), /kronometre/

**Küme F – Sağlık (hub: /hesaplama-araclari/#saglik)**
- /vucut-kitle-indeksi-hesaplama/ ↔ /ideal-kilo-hesaplama/ ↔ /gebelik-hesaplama/
- /gebelik-hesaplama/ → /gun-hesaplama/, /yas-hesaplama/

**Küme G – Tarih & zaman (hub: /zaman-araclari/)**
- /yas-hesaplama/ ↔ /gun-hesaplama/ ↔ /geri-sayim/ ↔ /kronometre/
- /gun-hesaplama/ → /kidem-tazminati-hesaplama/, /yillik-izin-hesaplama/ (çapraz küme köprüsü)

**Küme H – Metin & güvenlik (hub: /metin-araclari/)**
- /kelime-sayaci/ ↔ /karakter-sayaci/ ↔ /buyuk-kucuk-harf-cevirme/ ↔ /sayiyi-yaziya-cevirme/
- /sifre-olusturucu/ ↔ /qr-kod-olusturucu/ (Wi-Fi şifresi → Wi-Fi QR) ↔ /rastgele-sayi-uretici/

**Küme I – Eğlence & çekiliş (hub: /eglence-araclari/)**
- /cark-cevir/ ↔ /kura-cekme/ ↔ /yazi-tura/ ↔ /rastgele-sayi-uretici/
- /kura-cekme/ → /geri-sayim/ (çekiliş için sayaç)

**Genel kurallar:** Ana sayfa → 6 hub + en çok aranan 12 araç (Dalga 1). Her araç → kendi hub'ına breadcrumb. Bir sayfada en fazla 1 çapraz küme köprüsü (konu odağını korumak için). Yeni araç eklendiğinde kendi kümesindeki tüm sayfaların "İlgili araçlar" listesi güncellenmeli (tek bir `tools.json` manifestinden üretmek en kolayı: `{slug, ad, kategori, kume, ilgili:[...]}`).
