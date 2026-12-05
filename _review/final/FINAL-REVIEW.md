# FINAL REVIEW: omerfarukermis.com (son tur)

Tarih: 6 Kasım 2026 · Önizleme: http://localhost:4610 · Site dosyalarına dokunulmadı.
Yöntem: HTML grep, Playwright (Chrome, 390×844 Android/iPhone UA + 1440), kanıt görselleri bu klasörde (`jpg2pdf-390-*.png`, `qr-390-filled.png`, `brutnet-390-top.png`, `kidem-390-under1y.png`, `rehber*-390.png`, `m-tools*.png`, `m-android.png`, `m-dv-*.png`, `m-dvs-<slug>.png`, `internet-hiz-testi-390-done.png`).
Konsol hatası: incelenen hiçbir sayfada yok. 390 px'te yatay taşma: yok.

**Özet:** 35 MUST maddesinin **33'ü FIXED**, **1'i PARTIAL** (yazılım AI demosu), **1'i NOT FIXED** (sitemap.xml).

---

## (a) Doğrulama tablosu: tüm MUST maddeleri

### Anasayfa (`_review/musteri/FEEDBACK-anasayfa.md`)
| # | Madde | Durum | Kanıt |
|---|---|---|---|
| 1 | SMS kartında olmayan özellikler | FIXED | `index.html:314-318` `details` DENEY-015: "referans mimari… Java 21, Spring Boot 4, Spring Data JPA, MySQL, Flyway… JWT, kuyruk… planlı". RabbitMQ/Redis yok. |
| 2 | Video hattı kartı ↔ vaka çelişkisi | FIXED | DENEY-017 "Senaryo → seslendirme (TTS) → kelime zamanlaması → görsel → Remotion… 1080×1920"; vaka sayfasında "uzun videodan" ifadesi yok, iki sayfa aynı hattı anlatıyor. |
| 3 | Davetiye "aynı gün yayında" çelişkisi | FIXED | `index.html:295` "48 saatte taslak, matbaa beklemek yok." |
| 4 | Prompt demosu gizli müşteri sektörünü veriyor | FIXED | `pre.out` artık "Şantiye B / Şantiye E… Diğer 5 şantiye"; [gizli sektör]/[gizli] yok. `aside.note`: "Bu tür bir istemi CRM'deki rapor ekranı çağırıyor; sonuç insan onayından geçiyor." |
| 5 | "Deney" dili başlıklarda | FIXED | `#h-deney` "Kurduğum sistemler", `#h-ilet` "Bir iş önerin"; metafor eyebrow'da kalmış. |

