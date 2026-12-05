# Müşteri gözüyle inceleme: araclar-temel

Kapsam: /araclar/, /pdf-araclari/, /resim-araclari/, /hesaplama-araclari/, /metin-araclari/, /zaman-araclari/, /eglence-araclari/, /hesap-makinesi/
Yöntem: 390×844 (Android UA, dokunmatik) ve 1440×900 ekran görüntüsü, DOM ölçümü (katlanma çizgisi, reklam yeri, kelime sayısı, JSON-LD, bayt). Arama kutusu ve hesap makinesi elle denendi.
Önemli not: İncelemenin başında localhost:4610'daki hub'lar eski derlemedeydi: /araclar/ "1 araç" diyordu, /pdf-araclari/ yalnız JPG to PDF'i listeliyordu (`araclar-390-top.png`, `pdf-araclari-390-top.png`). Ben scratchpad kopyasında derleyip 45 aracı gördüm (`rebuilt-*.png`). Ana ajan 01:43'te siteyi yeniden derlemiş; şu an /araclar/ 55 kart, /pdf-araclari/ 8 kart gösteriyor. Puanlar derlenmiş hâle göredir.

Ekran görüntüleri: `araclar-390-top.png`, `pdf-araclari-390-top.png` (eski derleme), `rebuilt-araclar-1440.png`, `rebuilt-araclar-390-full.png`, `rebuilt-pdf-araclari-390-top.png`, `rebuilt-hesaplama-araclari-390-full.png`, `hesap-makinesi-390-top.png`.

## Persona puanları

| Persona | Puan | Kısa gerekçe |
|---|---|---|
| Üniversite öğrencisi (Android, "jpg to pdf") | 7/10 | /araclar/'a düşerse arama kutusu hemen görünüyor, "pdf" yazınca buluyor. Mobilde kartlar tek sütun ve uzun; PDF grubunu geçmek 8 ekran kaydırma istiyor. |
| 45 yaş çalışan ("kıdem tazminatı 2026") | 7/10 | /hesaplama-araclari/ temiz ama "kıdem" kartı listenin ortasında. Sayfada "2026 parametreleri" bilgisi var, bu güven veriyor. |
| Esnaf ("kdv hesaplama") | 8/10 | Hesap makinesi mobilde çok rahat: tuşlar büyük, ekran katlanma çizgisinin üstünde. |
| Anne ("gebelik hesaplama") | 6/10 | Arama kutusunda "hamile" yazınca sonuç yok (eşanlam yok). |
| SEO uzmanı (ilovepdf / hesaplama.net kıyası) | 5/10 | Hub'lar 80-150 kelime, 3 SSS. /araclar/ H1'inde anahtar kelime yok. Araç sayfalarındaki breadcrumb'lar hub'lara değil `/araclar/#pdf` çapasına gidiyor; hub'lar neredeyse yetim. Derleme atlanırsa hub'lar boş kalıyor. |
| Türkçe editör | 8/10 | Metin kısa ve doğal. "0 dosya yükleme" ifadesi ile kategori adları (Görsel/Resim, Eğlence & karar / Eğlence ve karar) tutarsız. |

