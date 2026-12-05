# FEEDBACK — araclar-temel (/araclar/, /hesap-makinesi/)

Yöntem: 390/1440 görüntüler (`araclar-*`, `hm-*`, `hm-390-sci.png`, `araclar-header-zoom.png`), metin/meta dökümü, Playwright: hub araması, kategori çipleri, "Araç öner" formu (WhatsApp URL), hesap makinesinde 30+ işlem (basit, bilimsel, klavye, kopyala, geçmiş, yeniden yükleme).

Hesap makinesi doğru çalışıyor: `200×15%`=30, `200+15%`=230, `200−15%`=170, `0,1+0,2`=0,3, `2+3×4`=14, `(2+3)×4`=20, `sin(30)` DEG=0,5 / RAD=-0,988, `170!` çalışıyor, `171!` "Hata", `1÷0` "Hata", klavyede `12.5*2` ve `3,5+1,25` doğru, Esc temizliyor, kopyala panoya yazıyor, geçmiş yeniden yüklemede duruyor. Konsol hatası yok.

## Puanlar
| Persona | Puan | Not |
|---|---|---|
| Google'dan "jpg to pdf" arayıp gelen öğrenci (hub'a düşerse) | 3 | Hub'da tek araç (hesap makinesi) var; "pdf" araması "Bu aramaya uyan araç yok" diyor. |
| Muhasebeci (hesap makinesi) | 7 | Hızlı, klavye desteği iyi, % mantığı doğru; "reklamsız" vaadi ile iki reklam kutusu çelişiyor. |
| Awwwards jürisi | 7 | Temiz, ferah; header'daki ana buton koyu temada okunmuyor. |
| Türkçe editör | 7 | Akıcı; aynı sayfada sen/siz karışık, bir yanlış teknik vaat var. |
| SEO uzmanı | 4 | Hub 214 kelime, H1'de anahtar kelime yok, sitemap'te 2 URL var, related blok boş, hesap makinesi 292 kelime. |

## Düzeltmeler

### MUST
1. **Hub boş: 1 araç** → `/araclar/` derlenmemiş: "1 araç", sadece "Hesaplama araçları 1"; `assets/data/` altında 45 araç kayıtlı (tools-hesap 17, tools-metin-zaman 11, tools-pdf-gorsel 16, tools 1). "pdf" araması 0 sonuç veriyor, `#pdf #gorsel #metin #finans` çapaları yok. → `node _scripts/build.mjs araclar hesap-makinesi` (ve diğer araç klasörleri) çalıştırılıp hub ızgarası, sayaç ve `<!--@related:…-->` blokları doldurulmalı. /hesap-makinesi/ "Diğer hesaplama araçları" başlığı şu an boş.
2. **sitemap.xml'de yalnız 2 URL** (`/davetiye/ornekler/dilek-omer/`, `/hesap-makinesi/`) → Tüm site derlemesinde sitemap'in tüm indekslenebilir sayfaları içerdiğini doğrula; yayından önce engelleyici.
3. **Header'daki ana buton okunmuyor** (araç header'ı, tüm araç sayfaları) → "AI Eğitimleri" `.btn--primary` içinde ama header link rengi eziyor: açık temada `#3B3F47` yazı / `#3F8A17` zemin = kontrast ~2,4:1; koyu temada `#C9C5BC` / `#9BE564` = ~1,2:1 (neredeyse görünmez). → Header nav seçicisi `.btn` hariç tutulmalı: `.site-header nav a:not(.btn){color:var(--muted)}` ya da `.site-header .btn--primary{color:var(--on-accent,#15171C)}`. core.css/partial değişikliği; ana ajan.
4. **"reklamsız hız" yalan** → /hesap-makinesi/ meta description "… Kurulum yok, reklamsız hız." Sayfada iki "REKLAM" kutusu var (masaüstünde ilk ekranda ikisi birden). → Description: `"Ücretsiz online hesap makinesi. Basit ve bilimsel mod, işlem geçmişi, klavye desteği, yüzde, kök, üs ve sin/cos/tan. Kurulum ve üyelik yok."` (≈150 karakter).
5. **Teknik olarak yanlış vaat** → /araclar/ SSS: "internet bağlantın kesilse bile sayfa açıkken araç çalışmaya devam eder." PDF/görsel kütüphaneleri dosya seçilince CDN'den yükleniyor (vaka sayfası da böyle anlatıyor); bağlantı kesikken ilk dosyada araç çalışmaz. → `"Hayır. PDF ve resim araçları dosyayı tarayıcının içinde işler; dosya cihazından çıkmaz. Araç gereken kütüphaneyi bir kez indirir, sonrasında işlem tamamen cihazında yapılır."` (JSON-LD FAQ metni de aynı olmalı).