### Yazılım (`FEEDBACK-yazilim.md`)
| # | Madde | Durum | Kanıt |
|---|---|---|---|
| 1 | Paket ↔ hesaplayıcı fiyatı | FIXED | `yazilim/yazilim.js:151-155` `floor` alanı (25.000 / 120.000 / 90.000 / 60.000 / 30.000) ve `:200` `lo = Math.max(T.floor, …)`. JSON-LD minPrice 25000/120000/60000/7500. |
| 2 | Sprint sayısı üç yerde farklı | FIXED | Gantt `yazilim/index.html:328` "benim planım: 3 sprint, 6 hafta"; kart "6-8 hafta · 3 sprint"; `yazilim.js:202` `Math.ceil((wk - 1) / 2)`. |
| 3 | AI demo yanlış sınıflandırma | **PARTIAL** | Eski 4 mesaj artık doğru: "Teklifinizi bekliyoruz…" → Teklif, "25 kişilik inşaat…" → Teklif/Yüksek, "Paragraf düzeni bozuk" → Destek, "harika, teşekkürler!!" → Olumlu/Düşük. **Yeni hatalar** (node ile `classify()` çalıştırıldı): "Sistem çalışmıyor acil" → **Teklif talebi** (`teklif` regex'indeki `sistem` destekten önce eşleşiyor); "2 kez yazıyorum cevap yok" → **Genel/Düşük** (`new RegExp("…\d+…")` string içinde `\d` → `d` oluyor, rakam kuralları hiç çalışmıyor). Düzeltme (b) bölümünde. |
| 4 | "EN ÇOK SORULAN" rozeti | FIXED | `yazilim/index.html:374` "Önerilen başlangıç". |
| 5 | İngilizce etikette Türkçe İ | FIXED | Playwright `innerText` (`.next-nav small, .eyebrow, .tag`): İngilizce terimde İ yok; yalnız Türkçe kelimeler (MİMARİ, TEKNOLOJİ). |
| 6 | Araç vakası yanlış slug + "30'dan fazla" | FIXED | `ucretsiz-arac-sitesi/index.html:72` `/pdf-birlestirme/`; sayı her yerde "70'ten fazla araç" (gerçek: 72). |
| 7 | Davetiye vakası çıkmaz sokak / LCV yok | FIXED | `dijital-davetiye-platformu/index.html:58` "Davetiye paketlerini gör", `:166` "Katılım bildirimi (LCV)", `:201` Dilek & Ömer linki, LCV'nin WhatsApp mesajına dönüştüğü anlatılıyor. |

### Eğitim (`FEEDBACK-egitim.md`)
| # | Madde | Durum | Kanıt |
|---|---|---|---|
| 1 | Üstü çizili "Normal fiyat" | FIXED | 4 program, 12 paket: "İkinci dönemden itibaren 4.900 TL" vb. `line-through` yalnız dekoratif (`.nt.on`, `.shift-row .now`). |
| 2 | "Hepsinde canlı ders" + 3.900 TL'den | FIXED | `egitim/index.html:32` "…Canlı ders isteyen canlı döneme katılır"; kartlar "3.900 / 7.400 TL", "2.900 / 5.900", "4.400 / 9.900" (kayıt / canlı). |
| 3 | Claude Code vaat ölçeği | FIXED | "bir araç sitesi ve giriş yapılan küçük bir CRM (müşteri + teklif ekranı)", etiket "temel bilgisayar becerisi yeter", "Kod bilmiyorsan…" notu. |

### Davetiye (`FEEDBACK-davetiye.md`)
| # | Madde | Durum | Kanıt |
|---|---|---|---|
| 1 | Gerçek davetiyede "örnek" şeridi | FIXED | `ornekler/dilek-omer/index.html` config `"barTitle":"Ömer'in kendi düğün davetiyesi","barSub":"Temmuz 2026'da kendi düğünümüzde kullandık"`; `demo.js:42` `C.barTitle ||`. |
| 2 | Paket içerik çelişkisi | FIXED | `davetiye/index.html:271` "Temanın hazır müziği ve 5 fotoğraflık galeri"; `:317` "…yazım hatası değişiklikleri her pakette ücretsiz; link değişmez." (Sayfa yeniden kuruluyor; son hâlde tekrar bakılmalı.) |
| 3 | Yazılım vakası + anasayfa çelişkisi | FIXED | Bkz. yazılım #7, anasayfa #3. |

### Araçlar temel (`_review/musteri/FEEDBACK-araclar-temel.md`)
| # | Madde | Durum | Kanıt |
|---|---|---|---|
| 1 | Hub'ta 1 araç | FIXED | `araclar/index.html` 72 `a.tool-card`, 10 kategori. |
| 2 | sitemap.xml'de 2 URL | **NOT FIXED** | `sitemap.xml` (6 Kas 00:43) hâlâ yalnız `/davetiye/ornekler/dilek-omer/` ve `/hesap-makinesi/`. Sitede ~150 indekslenebilir sayfa var (72 araç + 29 rehber + hub'lar + marka sayfaları). |
| 3 | Header ana butonu okunmuyor | FIXED | Playwright: açık tema `rgb(255,255,255)` / `rgb(63,138,23)` ≈ 4,3:1 (sınırda, kalın yazı için kabul), koyu tema `rgb(20,32,10)` / `rgb(155,229,100)` yüksek kontrast. |
| 4 | "reklamsız hız" yalanı | FIXED | `hesap-makinesi` description: "…Kurulum ve üyelik yok." |
| 5 | Hub SSS çevrimdışı vaadi | FIXED | `araclar/index.html:135` "kütüphane indikten sonra interneti kapatıp ikinci dosyayı dene" → artık doğru (aşağıda #pdf-1). |

### Araçlar temel (`_review/musteri-araclar/FEEDBACK-araclar-temel.md`)
| # | Madde | Durum | Kanıt |
|---|---|---|---|
| 1 | Hub listeleri derlemeye bağlı | FIXED | `_scripts/build.mjs:201-204` kart sayısı < 3 ise uyarı. Hub'lar dolu. |
| 2 | Breadcrumb kategori hub'ını atlıyor | FIXED | 72 araç sayfasının hepsinde 2. kırıntı kategori hub'ı (`/pdf-araclari/` 8, `/hesaplama-araclari/` 18, `/resim-araclari/` 8…); JSON-LD BreadcrumbList 72/72 sayfada 3 öğe. |
| 3 | Kategori adları | FIXED | Breadcrumb "Resim araçları", "Eğlence araçları"; CATS aynı. Küçük artık: `CATS.medya = "Ses, video ve cihaz testleri"` ↔ breadcrumb/H1 "Ses ve video araçları" (COULD). |

### Hesaplama (`FEEDBACK-araclar-hesap.md`)
| # | Madde | Durum | Kanıt |
|---|---|---|---|
| 1 | Kıdem < 1 yıl hero | FIXED | 01.03.2026–06.11.2026, 50.000 TL: `.result--hero.result--none` "KIDEM TAZMİNATI HAKKI / Yok / Çalışma süren 8 ay 5 gün… 01.03.2027 tarihinde 1 yılı doldurursan yaklaşık 49.620,50 TL net alırsın." (`kidem-390-under1y.png`) |
| 2 | Brüt-net mobilde rakam katlanma altında | FIXED | 390 px: `.result--hero` top 547 / bottom 715 (ekran 844). Gelişmiş alanlar "EK AYARLAR" altında. |
| 3 | `#ay` varsayılanı Ocak | FIXED | `#ay` = 11 "Kasım"; hero "KASIM NET MAAŞ 36.511,30 TL · Ocak'ta 40.207,53 TL · Yıllık ortalama 38.844,64 TL…". |
| 4 | Sağlık sayfalarında CRM reklamı | FIXED | gebelik/VKİ/ideal kilo `data-ad-context="saglik"`; ADS'te `saglik` yalnız davetiye-bebek + sosyal kartlarda. |

### PDF / görsel (`FEEDBACK-araclar-pdf-gorsel.md`)
| # | Madde | Durum | Kanıt |
|---|---|---|---|
| 1 | Çevrimdışı iddiası | FIXED (a yolu) | `filetools.js:365-382` `meta[name=ft-preload]` + `requestIdleCallback`; "internet kesilse" diyen 14 sayfanın 14'ünde preload meta var. Test: jpg-to-pdf yüklendi → 5 sn → `context.setOffline(true)` → 2 JPG → `1-2-sayfa.pdf` indi. Arka plan silme metni "~53 MB bir kez indirilir" olarak dürüst. |
| 2 | Mobilde ana düğme ekran dışında | FIXED | Dosya seçince `#go` y=786 (sticky `.ft-actionbar`), `.ft-adv` mobilde kapalı (`jpg2pdf-390-loaded.png`). |
| 3 | İş sonrası reklam kartı sonucu örtüyor | FIXED | İş bitince overlay yok; sonuç "PDF hazır: 2 sayfa, 552,8 KB. İndirme başladı." görünür (`jpg2pdf-390-done.png`). |
| 4 | jpg-to-pdf desteklenmeyen dosya | FIXED | PDF seçilince `#st`: "x.pdf eklenmedi: PDF bir resim değil. PDF dosyalarını tek dosyada toplamak için PDF birleştirme aracını kullan." HEIC otomatik JPG'ye çevriliyor (SSS'de yazıyor). |
| 5 | QR mobil önizleme | FIXED | 390 px'te URL yazınca QR hemen giriş alanının altında, ayarlar `<details>` kapalı (`qr-390-filled.png`). |

