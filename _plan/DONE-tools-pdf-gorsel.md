# DONE — PDF ve görsel araçları (tools-pdf-gorsel)

16 araç; hepsi %100 tarayıcıda çalışır, dosya sunucuya gitmez. Her sayfa hesap-makinesi şablonunu izler: head/OG, JSON-LD (WebApplication + BreadcrumbList + FAQPage, SSS sayfadakiyle birebir aynı), tool-hero + breadcrumb, tool-shell (panel + aside), data-ad banner/card, 400-470 kelimelik prose, görünür SSS, `<!--@related:pdf|gorsel-->`, header/footer-tools işaretleri. Title ≤ 60, description 142-155 karakter (araştırma dosyasındaki metinler temel alındı, 140 altındakiler uzatıldı).

## URL'ler
| Slug | Ne yapar | Kütüphane |
|---|---|---|
| /jpg-to-pdf/ | JPG/PNG/WebP → PDF; sürükle-sırala, tek resim döndürme, A4/Letter/resim boyutu, yön, kenar boşluğu, kalite (orijinal = yeniden sıkıştırmasız gömme), EXIF yönü düzeltme | pdf-lib 1.17.1, Sortable 1.15.6 |
| /pdf-to-jpg/ | Sayfa → JPG; 72/96/150/300 DPI, kalite, sayfa seçimi, tek dosya ya da ZIP | pdf.js 3.11.174, JSZip 3.10.1 |
| /pdf-to-png/ | Aynı modül, PNG çıktısı | aynı |
| /pdf-birlestirme/ | Çoklu PDF, ilk sayfa önizleme, sürükle-sırala, dosya başına sayfa aralığı | pdf-lib, pdf.js, Sortable |
| /pdf-bolme/ | Aralıklara göre / her sayfa / her N sayfa / tıklayarak seç; ZIP | pdf-lib, pdf.js, JSZip |
| /pdf-sayfa-silme/ | Tıkla ya da "2, 5-7" yaz, tersine çevir, kalanları indir | pdf-lib, pdf.js |
| /pdf-dondurme/ | Sayfa başına ya da toplu 90° döndürme (/Rotate, kalite kaybı yok) | pdf-lib, pdf.js |
| /pdf-sikistirma/ | Kayıpsız (pdf-lib yeniden yazma) + Hafif/Dengeli/Güçlü (pdf.js ile JPEG'e yeniden kodlama); önce/sonra boyutu; küçülmezse uyarı ve otomatik indirme yok; metin-resim uyarısı | pdf.js, pdf-lib |
| /resim-kucultme/ | Kalite kaydırıcı ya da hedef KB (kalite ikili arama + gerekirse çözünürlük düşürme), en uzun kenar sınırı, JPG/WebP; şeffaf PNG → WebP; orijinalden büyükse orijinali korur; toplu + ZIP | canvas, JSZip |
| /resim-boyutlandirma/ | Piksel (oran kilidi), yüzde, 11 hazır ölçü (vesikalık, biyometrik, Instagram, Reels, YouTube, X, LinkedIn…), kırp/sığdır/uzat, format seçimi; toplu | canvas, JSZip |
| /png-to-jpg/ | Toplu, kalite, şeffaf alan rengi | /assets/js/img-convert.js |
| /jpg-to-png/ | Toplu, kayıpsız | img-convert.js |
| /webp-to-jpg/ | JPG ya da PNG çıktı, kalite, zemin rengi | img-convert.js |
| /heic-to-jpg/ | Önce tarayıcının kendi çözücüsü (Safari), olmazsa heic2any; JPG/PNG | heic2any 0.0.4 (tembel) |
| /arka-plan-silme/ | IS-Net modeli tarayıcıda (WASM); Hızlı (~53 MB) / Yüksek kalite (~95 MB) model, indirme ilerlemesi (MB), şeffaf/beyaz/renkli zemin, PNG/JPG | @imgly/background-removal 1.7.0 (`import()` ile tembel) |
| /qr-kod-olusturucu/ | Link, metin, Wi-Fi, WhatsApp, vCard, telefon, e-posta; renk, hata düzeltme, kenar boşluğu, şeffaf zemin, kontrast uyarısı; PNG (~300-2000 px) ve SVG; UTF-8 (Türkçe karakter) | qrcode-generator 1.4.4 |

## Ortak dosyalar (yeni)
- `/assets/css/filetools.css` — ft-* bileşenleri (küçük resim ızgarası, seçim/silme durumları, durum/ilerleme, sonuç listesi, uyarı kutusu, adımlar). core.css'e dokunulmadı.
- `/assets/js/filetools.js` — `window.FT`: CDN adresleri, tembel yükleyiciler, pdf.js açma (şifreli PDF'te şifre sorar), pdf-lib açma (şifreli/kilitli PDF'i anlaşılır Türkçe mesajla reddeder), Türkçe hata çevirisi, EXIF okuma, yüksek kaliteli canvas çizimi (kademeli küçültme + canvas sınırı koruması), sayfa küçük resmi kuyruğu (IntersectionObserver), aralık ayrıştırıcı, ZIP, durum çubuğu, sıralama.
- `/assets/js/pdf-to-image.js`, `/assets/js/pdf-pages.js` (bölme/silme/döndürme ortak), `/assets/js/img-convert.js` (`ImgBatch` toplu liste çekirdeği + format dönüştürücü).
- Araca özel kod: `/<slug>/app.js`.
- Kayıt: `/assets/data/tools-pdf-gorsel.json` (16 araç; popüler: jpg-to-pdf, pdf-birlestirme, pdf-to-jpg, pdf-sikistirma, resim-kucultme, qr-kod-olusturucu, arka-plan-silme).
- Sayfa üretici: `_review/tools-pdf-gorsel/gen/` (`node _review/tools-pdf-gorsel/gen/build-pages.mjs [slug]`, sonra `node _scripts/build.mjs <slug>`). Sayfa metni `gen/p/<slug>.mjs` içinde; HTML'i elle değiştiren biri bu üreticiyi tekrar çalıştırmamalı ya da değişikliği oraya da işlemeli.

## Test (`_review/tools-pdf-gorsel/run-tests.cjs`, 16/16 PASS)
Gerçek Chrome + playwright-core, setInputFiles ile fixture yükleme, indirme yakalama, çıktı doğrulama (pdf-lib sayfa sayısı/ölçü/döndürme, sharp ile boyut/format/piksel, JSZip içerik, QR'ı jsQR ile geri çözme). Öne çıkanlar:
- jpg-to-pdf: 4 resim → 4 A4 sayfa; "resim boyutu" modunda 1600×1200 px → 1200×900 pt; döndürülen resim doğru; PDF reddedildi.
- pdf-to-jpg: bozuk PDF mesajı; 10 sayfa → ZIP'te 10 JPG 1240×1753 (150 DPI); tek sayfa 300 DPI 2480×3507.
- pdf-birlestirme: şifreli PDF uyarısı; 3+2+aralık(2) = 7 sayfa, sıra doğru; geçersiz aralık mesajı.
- pdf-bolme: aralık → [3,5,2]; her sayfa → 10 PDF; her 4 → 3 PDF; seçerek → 2 sayfa; hatalı giriş mesajı.
- pdf-sayfa-silme 10−4 = 6 sayfa; tüm sayfalar seçilince düğme kapalı. pdf-dondurme [0,90,180], toplu sola [270,0,90].
- pdf-sikistirma: taranmış 2,59 MB → 0,25 MB (−90%), A4 korunur; Güçlü daha küçük; metin PDF'inde "küçülmedi" uyarısı.
- resim-kucultme: 2,6 MB → 419 KB @1920 px; hedef 100 KB → 97,9 KB; şeffaf PNG → WebP.
- resim-boyutlandirma: oran kilidi, 800×600, vesikalık kırpma 531×709, toplu %25 PNG.
- png/jpg/webp/heic dönüştürücüler: format, ölçü, şeffaf alan rengi (kırmızı piksel doğrulandı), gerçek iPhone HEIC → JPG 1440×960.
- qr: Türkçe karakterli URL, Wi-Fi kaçışları (`\;` `\:`) jsQR ile geri okundu; WhatsApp numara normalizasyonu (0553… → 90553…); kontrast uyarısı.
- arka-plan-silme: model indirme dahil ~12-15 sn (headless, tek iş parçacığı WASM); köşe alfa 0, merkez 255; beyaz zeminli JPG. Gerçek sokak fotoğrafında da temiz sonuç (ekran görüntüsü: `shots/arka-plan-silme-1440-calisir.png`).
Ekran görüntüleri: `_review/tools-pdf-gorsel/shots/` (her sayfa 1440 + 390, çoğunda "çalışır" durumu da; konsol hatası ve yatay taşma yok).

## Bilinen eksikler / notlar
- **Arka plan silme modeli** `staticimgly.com` (IMG.LY'nin kendi CDN'i) üzerinden iner; jsDelivr veri paketini 150 MB sınırı yüzünden sunamıyor. Kütüphane jsDelivr'den. **Lisans: @imgly/background-removal AGPL-3.0.** Statik açık kaynak sitede kullanmak sorun değil ama ticari ya da kapalı kullanımda IMG.LY lisansı gerekebilir; ana ajan/Ömer bilmeli.
- PDF sıkıştırma tarayıcıda yalnız "sayfayı resme çevir" yöntemiyle güçlü kazanç sağlar; metni koruyarak gömülü resimleri tek tek sıkıştırma yapılmadı (Kayıpsız mod sadece yeniden yazma, %0-20). Sayfada açıkça anlatılıyor.
- Şifreli PDF: pdf.js tabanlı araçlar (pdf-to-jpg/png, sıkıştırma) şifreyi `prompt()` ile sorar; pdf-lib tabanlılar (birleştirme, bölme, silme, döndürme) şifreli dosyayı açıklayıcı mesajla reddeder.
- HEIC test dosyası: heic2any deposundaki örnek (`fixtures/sample.heic`). Canlı Fotoğraf/çok kareli HEIC'te yalnız ilk kare çevrilir.
- OG görselleri (`/assets/og/<slug>.png`) yok; meta yazıldı, ana ajan üretecek.
- "Benzer araçlar" bloğu build.mjs tarafından dolduruluyor; kategori dışından popüler araçlar da geliyor (build.mjs tasarımı).
- Footer'daki `/davetiye/` bağlantısı henüz index.html olmadığı için kırık raporlanıyor (başka bölüm).
- QR araştırmada "geliştirici" kategorisindeydi; brief gereği `gorsel` olarak kaydedildi.

## Geri bildirim turu (FEEDBACK-araclar-pdf-gorsel.md) — uygulandı
- **Çevrimdışı:** `<meta name="ft-preload">` + filetools.js `requestIdleCallback` ön yüklemesi (pdf.js için paylaşılan worker dahil). Sayfa açıldıktan sonra internet kesilse bile araç çalışıyor (testle doğrulandı: 7 araç). Metinler "Sayfa açıldıktan sonra araç bileşenleri yüklenir; sonrasında internet kesilse bile çalışır" olarak düzeltildi. Arka plan silmede çevrimdışı iddiası kaldırıldı (model 53-95 MB, ön yüklenmiyor).
- **Mobil:** `.ft-actionbar` (≤720 px ekranın altına yapışan ana düğme + kısa durum/özet satırı), `details.ft-adv` (mobilde kapalı, özet satırı ör. "A4 · Otomatik · Normal · Dengeli"), dosya seçilince dropzone 56 px'lik "+ Resim ekle" satırına iniyor (tek dosyalı araçlarda gizleniyor), dokunmatikte "Resimlerini seç / Galeriden ya da kameradan" metni, mobilde hero rozetleri gizli.
- **jpg-to-pdf:** HEIC artık satır içinde JPG'ye çevrilip ekleniyor (Safari kendi çözücüsü, diğerlerinde heic2any); PDF/diğer türler için #st'de bağlantılı mesaj. Çıktı adı ilk dosyadan (`IMG_0012-4-sayfa.pdf`); birleştirmede `ilkdosya-birlesik.pdf`.
- **QR:** mobilde sıra tür → içerik → önizleme + indir → (kapalı) görünüm ayarları; "ornek" gibi girdide uyarı, "ornek.com" için otomatik https:// + not.
- **Şifreli PDF:** `prompt()` yerine panel içinde şifre formu (yanlış şifrede tekrar sorar).
- **Diğer:** birleştirmede kütüphane hatası doğru mesajla + yeniden deneme; resim küçültmede "100 KB'a sığdırmak için 1378×1033 px'e küçültüldü" notu; HEIC'te "JPG dosyası HEIC'ten büyük olur; bu normal" notu ve nötr renk; boyutlar Türkçe ondalık (`FT.bytes`: 2,66 MB), yüzdeler "%85", "−%84".
- **Metin:** TDK eki (PDF'ye/PDF'yi/PDF'nin/PDF'de/PDF'den), desc/ogDesc/SSS "sen" hitabı, kalıp ifadeler ("saniyeler içinde", "tek tıkla", "harikadır") çıkarıldı, her sayfaya "Sık yapılan hatalar / yükleme sınırları" bölümü → prose 402-437 kelime (SSS hariç), description'lar 141-155.
- **Testler:** 20/20 PASS (16 araç + `sifreli-pdf`, `qr-url`, `cevrimdisi`, `mobil`).