### SHOULD
6. **Hub H1 anahtar kelimesiz** → H1 "İşini gör, sekmeyi kapat." → `<h1>Ücretsiz online araçlar <span>İşini gör, sekmeyi kapat.</span></h1>` (slogan alt satır/renkli kalsın). Title zaten doğru.
7. **Hub ince içerik (214 kelime)** → Brief 400-900 kelime istiyor. "Neden bu araçlar?" altına: en çok kullanılan 10 aracın tablosu (araç → ne işe yarar → link), "Dosya gerçekten cihazda mı kalıyor? Nasıl kontrol edersin" (tarayıcı geliştirici araçları → Ağ sekmesi, 3 adım), kategori başına 2 cümle. Kategori hub'larına anahtar kelimeli link: "PDF araçları", "resim küçültme ve dönüştürme araçları".
8. **Çip davranışı tutarsız** → PDF, Görsel, Hesaplama, Metin, Zaman, Eğlence çipleri kategori sayfasına gidiyor; "Finans & maaş" sayfa içi `#finans` çapasına. → Ya hepsi sayfa içi filtre (önerilen: hub'da kal, `aria-pressed`) ya da finans için de hub sayfası.
9. **Mobilde arama kutusu** → Placeholder "Ne yapmak istiyorsun? Örn: pdf birleştir, kdv, kelime" 390px'te "Örn: pdf" diye kesiliyor ve "/" kısayol rozeti metnin üstüne biniyor. → Mobil placeholder `"Araç ara: pdf, kdv, kelime…"`; `@media (hover:none){ .kbd-hint{display:none} }`.
10. **sen/siz aynı sayfada karışık** → /hesap-makinesi/ gövde "yazabilirsin, geçebilirsin" (sen), SSS "Sayıyı yazıp % tuşuna basın … kullanabilirsiniz" (siz); /araclar/ gövde sen, SSS "muhasebeciniz … doğrulayın" (siz). Araç sayfaları için tek ses seç (öneri: sen) ve SSS + JSON-LD metnini ona çevir: `"Sayıyı yazıp % tuşuna bas."`, `"Ondalık için nokta ya da virgül kullanabilirsin."`, `"muhasebecinle ya da ilgili kurumla doğrula."`
11. **/hesap-makinesi/ içerik 292 kelime** (yüksek hacimli anahtar kelime) → 2 bölüm ekle: "Hesap makinesiyle KDV ekleme ve çıkarma" (`1000 + 20 %` = 1.200; KDV'li fiyattan KDV hariç: `1200 ÷ 1,2`), "Taksit ve faiz için hızlı hesap" (örnek + /kredi-hesaplama/ linki). Hedef 500+ kelime.
12. **Hata mesajları** → "Hata" çok kuru. `1÷0` → `"Sıfıra bölünemez"`, eksik ifade (`1+`) → `"İşlem eksik"`, `171!` → `"Sayı çok büyük"`.

### COULD
13. Büyük sonuç `9,99999998e+17` biçimi Türk kullanıcıya yabancı → `9,99999998 × 10¹⁷`.
14. Eksi işareti tutarsız: girişte `−` (U+2212), sonuçta `-4` (hyphen) → sonuçta da `−`.
15. Masaüstünde iki reklam aynı anda ilk ekranda (yan sütun + hesap makinesinin altı) → yan sütundaki kalsın, alttakini içerik bölümünün sonuna taşı.
16. Araç header marka adı "Ücretsiz Araçlar" ⌘ ikonuyla ana markadan (ÖF) kopuk; footer'da ya da header alt satırında `"Ömer Faruk Ermiş'in araçları"` ile bağ kur (araç trafiğini hizmetlere taşımanın tek köprüsü).
