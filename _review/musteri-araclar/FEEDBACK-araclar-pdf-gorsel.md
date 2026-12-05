# Müşteri gözüyle inceleme: araclar-pdf-gorsel

Kapsam: 16 PDF ve resim aracı. jpg-to-pdf, pdf-birlestirme, resim-kucultme, pdf-to-jpg ve qr-kod-olusturucu gerçek dosyalarla (`_review/tools-pdf-gorsel/fixtures/`) 390×844 mobil bağlamda denendi (`files.cjs`, `f2.cjs`). Hata durumları ve çevrimdışı davranış (`off.cjs`) da test edildi.

## Test sonuçları
| Araç | Senaryo | Sonuç |
|---|---|---|
| JPG to PDF | 4 resim (biri 2,6 MB, 2400×1800) | 0,3 sn'de `resimler.pdf`, 4 sayfa, yön otomatik doğru (842×595 / 595×842), 686 KB ✓ |
| JPG to PDF | HEIC + sahte PDF seçildi | **Hiçbir mesaj yok**; dosyalar sessizce yok sayıldı ✗ |
| PDF birleştirme | 3 PDF (3+2+10 sayfa) | 0,1 sn, 15 sayfa ✓, "Boyutu küçült" çapraz linki iyi |
| PDF birleştirme | bozuk + şifreli + 1 sağlam | Kartta "açılamadı · eklenmeyecek" yazıyor, şifreli için açıklama var ✓. Tek dosyada "en az bir PDF daha ekle" diyor ✓ |
| Resim küçültme | 3 dosya | 2,74 MB → 549 KB (−%80), ZIP ✓. Hedef 100 KB → 97,4 KB ✓ (boyut sessizce 1461 px'e indirildi) |
| PDF to JPG | 10 sayfa | pdf.js yükleme + küçük resimler ~4 sn, ZIP 10 JPG, 150 DPI = 1240×1753 ✓. Şifreli PDF'te `prompt()` ile şifre soruluyor |
| QR kod | URL | PNG indirildi ✓. "ornek" gibi geçersiz URL'de uyarı yok |
| Çevrimdışı | Sayfa açıldıktan sonra internet kesildi | JPG to PDF, PDF to JPG, PDF sıkıştırma ve resim küçültme (çoklu) **çalışmıyor** ("Araç bileşeni indirilemedi"). PNG to JPG çalışıyor ✗ (sayfadaki iddiayla çelişiyor) |

Sayfa ağırlığı (etkileşimden önce): HTML 19-26 KB, JS 45-53 KB, CSS 56 KB, font 218 KB. Ağır kütüphaneler (pdf-lib, pdf.js, Sortable, JSZip) tembel yükleniyor. ilovepdf'ten belirgin hafif. ✓

## Persona puanları

| Persona | Puan | Kısa gerekçe |
|---|---|---|
| Üniversite öğrencisi (orta segment Android, "jpg to pdf") | 7/10 | Dropzone ve "Resim seç" ilk ekranda, dönüştürme çok hızlı, filigran yok. Eksi: 4 foto seçince "PDF oluştur" düğmesi 1.443 px'e iniyor ve sayfa kaydırılmıyor. İndirme bitince alttan çıkan reklam kartı sonucu örtüyor. iPhone'dan gelen HEIC sessizce yok sayılıyor. Kopyada "buraya bırak", "Ctrl+V" gibi masaüstü dili var. |
| Anne / esnaf (QR menü) | 6/10 | URL yazınca QR mobilde ~1.150 px aşağıda oluşuyor, görmek için uzun bir ayar listesini geçmek gerekiyor. |
| SEO uzmanı (ilovepdf kıyası) | 7/10 | Title, H1, JSON-LD (WebApplication + Breadcrumb + FAQ) ve 4-5 SSS iyi. "Dosyan sunucuya gitmez" farkı güçlü. Eksi: prose 301-377 kelime (brief 400+); breadcrumb hub'ı atlıyor; çevrimdışı iddiası yanlış ve kullanıcı test ederse güven kaybı yaşanır. |
| Türkçe editör | 7/10 | Metin doğal ve somut. Eksi: "PDF'e / PDF'i" (TDK'ya göre PDF'ye / PDF'yi) ile "JPG'ye" aynı sayfada tutarsız. Sen/siz karışık. "Tek tıkla", "saniyeler içinde", "harikadır" gibi kalıplar var. |

**Bölüm puanı: 7/10**

## Düzeltmeler (etki sırasıyla)

1. **MUST: Çevrimdışı iddiası (15 sayfa: tüm PDF araçları, resim küçültme/boyutlandırma, png/jpg/webp/heic, arka plan silme)** → "Araç bir kez yüklendikten sonra interneti kesip deneyebilirsin; işlem yine çalışır." ve SSS'deki "Sayfa yüklendikten sonra interneti kapatsanız bile araç çalışır" cümleleri yanlış. Kütüphane dosya seçilince CDN'den iniyor, test edildi. Bunu deneyen teknik kullanıcı "dosyam başka yere mi gidiyor?" diye şüphelenir. İki yoldan birini seç:
   - (a) filetools.js'te sayfa boştayken (`requestIdleCallback`) aracın kütüphanesini `UI.load` ile önceden yükle. O zaman iddia doğru olur. Arka plan silmede model 53-95 MB olduğu için bunu yapma, metni değiştir.
   - (b) Metni değiştir: `Dosya seçtiğinde araç bileşeni (pdf-lib) bir kez indirilir; dosyanın kendisi hiçbir sunucuya gönderilmez. İstersen tarayıcının Ağ sekmesinden kontrol edebilirsin.` SSS: `Araç bileşeni yüklendikten sonra interneti kesersen işlem yine çalışır.`
   - Arka plan silme: `Model ilk kullanımda bir kez indirilir (~53 MB); sonra interneti kapatsan da çalışır.`
2. **MUST: Mobilde ana eylem düğmesi ekran dışında (jpg-to-pdf `#go` 1.443 px, pdf-to-jpg 1.545 px, resim-kucultme 1.287 px, pdf-birlestirme 1.138 px)** → Dosya seçildikten sonra sayfa olduğu yerde kalıyor. Kullanıcı ne yapacağını bilmiyor ve küçük resimlerle ayarları geçmesi gerekiyor. → filetools.css'e ortak `.ft-actionbar` ekle: `@media (max-width:720px){ position:sticky; bottom:0; padding:12px 16px calc(12px + env(safe-area-inset-bottom)); background:var(--surface); border-top:1px solid var(--line) }`. İçinde `#go` + kısa özet olsun (ör. `4 resim · A4 · Dengeli`). Ayarlar (`.ft-opts`) mobilde `<details>Ayarlar (A4, normal kenar, dengeli)</details>` olarak kapalı gelsin; varsayılanlar zaten doğru.
3. **MUST: İş bittikten sonraki reklam kartı (`.after-ad`, core.js `afterAction`)** → Mobilde alttan çıkan kart sonuç kutusunu ("4 sayfa · 685,7 KB · Tekrar indir") 20 sn örtüyor (`jpg-to-pdf-390-done.png`). Resim küçültmede aynı reklam hem bu kartta hem hemen altındaki banner'da görünüyor (`resim-kucultme-390-done.png`). Kullanıcı indirmenin başarısız olduğunu sanabilir. → Mobilde (≤720 px) kartı overlay olarak değil, `#res` içinde sonucun **altına** satır içi ekle. Yüksekliği en fazla 96 px olsun. Sayfadaki diğer slotlarla aynı reklamı seçme (`used` listesini paylaş). "✓ Dosyan hazır" metni zaten sonuçta var, kartta tekrarlama.
4. **MUST: /jpg-to-pdf/ desteklenmeyen dosya** → HEIC ya da PDF seçilince hiçbir şey olmuyor. iPhone kullanıcısının en sık yaşayacağı durum bu. → `#st` alanında göster: `sample.heic eklenmedi: iPhone HEIC formatı doğrudan PDF'e konamıyor. Önce <a href="/heic-to-jpg/">HEIC to JPG</a> ile çevir, sonra buraya ekle.` Diğer türler için: `dosya.pdf eklenmedi: yalnız JPG, PNG ve WebP resimler.` (Daha iyisi: heic2any zaten heic-to-jpg'de var, HEIC'i burada da otomatik JPG'ye çevir.)
5. **MUST: /qr-kod-olusturucu/ mobilde önizleme** → URL yazınca QR ~1.150 px'te, "Görünüm ve indirme ayarları" (renk, hata düzeltme, kenar, PNG boyutu, zemin) açık geliyor (`qr-390-filled-full.png`). Menüsüne QR koymak isteyen esnaf sonucu görmüyor. → Mobilde DOM sırası: tür seçimi → içerik alanı → **önizleme + PNG/SVG indir** → `<details>` (kapalı) görünüm ayarları.
6. **SHOULD: Dropzone metni dokunmatik cihazda (`.ft-drop strong`, `.hint`)** → Telefonda "Resimleri buraya bırak" ve "yapıştırma (Ctrl+V) da çalışır" anlamsız. → `@media (hover:none)` için ya da JS ile `matchMedia('(pointer:coarse)')` kontrol edip başlığı `Resimlerini seç`, ipucunu `Galeriden ya da kameradan · birden fazla seçebilirsin` yap. PDF araçları: `PDF dosyanı seç` / `Dosyalar, Drive ya da WhatsApp'tan`.
7. **SHOULD: Dosya seçildikten sonra dropzone boyutu** → Seçimden sonra dropzone 235 px yer tutmaya devam ediyor (`jpg-to-pdf-390-loaded.png`, `pdf-birlestirme-390-loaded.png`). → Dosya varken dropzone'u 56 px'lik "+ Resim ekle" satırına küçült (`.ft-drop.is-compact`).
8. **SHOULD: /qr-kod-olusturucu/ geçersiz URL** → "ornek" yazınca QR üretiliyor, telefon kamerası bunu link olarak açmaz. → `https?://` yoksa ve nokta varsa başa otomatik `https://` ekle ve şunu göster: `Başına https:// ekledik; kamera bağlantıyı böyle açar.` Nokta yoksa: `Bu bir web adresi gibi görünmüyor. Düz metin için "Metin" türünü seç.`
9. **SHOULD: Prose uzunluğu (16 sayfa, 301-377 kelime)** → Brief en az 400 diyor; ilovepdf'in TR sayfaları da kısa, ama "jpg to pdf" sonuç sayfasında üst sıralarda uzun rehber içerikleri var. → Her sayfaya 80-150 kelimelik "Sık yapılan hatalar" ya da "e-Devlet/okul yükleme sınırları" bölümü ekle. Örnek (jpg-to-pdf): `e-Devlet belge yüklemelerinde sınır çoğu zaman 5 MB, YÖK ve üniversite başvurularında 2 MB. 10 telefon fotoğrafını "Dengeli" kalitede birleştirmek genelde 3-4 MB tutar; sınıra takılırsan "Küçük dosya"yı seç.`
10. **SHOULD: /pdf-to-jpg/ şifreli PDF** → Şifre `window.prompt()` ile soruluyor. Mobil tarayıcıda çirkin duruyor, bazı uygulama içi tarayıcılar (Instagram, WhatsApp) prompt'u engelliyor. → Panel içinde bir `input type=password` + "Aç" düğmesi göster: `Bu PDF şifreli. Şifreyi yaz (şifre de cihazından çıkmaz):`.
11. **SHOULD: /pdf-birlestirme/ çevrimdışı ya da kütüphane hatası mesajı** → Kütüphane inemeyince "Birleştirmek için en az iki PDF ekle." deniyor, oysa iki PDF eklenmiş. → Kütüphane hatasını diğer araçlardaki gibi söyle: `Araç bileşeni indirilemedi. İnternet bağlantını kontrol edip tekrar dene.`
12. **SHOULD: /resim-kucultme/ hedef KB** → 100 KB hedefinde boyut sessizce 2400 → 1461 px'e düştü. → Satıra not ekle: `100 KB'a sığdırmak için 1461×1096 px'e küçültüldü.` 
13. **SHOULD: /heic-to-jpg/ sonuç satırı** → "40.4 KB → 144.9 KB (+259%)" kırmızı/ters bir başarı gibi duruyor. → Artış olduğunda yanına `JPG, HEIC'ten büyük olur; bu normal.` notu koy.
14. **SHOULD: Sayı biçimi** → Dosya boyutları "2.66 MB", "685.7 KB" (İngilizce ondalık). Hesap araçları "1.234,56" kullanıyor. → `UI.bytes` Türkçe biçim versin: `2,66 MB`, `685,7 KB`.
15. **SHOULD: TDK ek uyumu (17× "PDF'e", 30× "PDF'i")** → Okunuşu "pe de fe" olduğu için ekler `PDF'ye`, `PDF'yi` olmalı. Sitede "JPG'ye", "PNG'ye" doğru yazılırken PDF farklı. → Toplu değiştir: `PDF'e` → `PDF'ye`, `PDF'i ` → `PDF'yi `. H1: `JPG to PDF: resimleri PDF'ye çevir`, `PDF to JPG: PDF'yi resme çevir`. (Arama sorguları kesmesiz yazıldığı için SEO kaybı olmaz.)
16. **COULD: Çıktı dosya adı** → jpg-to-pdf `resimler.pdf`, birleştirme `birlestirilmis.pdf`. Kullanıcının Downloads klasöründe "resimler (3).pdf" birikir. → İlk dosyanın adını kullan: `IMG_0012.pdf`, `doc-a-birlesik.pdf`. Ya da indirmeden önce düzenlenebilir bir "Dosya adı" alanı koy.
17. **COULD: Küçük resim kartında kesilen bilgi** → "1600×1200 …" ve "3 sayfa · …" 390 px'te kesiliyor. → Boyutu ikinci satıra al ya da `font-size: 11px`.
18. **COULD: Kalıp ifadeler** → png-to-jpg "saniyeler içinde JPG yap", "harikadır"; webp-to-jpg meta "saniyeler içinde"; pdf-dondurme ve pdf-sayfa-silme "tek tıkla". → Somut yaz: `PNG'yi JPG'ye çevir, dosya boyutu genelde 3-5 kat küçülür.`, `logolar ve ekran görüntüleri için iyi bir formattır`.
19. **COULD: Hero pill tekrarları** → "Dosyaların cihazından çıkmaz" bilgisi hero pill'inde, panel altındaki privacy-note'ta ve aside'daki "Neden burada?" kutusunda olmak üzere 3 kez geçiyor. Mobilde hero 323-388 px tutuyor. → Mobilde pill satırını gizle (privacy-note zaten panelin içinde). Hero 60-80 px kısalır, dropzone yukarı çıkar.

## Cross-cutting
- Mobil sticky eylem çubuğu + katlanır ayarlar (filetools.css/filetools.js; 12 dosya aracını birden düzeltir).
- `afterAction` reklam kartı: mobilde overlay yerine satır içi ve tekrarsız (core.js).
- Çevrimdışı iddiası: ya ön yükleme ya düzeltilmiş metin (şablon + SSS).
- Dokunmatik cihazda dropzone metni (UI.dropzone ya da filetools.css).
- `UI.bytes` Türkçe ondalık biçimi (core.js).
- Breadcrumb `/araclar/#pdf` → `/pdf-araclari/`, `/araclar/#gorsel` → `/resim-araclari/` (bkz. FEEDBACK-araclar-temel).