Not: metin-zaman feedback'inde MUST madde yok.

---

## (b) Tutarlılık taraması: sorunlar ve hazır düzeltmeler

Tutarlı olanlar (sorun yok): davetiye 990 / 1.790 / 2.990 ₺ ve toplu 790 / 690 (anasayfa, rehberler, davetiye); yazılım 25.000 / 120.000 / 90.000 / 60.000 / 30.000 TL ve bakım 7.500 TL/ay; eğitim 3.900/7.400 · 2.900/5.900 · 4.400/9.900 · 4.400/9.400 · mentorluk 2.500 TL (anasayfa "Eğitimler 2.500 TL'den" doğru); "48 saatte taslak" / Premium 24 saat her yerde aynı; CRM = Laravel 13 + Filament 5 + MySQL (11 yer), SMS = Java 21 + Spring Boot 4 + referans mimari; video hattı sırası aynı; WhatsApp `wa.me/905535846263` 412 yerde, başka numara yok; e-posta `omerfarukermis171@gmail.com` 203 yerde, yazım hatalı varyant yok (`nomerfarukermis171` eşleşmesi `\n` kaçışından kaynaklı, hatalı değil); sosyal: `@ermisfaruk` YouTube, `@labfaruk` Instagram/Threads, `@omerfarukermis` TikTok, GitHub `omer-faruk-ermis`, hepsi tutarlı. Yayındaki sayfalarda [gizli sektör]/[gizli]/[gizli] yok ("[gizli]" yalnız internet hız testinde telekom anlamında). Araç sayısı: kayıtlı 72 araç; sitede "70'ten fazla" doğru, "45" kalmamış.

