# DONE — tools-ofis (araçların 3. dalgası)

## Yeni sayfalar
| URL | Kategori | Ne yapar | Kütüphane (jsdelivr, tam sürüm) |
|---|---|---|---|
| /pdf-to-word/ | pdf | pdf.js ile metni okur, satırları y-aralığına göre paragraflara toplar, büyük puntoları Başlık 1/2 yapar, "Bold" fontları kalın bırakır → .docx | pdf.js 3.11.174 (filetools), docx@8.5.0 |
| /word-to-pdf/ | pdf | mammoth ile .docx → HTML, A4 önizleme; "PDF indir" (html2pdf, görüntü tabanlı) + "Yazdır / PDF kaydet" (ayrı print stylesheet, metin seçilebilir) | mammoth@1.8.0, html2pdf.js@0.10.2 |
| /excel-to-pdf/ | pdf | .xlsx/.xls/.ods/.csv (UTF-8 / Windows-1254, `;` ayraç algılama) → sayfa seçici (tek/tümü) → önizleme → jsPDF+autotable; sayfaya sığdır / taşabilir, otomatik/dikey/yatay, A4/A3/Letter, başlık her sayfada, sayfa no. Roboto TTF gömülü (Türkçe karakter) | xlsx@0.18.5, jspdf@2.5.2, jspdf-autotable@3.8.4, @expo-google-fonts/roboto@0.2.3 |
| /resim-kirpma/ | gorsel | Serbest, 1:1, 4:5, 9:16, 16:9, 4:3, Vesikalık 35×45 (413×531 px çıktı); döndür, yatay/dikey aynala, sıfırla; JPG/PNG/WebP + kalite; HEIC | cropperjs@1.6.2 |
| /fotograf-birlestirme/ | gorsel | 2-9 fotoğraf; yan yana / alt alta / ızgara (sütun, hücre oranı, doldur/sığdır); boşluk, kenarlık, köşe, arka plan rengi; 1080/2048/3000 px; JPG/PNG; sürükle-sırala | yalnız canvas (+ Sortable, filetools) |

- Ortak yükleyici: `/assets/js/ofis.js` (window.OF: tembel yükleme, boşta önyükleme, jsPDF'ye Roboto ekleme). Core dosyalara dokunulmadı.
- Kayıt: `assets/data/tools-ofis.json` (pdf-to-word ve word-to-pdf popular).
- Sayfa yapısı jpg-to-pdf ile aynı: meta/OG/JSON-LD (WebApplication + BreadcrumbList + FAQPage, 5 soru görünür metinle aynı), tool-hero + breadcrumb (/pdf-araclari/, /resim-araclari/), panel + aside, data-ad (pdf/gorsel), prose 450-490 kelime, related, header/footer işaretleri. `node _scripts/build.mjs <5 slug>` çalıştırıldı, uyarı yok.

## Test (playwright, 1440 ve 390, `_review/tools-ofis/`)
- pdf-to-word: Türkçe metinli 2 sayfalık PDF → docx zip'inde word/document.xml "Kira Sözleşmesi", "Ğ ş ı İ ö ç ü" içeriyor; 6 paragraf, 1 sayfa sonu, Heading1. Taranmış (yalnız resim) PDF → "Metin bulunamadı" uyarısı, buton kapalı.
- word-to-pdf: docx (başlık, kalın, 40 paragraf, tablo) → 2 sayfa A4 PDF; pdf.js ile render edilip görsel kontrol edildi (Türkçe, tablo doğru). Print modunda yalnız #wpPrint görünüyor.
- excel-to-pdf: 121 satır → 3 sayfa, tüm sayfalar → 4 sayfa, 22 sütun "taşabilir" → 2 sayfa; CSV (`;`, BOM) doğru; PDF metni pdf.js ile çıkarıldı: "Şehir, Muğla, Çağrı, Işık, Çorum" doğru.
- resim-kirpma: 1:1 → 1080×1080, vesikalık → 413×531, 9:16+döndür → 607×1080 (WebP/JPG).
- fotograf-birlestirme: yan yana 4 foto → 2048×426, ızgara → 2048×2048 (PNG/JPG), alt alta 6 foto → 2048×12341.
- Her sayfada konsol hatası 0, yatay taşma 0.

## Bilinen eksikler / notlar
- OG görselleri (`/assets/og/<slug>.png`) yok — ana ajan toplu üretecek.
- Hub sayfaları (/pdf-araclari/, /resim-araclari/, /araclar/) ve sitemap yalnız benim slug'larım için derlendi; yeni araçların hub kartlarında çıkması için hub'ları yeniden derle.
- pdf-to-word: tablolar/sütunlar düz metin, resimler aktarılmaz, OCR yok (sayfada açıkça yazıyor).
- word-to-pdf "PDF indir" görüntü tabanlı (metin seçilemez, ~380 KB/sayfa); metinli PDF için Yazdır yolu. Yazı tipi, renk, üst/alt bilgi sadeleşir. .doc desteklenmez.
- excel-to-pdf: hücre renkleri, birleştirilmiş hücreler, grafikler aktarılmaz; mobilde sayfa seçici katlanmış ayarların içinde.

## final2 geri bildirimi (03:29) uygulandı
- pdf-to-word: başarı mesajı düğmenin altında tam genişlik ("Word dosyası hazır, indirme başladı. İnmediyse buraya dokun." → yeniden indirir), mobil eylem çubuğundaki kesik mini metin temizlenir; ayarlar başlığı "Ayarlar", özet 520 px altında gizli.
- pdf-to-word: sağ kenara ulaşmayan kısa satırlar ("Depozito: 2 kira bedeli" / "Süre: 1 yıl") ayrı paragraf; •, -, 1. ile başlayan satırlar ayrı paragraf (• satırları Word madde listesi); büyük x-boşlukları sekme (w:tab) olur ve tablo satırları ayrı paragraf ("Ay⇥Tutar", "Eylül⇥18.500 ₺"). Test fixture: liste.pdf.
- Dokunmatik başlıklar: @media (hover:none) + filetools pointer:coarse → "PDF dosyanı seç", "Word dosyanı seç", "Excel dosyanı seç", "Resmini seç", "Resimlerini seç".
- <title> ayraçları "—".
