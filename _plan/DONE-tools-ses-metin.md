# DONE — tools-ses-metin (3. dalga araçlar)

Tarih: 2026-11-06 · Hepsi %100 tarayıcıda çalışır, dosya/metin sunucuya gitmez.

## URL'ler
| URL | Kategori | Ne yapar |
|---|---|---|
| /mp4-to-mp3/ | medya (popüler) | MP4/MOV/WebM/M4A/3GP'den sesi `decodeAudioData` ile çözer (44,1 kHz), MP3 (lamejs 1.2.1, 96–320 kbps) ya da WAV; stereo/mono; başlangıç/bitiş kırpma; ilerleme çubuğu; boyut uyarısı (masaüstü >800 MB, mobil >300 MB, >1,5 GB güçlü uyarı); çözülemeyen kodek için dürüst açıklama + tarayıcı önerisi (AC-3/DTS/ses yok) |
| /ses-kesme/ | medya | MP3/WAV/M4A/OGG/AAC (+MP4) aç, dalga formu canvas, sürüklenebilir başlangıç/bitiş tutamaçları (pointer + klavye ←/→, Shift=1 sn, role=slider), dalgaya tıklayınca en yakın tutamaç gelir, seçimi dinle (fade önizlemeli, oynatma çizgisi), fade in/out, MP3/WAV; hazır ayarlar: Zil sesi 30 sn (0,5 sn giriş + 2 sn çıkış), Bildirim 5 sn, Tümü |
| /instagram-yazi-tipi/ | metin (popüler) | 38 Unicode stil (kalın, italik, el yazısı, gotik, çift çizgili, sans ×4, mono, baloncuk, dolu baloncuk, kare, dolu kare, parantezli, tam genişlik, küçük büyük harf, üst simge, 8 birleşik işaret stili, baş aşağı, ayna, aralıklı/kalpli/yıldızlı, 4 çerçeve), karta dokun = kopyala, grup filtresi, Türkçe uyarısı + "işaretli / sade" modu, "TR tam" rozeti, 12 bio/nick şablonu |
| /ters-yazi/ | metin | Tersten, baş aşağı, ayna, kelime sırası ters, her kelime ters, ters harfler (sıra aynı) ve çok satırda satır sırası ters; her kart ayrı kopyala |
| /gif-olusturucu/ | gorsel | Çoklu resim → sırala (‹ › sil), canlı önizleme, kare süresi, genişlik 240–800, oran (ilk resim/1:1/4:5/16:9/9:16), sığdır/kırp, arka plan rengi, döngü, kalite; gif.js 0.2.0 (jsdelivr; worker fetch → blob URL) |

Kayıt: `assets/data/tools-ses-metin.json` (5 araç; mp4-to-mp3 ve instagram-yazi-tipi popular).

## Yeni ortak dosyalar
- `assets/js/fancy-text.js` — UMD saf fonksiyonlar (window.FancyText / Node). Türkçe: ç ş ğ ü ö İ NFD ile taban harf + birleşik işarete ayrılır, taban stillendirilir, işaret korunur (ç → 𝐜̧); ı yalnız italikte 𝚤, diğerlerinde sade kalır; `keepTr` modunda Türkçe harf olduğu gibi. Grafem bazlı (Intl.Segmenter) — emoji / ten rengi bölünmez.
- `assets/js/audio-tools.js` — window.AT: decode (OfflineAudioContext 44,1 kHz), slice, fade (eşit güç), wav, mp3 (lamejs, parça parça + ilerleme), peaks, parseTime/fmtTime, decodeError metni.
- core.css / core.js / diğer tools*.json / diğer sayfalar değiştirilmedi.