### B1. sitemap.xml eski (MUST)
- `sitemap.xml`: 2 URL. → Yayından hemen önce **argümansız** `node _scripts/build.mjs` çalıştırılmalı (yalnız argümansız derleme sitemap yazar, `build.mjs:217`). Sonra `grep -c "<loc>" sitemap.xml` ≥ 140 olmalı.

### B2. Gizli müşteri bilgisi deploy'a sızabilir (MUST)
- `.gitignore` yalnız `_review/**/*.png|jpg|webp|pdf|zip` dışlıyor; `.md` dosyaları commit'lenir ve GitHub Pages'te herkese açık olur. `robots.txt` "Disallow: /_review/" dosyayı gizlemez, adresini ilan eder.
- `_review/musteri/FEEDBACK-anasayfa.md:26` "[gizli]-3 … [gizli]-1 … Diğer 6 [gizli] … ([gizli] [gizli])" diyor: gizli müşterinin sektörü.
- → `.gitignore`'a ekle:
  ```
  _review/
  _plan/
  ```
  (Ya da `_review` ve `_plan`'ı repo dışına taşı. `_scripts/` kalabilir.)

### B3. Rehber: eski araç sayısı ve bozuk cümle (SHOULD)
- `rehber/claude-code-nedir/index.html:60` ve kaynak `_scripts/rehber-gen/articles/15-claude-code.mjs:15`
  - Şu an: `Bu sitenin, içindeki 50'den fazla aracın ve şirket içi CRM'in kodunun büyük kısmını Claude Code yazdı; kararları ben verdim.`
  - Yeni: `Bu sitedeki 70'ten fazla aracın ve şirket içi CRM'in kodunun büyük kısmını Claude Code yazdı; kararları ben verdim.`
- Aynı dosya `:137` ve kaynak `:96`: `(50 araç sayfasına aynı SEO yapısını kurmak gibi)` → `(70'ten fazla araç sayfasına aynı SEO yapısını kurmak gibi)`.
- Yalnız HTML'i düzeltme; üretici `.mjs` düzeltilmezse sonraki derleme eski metni geri yazar.

### B4. Yazılım AI demosu: regex hataları (MUST #3'ün kalanı)
- `yazilim/yazilim.js:41`: string içindeki `\d` ve `\.` JavaScript string kaçışında kayboluyor.
  - Şu an: `…|\d+\.? ?(kez|kere) yazıyorum|kaç (kez|kere)|\d+ ?(gündür|haftadır|aydır)|gecikti|gecikme")`
  - Yeni: `…|\\d+\\.? ?(kez|kere) yazıyorum|kaç (kez|kere)|\\d+ ?(gündür|haftadır|aydır)|gecikti|gecikme")`
- `yazilim/yazilim.js:40-46` RULES sırası: arıza mesajı satış fırsatı sayılıyor. `teklif`'i ikiye böl, `destek`'i arasına koy:
  ```js
  ["sikayet", …],
  ["ortak", …],
  ["teklif", /teklif|fiyat|ne kadar|bütçe|ücretlendir|satın al|paket|demo/],
  ["destek", /giriş|şifre|hata|çalışmıyor|açılmıyor|bağlan|yüklen|güncelle|sorun|bozuk|donuyor|yavaş|görünmüyor/],
  ["teklif", /proje|sistem|panel|yazılım|lazım|istiyoruz|istiyorum|kişilik|firma|şirket|ihtiyacımız|takip edecek/],
  ["fatura", …],
  ["tesekkur", …]
  ```
  (`destek` içinden `uygulama` çıkarıldı; "Uygulama için teklif istiyoruz" teklif kalsın.) Kontrol: "Sistem çalışmıyor acil" → Destek/Yüksek; "2 kez yazıyorum cevap yok" → Şikâyet/Acil; eski 4 mesaj aynı sonucu vermeli.

### B5. B2C fiyatlarında KDV ve ödeme yöntemi (SHOULD, Ömer teyit etmeli)
- `yazilim/index.html:396` "Faturalı çalışıyorum; fiyatlara KDV dahil değildir." Davetiye ve eğitim sayfalarında KDV durumu hiç yazmıyor. Tüketiciye satılan üründe gösterilen fiyatın vergiler dahil son fiyat olması gerekir.
  - `davetiye/index.html` fiyat tablosunun altına (yeniden kurulan sayfada): `Fiyatlara KDV dahildir; tek sefer ödenir.`
  - Eğitim paket kartlarının altına (`egitim/*/index.html`, "İkinci dönemden itibaren…" satırının yanına): `KDV dahil.`
- Ödeme yöntemi çelişiyor: eğitim "Havale/EFT ya da kredi kartı" (`egitim/index.html`, 4 program SSS), davetiye "havale/EFT". Kart altyapısı (iyzico/PayTR linki) gerçekten varsa davetiyeye de ekle: `Havale/EFT ya da kredi kartı (ödeme linki); ödeme taslağı onayladıktan sonra.` Yoksa eğitimden "kredi kartı"yı çıkar.
- "Faturalı çalışıyorum" ve "kişisel ya da şirket adına fatura kesilir" ifadelerinin gerçek vergi kaydına dayandığı Ömer'den teyit edilmeli; değilse yanlış beyan olur.

### B6. Doğrulanmamış kişisel rakamlar (SHOULD, Ömer teyit etmeli)
Sahte sosyal kanıt yok, ama aşağıdakiler kontrol edilemeyen kişisel iddialar:
- `egitim/index.html:216`, `egitim/youtube-kanal-buyutme/index.html:315`, `egitim/yapay-zeka-egitimi/index.html:304`, `egitim/ai-ile-yazilim-gelistirme/index.html:293`, `egitim/ai-icerik-otomasyonu/index.html:320`, `egitim/birebir-mentorluk/index.html:179`: "2012 · Sıfır takipçiyle attığım bir video sabaha 12 bin izlendi." Doğruysa en az bir yerde videoya link ver; değilse: `2012 · İlk videolarımdan biri beklemediğim kadar izlendi. Bu işi çözdüğümü sandım, çözmemiştim.`
- `egitim/youtube-kanal-buyutme/index.html:94` "Aynı kanalda bir video yüz binleri bulur, bir başkası 50 izlenmede kalır": kanal verisiyle uyumluysa kalsın.
- `index.html` DENEY-017: "Üretimde, birden çok YouTube kanalında kullanılıyor.": kanal sayısı doğruysa kalsın.
- `portfolyo/ornekler/04-isvicre/index.html:268` "7+ yıldır yazılım geliştiriyorum" (noindex örnek, ama linkli). Başka hiçbir sayfada yazılım yılı yok. Gerçek değilse kaldır.
- Küçük yıl çelişkisi: `index.html:265` "Başlangıç: 2011", eğitim zaman çizelgesi "2012'deki ilk denemelerimden". Tek yıl seç; öneri `youtube-kanal-buyutme/index.html:324` → `2011'deki ilk denemelerimden`.

### B7. Diğer küçük tutarsızlıklar (COULD)
- Başlık ayracı: medya araçları `—` ("Ekran Kaydı Alma — Online…", "Mikrofon Testi — …", "IP Adresim Ne? — …", "İnternet Hız Testi — …"), davetiye örnekleri `—`, diğer araçlar `–`. Tek ayraç: `–`.
- `_partials/header.html` "Dijital Davetiye" (Title Case), anasayfa menüsü "Dijital davetiye". → `Dijital davetiye`.
- `ip-adresim/index.html`: aynı sayfada "tarayıcınız ipify.org'a" (siz) ve "tarayıcın ipify.org'a" (sen). → Araç sitesi sesi "sen": `tarayıcın`.
- `qr-kod-olusturucu` breadcrumb "Resim araçları", `qr-kod-okuyucu` "Geliştirici araçları". QR iki aracı aynı kategoride olsun (öneri: ikisi de Resim araçları).
- `davetiye/index.html:43` alan adı "yıllık 690 TL" ile toplu davetiye "10 ve üzerinde 690 TL" aynı rakam; karışabilir ama hata değil.
- Kira rehberi `rehber/kira-artis-orani-nasil-hesaplanir/`: "Ekim 2026'da yıllık TÜFE %29,77" rakamı `_plan/tools-research.md`'de yok (yalnız 12 aylık ortalama %31,23 ve kaynak notu var). TÜİK 3 Kasım bülteninden teyit et.
- `index.html` meta description araçları ve rehberi anmıyor: `Ankara'da yazılımcı. Özel yazılım, CRM ve yapay zekâ entegrasyonu, dijital davetiye, eğitimler, ücretsiz online araçlar ve rehberler.` (≈150 kr.)

---

## (c) Yeni alanlar

### Rehber (/rehber/ + örneklem: asgari ücret, kira artışı, yapay zekâ ile para kazanma, Claude Code nedir, dijital davetiye nasıl hazırlanır)
Genel: hepsi 1.100-1.500 kelime, title ≤ 57, description 143-153, tek H1, konsol hatası ve taşma yok. Ton doğal, "kısa cevap" kutusu iyi, sahte vaat yok ("Rakam vaadi yok", saadet zinciri uyarısı, 20/B istisnası için "vergi danışmanlığı değildir" notu). 2026 rakamları `tools-research.md` ile birebir: asgari brüt 33.030 / net 28.075,50 / işveren 40.874,63; SGK tavanı 297.270; kıdem tavanı 64.948,77 / 73.729,87; GV dilimleri 190.000-400.000-1.500.000-5.300.000; kira Kasım 2026 %31,23 (`tr-params-2026.js:108` ile aynı).

- **SHOULD: Pratik rehberlerin kapanış CTA'sı gelir getirmiyor.** asgari-ücret, brütten-nete, kıdem, kira, KDV, e-Devlet PDF, iPhone JPG, internet hızı, mikrofon, laptop kamerası, sesli yazma, Instagram çekilişi, tek PDF: son WA butonu `data-wa="Merhaba Ömer, rehberini okudum, bir sorum var."`. Bu, ücretsiz destek talebi toplar (maaşını soran 1.000 kişi = WhatsApp yükü, sıfır gelir). Öneri: bu 13 sayfada WA butonunu kaldır; yerine ilgili araç + bağlama uygun hizmet:
  - Maaş/kıdem/kira/KDV rehberleri: `İşletmen için bordro, teklif ya da fatura takibini Excel'den panele taşımak istersen → /yazilim/` ve WA metni `Merhaba Ömer, rehberden geldim; işletmem için teklif/fatura takibi panelini konuşmak istiyorum.`
  - Teknik sorun rehberleri (mikrofon/kamera/internet/PDF): yalnız araç CTA'sı kalsın (zaten var).
- **SHOULD: /rehber/ H1 anahtar kelimesiz** → `rehber/index.html` H1 "Önce sorun, sonra adım adım çözüm." → `<h1>Rehberler: teknik sorunlar, maaş, davetiye, yapay zekâ <span>Önce sorun, sonra adım adım çözüm.</span></h1>` (araçlar hub'ındaki kalıpla aynı).
- **SHOULD:** claude-code-nedir eski sayı + bozuk cümle (B3).
- **COULD:** Claude Pro "aylık 20 $" ifadesi rehberde ve eğitimde var; fiyat değişirse iki yerde birden güncellenmeli (tek kaynak: `tr-params` benzeri bir sabit ya da "Kasım 2026 itibarıyla" notu, rehberde zaten tarih var).

### Yeni araçlar (390 px, Android UA)
| Araç | İlk ekranda iş görüyor mu? | Dürüstlük | Bulgular |
|---|---|---|---|
| /ekran-kaydi/ | Telefonda çalışmadığını ilk ekranda söylüyor (sarı uyarı kutusu, `MT.hasDisplay` mobilde false) | İyi | **SHOULD:** uyarı kutusunda "iPhone" / "Android" `<b>` blok gibi kırılıyor, ek alt satıra düşüyor: "iPhone" ⏎ "'da Denetim Merkezi…" (`ekran-kaydi-390-android.png`). → `<b>iPhone'da</b> Denetim Merkezi › Ekran Kaydı…`, `<b>Android'de</b> bildirim panelini aşağı çek…` (ek, `<b>` içinde). |
| /mikrofon-testi/ | Evet, "Mikrofonu test et" 584 px | İyi | Sorun yok. |
| /internet-hiz-testi/ | Evet, "Testi başlat" 692 px | İyi: "Test sunucusu: Cloudflare Amsterdam (AMS). Bu test yaklaşık 237,6 MB veri kullandı." Uçtan uca çalıştı (222,6 / 44,5 Mbps, ping 56 ms). Mobil veri uyarısı SSS'de. | **COULD:** mobil veri uyarısını butonun altına tek satır taşı: `Hızlı hatta 100-300 MB veri harcar; mobil veride dikkat.` |
| /ip-adresim/ | Evet, IP ilk ekranda | İyi: ipify ve ipwho.is'e gidildiği yazıyor | COULD: sen/siz karışık (B7). |
| /doviz-cevirici/ | Evet, sonuç 690-820 px | İyi: "ECB referans kuru, 5 Kasım 2026, alındı…" Frankfurter API. "internet yokken de çalışır" son alınan kurla, doğru. | Sorun yok. |
| /birim-cevirici/ | Evet | İyi | Lead "90'a yakın birim" somut. Sorun yok. |
| /qr-kod-okuyucu/ | Kısmen: "Kamerayı aç" 574 px'te görünür | Gizlilik notu doğru | **SHOULD:** telefonda lead ve dropzone masaüstü dili kullanıyor ("Ekran görüntüsünü sürükle, Ctrl+V ile yapıştır", "bırak ya da seç", Ctrl + V tuş rozetleri). Telefondaki kullanıcının asıl işi kamera. → `(pointer:coarse)` iken "Kamerayı aç" düğmesini dropzone'un üstüne al, dropzone başlığı `Galeriden QR görseli seç`, tuş rozetlerini gizle; lead: `Kamerayı aç ya da galeriden QR'lı bir görsel seç. Kod telefonunda çözülür; bağlantıysa açmadan önce gideceğin siteyi gösteririz.` |
| /json-formatlayici/ | Evet | İyi: hata Türkçe ve konumlu ("Geçersiz JSON · satır 1, sütun 17 · Son öğeden sonra fazladan virgül var.") | Sorun yok. |

### /portfolyo/ornekler/
- `noindex, follow` doğru, 15 kart, taşma yok. **COULD:** örnekler eski anasayfa metnini taşıyor: "Şirketlere CRM ve yapay zekâ servisleri geliştiriyorum" (`01-lab-defteri:212`, `03-terminal:156,240`, `04-isvicre:198`, `06-masaustu-98:227`, `07-modul:221`) ve `04-isvicre:268` "7+ yıldır yazılım" (B6). Bir ziyaretçi örnek açarsa çelişki görür. → `Bir B2B şirketin CRM'ini ve yapay zekâ servisini geliştirdim; aynısını işletmeler için kuruyorum.`

### Davetiye örnekleri (390 px, iPhone UA): söz/kız isteme, baby shower, mevlüt, mezuniyet, kır düğünü, sahil düğünü
Genel: altısı da tema başına gerçekten farklı ve şık. Tarih-gün eşleşmeleri doğru (27.03.2027 Cmt, 25.04.2027 Paz, 06.06.2027 Paz, 25.06.2027 Cuma, 11.09.2027 Cmt, 21.08.2027 Cmt), geri sayımlar doğru (141 / 170 / 212 / 231 / 309 / 288 gün). Örnek LCV artık "Bu örnekte mesaj size gösterilir; gerçek davetiyede doğrudan … gider" diyor (eski SHOULD 4 yapılmış). Mevlüt'te müzik varsayılan kapalı, "Mekânı cennet olsun", başörtüsü notu: kültürel olarak yerinde. Konsol hatası yok, taşma yok.

- **SHOULD: "Bu bir örnek davetiyedir" şeridi açılış ekranında asıl bilgiyi kapatıyor.** `.dv-bar` sabit, alttan 787-833 px. Söz/kız isteme'de **tarih "27.03.2027"** (`m-dvs-soz-kiz-isteme.png` 1. kolon), baby shower'da **tarih kartı "25 Nisan · Pazar 14.00 · Limonlu Bahçe"**, kır düğününde giriş paragrafı şeridin altında kalıyor. Gelin ilk ekranda tarihi göremiyor. → `davetiye/assets/demo.js` (bar oluşturma, `:40-51`): şeridi `is-off` ile başlat, `scrollY > innerHeight * 0.6` olunca göster:
  ```js
  bar.classList.add("is-off");
  var onS = function () { if (scrollY > innerHeight * 0.6) { bar.classList.remove("is-off"); removeEventListener("scroll", onS); } };
  addEventListener("scroll", onS, { passive: true });
  ```
- **SHOULD: Baby shower balonları metni kesiyor.** `ornekler/baby-shower/index.html` `.floaters span` (z-index'siz, `position:absolute`) giriş paragrafının üstünden geçiyor: "Mayıs", "minik", "sonrası" kelimelerinin üstünde balon ve ip (`m-dvs-baby-shower.png`). → `<style>` içine: `.hero .wrap{position:relative;z-index:1} .floaters{z-index:0} @media (max-width:640px){.floaters span{opacity:.35}}`.
- **COULD: Sahil düğünü saati çelişiyor.** Hero şeridi "21.08.2027 · 19.00 · CUNDA"; program "18.30 Karşılama", bilgi kutusu "Nikâh 19.15 gün batımı". Ayvalık'ta 21 Ağustos'ta güneş ~19.55'te batar. → Hero `21.08.2027 · 18.30 · CUNDA`, nikâh `19.45 · Güneş denize değerken`.
- **COULD:** Geri sayım dairelerinin 4.'sü 390 px'te alt satıra düşüyor (baby shower "28 SANİYE", sahil "39 SANİYE"). → `@media (max-width:420px){ .cd{gap:8px} .cd > *{width:72px} }` ya da saniyeyi mobilde gizle.
- **COULD:** Görseller yer dışı: sahilde "Beyaz badana" Santorini (Yunanistan) fotoğrafı, mevlüt'te Kayseri/Talas etkinliğine İstanbul Sultanahmet fotoğrafı ("Akşam ezanı" etiketi, program 15.15'te bitiyor). Dikkatli bakan anne fark eder; Cunda/Ayvalık taş ev ve Kayseri cami görseliyle değiştir, ya da etiketleri genel yap ("Ezan vakti").

---

## (d) Gelire etkisine göre ilk 10 düzeltme

1. **sitemap.xml'i yenile** (B1). 2 URL ile Google 72 aracı, 29 rehberi ve hizmet sayfalarını geç bulur. Sitenin trafiği (reklam slotları ve hizmetlere geçiş) buna bağlı. Argümansız `node _scripts/build.mjs`, sonra `<loc>` sayısını kontrol et. *(MUST, NOT FIXED)*
2. **`_review/` ve `_plan/`'ı deploy'dan çıkar** (B2). `FEEDBACK-anasayfa.md` gizli müşterinin sektörünü ([gizli sektör]/[gizli]) açıkça yazıyor. Yayına çıkarsa tek gerçek B2B referansı riske girer. `.gitignore`'a iki satır. *(MUST)*
3. **Anasayfaya `/araclar/` ve `/rehber/` linki** (eski anasayfa SHOULD 10 yapılmamış). `index.html`'de iki hub'a da 0 link var; marka footer partial'ında (`_partials/footer.html`) `/araclar/` yok. Footer "Projeler" sütununa `<li><a href="/araclar/">Ücretsiz araçlar (70+)</a></li>` ve `<li><a href="/rehber/">Rehberler</a></li>`, DENEY-019 sonucuna `Yayında: <a href="/araclar/">70'ten fazla araç</a>.` ekle. Hem link gücünü hem marka→araç→hizmet döngüsünü bağlar.
4. **Yazılım hero demosunu düzelt** (B4). B2B alıcının ilk denediği şey; "Sistem çalışmıyor acil" mesajına "Teklif talebi / Satış" demesi "bu AI işi bilmiyor" dedirtir. İki satırlık regex düzeltmesi. *(MUST PARTIAL)*
5. **Davetiye örneklerinde şeridi ilk ekrandan kaldır** (c). Gelin adayları Instagram'dan doğrudan örneğe düşüyor; ilk ekranda tarih/mekân şeridin altında kalınca örnek yarım görünüyor. `demo.js`'e 4 satır.
6. **KDV ve ödeme yöntemini netleştir** (B5). Davetiye ve eğitim fiyatlarında "KDV dahil" yazmıyor, ödeme yöntemleri çelişiyor (eğitim kart, davetiye sadece havale). Gelinin "kartla ödeyebilir miyim?" ve muhasebecinin "fatura?" sorusu satışı durduruyor. "Faturalı çalışıyorum" ifadesini Ömer teyit etmeli.
7. **Rehber kapanış CTA'larını hizmete bağla** (c). 13 pratik rehber "bir sorum var" WhatsApp'ı ile bitiyor. Bu ücretsiz destek yükü getirir, gelir getirmez. Araç CTA'sı kalsın, maaş/KDV/kira rehberlerine işletme paneli CTA'sı eklensin.
8. **Doğrulanmamış kişisel rakamları teyit et ya da yumuşat** (B6). "Sıfır takipçiyle… 12 bin izlendi" 6 sayfada; "7+ yıldır yazılım" bir örnekte. Eğitim satışında güven, kontrol edilebilir kanıttan gelir (link ver). Brief uydurma sosyal kanıtı yasaklıyor; hukuki risk de var.
9. **QR okuyucuyu telefonda kamera öncelikli yap ve ekran kaydı uyarısındaki kırılmayı düzelt** (c). QR okuyucu yüksek hacimli bir mobil arama ("karekod okuma"); masaüstü "Ctrl+V / sürükle" dili mobil kullanıcıyı kaybettiriyor.
10. **Claude Code rehberinde "50'den fazla" → "70'ten fazla" ve cümleyi düzelt** (B3), **/rehber/ H1'ine anahtar kelime ekle**. Claude Code rehberi doğrudan 4.400 / 9.900 TL'lik programa trafik taşıyan sayfa; ilk cümledeki bozukluk ve eski sayı ilk izlenimi zayıflatıyor. Üretici `.mjs` dosyası da düzeltilmeli.

Sayım: MUST 35 → FIXED 33 · PARTIAL 1 (yazılım AI demosu) · NOT FIXED 1 (sitemap.xml).