**Bölüm puanı: 7/10** (breadcrumb'lar hub'a bağlanıp hub içeriği derinleşince 8'e çıkar)

## Düzeltmeler (etki sırasıyla)

1. **MUST (süreç): Hub listeleri derlemeye bağlı** → Bölüm ajanları kendi araçlarını derleyip hub'ları derlemediğinde, hub'lar "1 araç" gösteriyor (inceleme sırasında böyle gördüm, 01:43 derlemesiyle düzeldi). → Deploy'dan hemen önce **argümansız tam derleme** yap. build.mjs'e bir kontrol ekle: hub'ta `.tool-card` sayısı 3'ten azsa uyarı versin.
2. **MUST: Tüm araç sayfaları, `ol.breadcrumb li:nth-child(2) a` + JSON-LD `BreadcrumbList`** → 48 araç sayfasında 2. kırıntı `/araclar/#pdf`, `#gorsel`, `#finans` gibi çapalara gidiyor. JSON-LD'de kategori adımı hiç yok (Araçlar → Araç). Böylece hub sayfaları iç link alamıyor. → Kırıntıyı `Araçlar › PDF araçları › JPG to PDF` yap, linkler `/pdf-araclari/`, `/resim-araclari/`, `/hesaplama-araclari/` (finans dahil), `/metin-araclari/`, `/zaman-araclari/`, `/eglence-araclari/` olsun. JSON-LD'ye 3 öğeli liste yaz. İki üretici (`_review/tools-hesap/src/gen.mjs`, `_review/tools-metin-zaman/gen.mjs`) ve PDF/görsel şablonu tek yerden düzeltilmeli.
3. **MUST: Kategori adlarını birleştir.** build.mjs `CATS` "Görsel araçları", hub H1'i "Resim araçları", breadcrumb "Görsel", URL `/resim-araclari/`. Eğlence için breadcrumb "Eğlence & karar", H1 "Eğlence ve karar araçları". → Her yerde **"Resim araçları"** (aranan kelime "resim küçültme", "resim boyutlandırma") ve **"Eğlence araçları"** kullan. CATS: `gorsel: "Resim araçları"`. Breadcrumb metni de "Resim".
4. **SHOULD: /araclar/ `h1`** → "İşini gör, sekmeyi kapat." Slogan olarak güzel ama Google için boş. → `<h1>Ücretsiz online araçlar <span>İşini gör, sekmeyi kapat.</span></h1>` gibi bir yapı kur ya da sloganı `.eyebrow`'a taşıyıp H1'i "Ücretsiz online araçlar: PDF, resim, hesaplama" yap.
5. **SHOULD: Hub'larda içerik derinliği (`.prose`)** → 80-150 kelime, 3 SSS. hesaplama.net ve ilovepdf kategori sayfalarında araç başına 1-2 cümlelik açıklama tablosu var. → Her hub'a 300-400 kelime ekle. İçinde "Hangi aracı ne zaman kullanırım?" tablosu olsun (Araç | Ne işe yarar | Örnek durum), 5-6 SSS de yaz. Örnek satır: "PDF sıkıştırma | e-Devlet'in 5 MB sınırına takılan taramayı küçültür | 12 MB'lık tapu taraması → 1,8 MB".
6. **SHOULD: /araclar/ mobil kart listesi (`.tool-grid` @390px)** → 45 kart tek sütunda, her biri ~88 px. Sayfa 7.361 px uzunluğunda (`rebuilt-araclar-390-full.png`). → 390 px'te `.tool-card` açıklamasını gizleyip 2 sütunlu kompakt ızgaraya geç (ikon + ad, 64 px yükseklik). Kategori çipleri (`PDF`, `Görsel`...) tıklanınca o bölüme kaydırsın ve sticky dursun.
7. **SHOULD: /araclar/ arama, eşanlamlılar** → "hamile" 0 sonuç, "zam" ise Geri sayım'ı getiriyor ("zamanlayıcı" eşleşmesi), "word" 0 sonuç. → tools*.json kayıtlarına `keys` alanı ekle: gebelik: "hamile hamilelik doğum tarihi kaç haftalık"; vki: "bmi kilo boy"; kira: "zam kira zammı tüfe"; brüt-net: "maaş bordro asgari"; kıdem/ihbar: "tazminat işten çıkış"; kredi: "faiz taksit"; qr: "karekod"; png/jpg: "format dönüştür". Arama "zam" gibi kısa sorguda kelime başı eşleşmesi yapsın.
8. **SHOULD: /araclar/ hero (1440 px)** → Dev slogan, lead ve arama ilk ekranın ~700 px'ini alıyor. 1440×900'de araç kartlarından yalnız ilk satır görünüyor (`rebuilt-araclar-1440.png`). → Masaüstünde `.display` font boyutunu ~%35 küçült ve "Popüler: Brüt net maaş · KDV · JPG to PDF · PDF birleştirme · Kıdem tazminatı" satırını arama kutusunun altına koy. İlk ekranda en az 2 satır kart görünsün.
9. **SHOULD: /hesap-makinesi/ `.prose` + SSS** → 174 kelime, 3 SSS. "hesap makinesi" Türkiye'nin en rekabetçi araç kelimelerinden. → 400+ kelimeye çıkar: yüzde tuşu nasıl çalışır (200+10% = 220 örneği), bilimsel mod tuş tablosu, klavye kısayolları tablosu. "Telefonun hesap makinesinden farkı ne?" ve "Sonuç neden 'Hata' gösteriyor?" SSS'lerini ekle.
10. **SHOULD: /hesap-makinesi/ hata mesajı** → `1÷0` ve `2××` için ekranda yalnız "Hata" yazıyor. → "Sıfıra bölünemez" ve "Eksik işlem: iki işaret yan yana" yaz.
11. **COULD: /araclar/ istatistik satırı** → "0 dosya yükleme" ifadesi, "dosya yükleme özelliği yok" gibi okunuyor. → "**0** sunucuya yüklenen dosya" ya da "Dosyalar cihazından çıkmaz" yaz.
12. **COULD: Header (araç), `nav.nav`** → Masaüstü menüde Zaman ve Eğlence hub'ları yok, "Tüm araçlar" var. → Menüye "Diğer ▾" açılır listesi ekle, içinde Zaman araçları ve Eğlence araçları olsun. Hub'lara iç link verir.
13. **COULD: Başlık stili tutarlılığı** → Hub title'larında uzun tire (—), araç title'larında kısa tire (–) var. → Tek ayraç seç: `–` (kısa tire, boşluklu).
14. **COULD: /hesaplama-araclari/** → Finans araçları "Finans & maaş" grubunda, ama ayrı bir hub yok, breadcrumb da `#finans` çapasına gidiyor. → Ya `/maas-ve-tazminat-hesaplama/` adıyla hub aç (brüt-net, kıdem, ihbar, işsizlik, yıllık izin; "işten çıkış hesaplamaları" niyeti çok güçlü) ya da finansı hesaplama hub'ına bağla (2. maddedeki gibi).

## Cross-cutting (bu bölümde görülen, tüm sitede geçerli)
- Breadcrumb ve JSON-LD BreadcrumbList kategori hub'ını atlıyor (madde 2): 3 üretici ve 1 şablon etkileniyor.
- Hub listeleri build'e bağlı. tools*.json birleştirme işi build'de, ama hub'lar derlenmeden yayına çıkabiliyor.
- Web fontu her sayfada 218 KB (Inter 2 dosya, Space Grotesk 2, JetBrains Mono 2). Sayfanın kalanı (HTML+CSS+JS) 100-130 KB. Fontlar toplam yükün ~%60'ı. → JetBrains Mono'yu yalnız 500 ağırlığa indir (ya da `ui-monospace` yığınına geç), Space Grotesk'ten 500'ü çıkar, `latin-ext` alt kümesiyle self-host et, `<link rel="preload">` ile ver. Hedef: font < 110 KB.