## Testler
- Birim: `node _scripts/tests/fancy-text.test.cjs` → 1869/1869. Her stil × (işaretli/sade) × 6 örnek: grafem sayısı korunur (çerçeve/aralıklı stillerde ≥), Türkçe işaret sayısı (U+0306/0307/0308/0327) düşmez, satır sonları korunur, U+FFFD yok; ters/ayna/baş aşağı tablo hizası, emoji, birleşik işaret testleri.
- E2E (playwright-core + Chrome, scratchpad `tools/sesmetin-e2e.cjs`, `tools/gif-e2e.cjs`; ffmpeg fixture'ları):
  - mp4-to-mp3: 5 sn AAC MP4 → MP3 128 kbps: geçerli MPEG-1 Layer III çerçeve başlığı, 44,1 kHz, 193 çerçeve = 5,04 sn. 1–3,5 sn kırpma mono WAV = 2,500 sn, 1 kanal. 320 kbps kırpma = 2,53 sn. AC-3 sesli MP4 ve sessiz MP4 → "Ses çözülemedi" açıklaması.
  - ses-kesme: 60 sn MP3, 10–22,5 sn seçim → WAV 12,500 sn stereo; fade-in 1 sn ile ilk örnek 0; tutamaç sürükleme %25 → 0:15,00; dalgaya tık + Zil sesi → 30,0 sn seçim, fade-out 2, MP3 30,04 sn; dinle/oynatma çizgisi; klavye.
  - instagram: 38 stil, Türkçe uyarısı görünür/gizlenir, pano içeriği birebir (𝐂̧𝐚𝐠̆𝐫ı …), sade mod.
  - ters-yazi: 7 çıktı doğru, çok satırda satır kartı, pano.
  - gif: 3 PNG → GIF89a 320×320, 3 kare (GCE), 1440 ve 390'da.
  - Konsol hatası yok; 1440/390 yatay taşma yok.
- Ekran görüntüleri: `_review/tools-ses-metin/` (boş durum 1440/390, 390 tam sayfa, yüklenmiş/sonuç durumları).

## Bilinen eksikler
- iPhone zil sesi (M4R/AAC) üretilemiyor; sayfada GarageBand yolu anlatılıyor.
- Büyük videolarda ses komple belleğe açılıyor (≈21 MB RAM/dk stereo); akış (streaming) çözme yok. Telefonda ~300 MB üstü dosyalar sekmeyi düşürebilir (uyarı var).
- Çözme ilerlemesi gerçek değil (tahmini çubuk; decodeAudioData ilerleme vermiyor). MP3 kodlama ilerlemesi gerçek.
- MP3'e ID3/Xing başlığı yazılmıyor (bazı oynatıcılarda süre ilk anda tahmini görünebilir).
- Safari ve Firefox'ta elle test edilmedi (yalnız headless Chrome).
- OG görselleri (`/assets/og/<slug>.png`) ana ajan tarafından üretilecek.
- Anahtar kelime kontrolü kısa tutuldu (2 arama); başlıklar "mp4 to mp3", "ses kesme / zil sesi", "instagram yazı tipi / süslü yazı", "ters yazı", "gif oluşturucu" üzerine kuruldu.

## final2 geri bildirimi (araclar-wave3) uygulandı
- instagram-yazi-tipi: Türkçe uyarısı kısa tek blok ("Türkçe harfler işaretle yazılır (ç → 𝐜̧). Bozuk görünürse “Düz Türkçe”yi seç. ı ve İ çoğu stilde düz kalır."), Temizle textarea'nın sağ üstünde, filtre sekmeleri yatay kaydırmalı tek satır, düğmeler "Süslü Türkçe" / "Düz Türkçe". 390x844'te metin yazınca ilk kart 688–761 px (ekranda), ikinci kart da görünür.
- Dokunmatikte (hover:none) dropzone başlıkları: ses-kesme ve mp4-to-mp3 "Ses dosyanı seç", gif-olusturucu "Resimlerini seç".
- ses-kesme lead'ine "(Android'de hemen, iPhone'da GarageBand ile)" eklendi; mp4-to-mp3 kaynak mono ise kanal seçici gizlenip "Kaynak mono, çıktı da mono olur" notu çıkıyor.
- Kopyalama toast'u core.js'te (UI.copy) olduğu için değiştirilmedi.
