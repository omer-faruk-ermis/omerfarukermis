# DONE — Medya / cihaz testi araçları (2. dalga)

Kategori: `medya` · kayıt: `assets/data/tools-medya.json` (10 araç) · araştırma: `_plan/tools-medya-research.md`

## Oluşturulan URL'ler
| URL | Ne yapar | Reklam bağlamı |
|---|---|---|
| /ekran-kaydi/ | getDisplayMedia + isteğe bağlı mikrofon (WebAudio ile sistem sesiyle karıştırılır), geri sayım 0/3/5, 30/60 fps, duraklat, WebM/MP4 (destek varsa), önizleme + indirme. Mobilde dürüst "tarayıcı izin vermiyor" mesajı ve telefonun kendi kaydedicisi tarifi | video |
| /ses-kaydedici/ | Mikrofon seçimi, kayan dalga canvas + seviye ölçer, duraklat/devam, çoklu kayıt listesi, WebM/OGG/M4A + WAV (PCM) + MP3 (lamejs 1.2.1, cdnjs, tembel yükleme) indirme, Boşluk kısayolu | video |
| /mikrofon-testi/ | İzin akışı, cihaz seçici (canlı geçiş), dBFS seviye ölçer + tepe tutma, osiloskop, log spektrum, ortam gürültüsü (10. persentil), clipping/kısık/sessiz teşhisi, 5 sn kaydet-dinle | video |
| /kamera-testi/ | Cihaz seçici, çözünürlük denemesi (auto/4K/1080/720/480), gerçek fps (requestVideoFrameCallback), bildirilen fps, en-boy, MP, desteklenen en yüksek çözünürlük, ayna, üçler kuralı ızgarası, tam ekran, JPG fotoğraf çek/indir | video |
| /klavye-testi/ | Türkçe Q ekran klavyesi (Ğ Ü Ş İ Ö Ç, ISO Enter, `<`), Tam boy/TKL/Kompakt, basılı + test edilmiş vurgusu, sayaç, rollover (anlık/maks), çift basma (chatter <35 ms) uyarısı, key/code/keyCode tablosu, yazma alanı; numpad tuşuna basınca tam boy açılır | genel |
| /yaziyi-sese-cevirme/ | speechSynthesis, Türkçe sesler önce (tüm diller seçeneği), hız/ton/ses, cümle bazlı parçalama (Chrome kesilme hatası), kelime vurgusu (boundary) + cümle vurgusu yedeği, kelimeye tıklayıp oradan devam. "MP3 indirilemez" açıkça yazıyor; Türkçe ses yoksa OS'e göre kurulum tarifi | video |
| /sesi-yaziya-cevirme/ | (webkit)SpeechRecognition tr-TR + 8 dil, sürekli dinleme + otomatik yeniden başlatma, ara sonuç, sesli noktalama komutları (virgül, nokta, soru işareti, yeni satır…), Türkçe büyük harf (i→İ), kopyala, TXT (BOM'lu) indir, taslak localStorage. Firefox/desteksiz/Brave mesajları. Gizlilik notu dürüst: Chrome/Edge sesi Google/Microsoft'a iletir | video |
| /olu-piksel-testi/ | 11 desen tam ekran (siyah, beyaz, RGB, CMY, gri, gri/renk geçişi), ←/→/Boşluk/H/1-9/Esc, dokunma (sol 1/3 geri, sağ ileri), otomatik geçiş, iPhone notu, epilepsi uyarılı sürüklenebilir piksel düzeltici | genel |
| /ip-adresim/ | ipify (v4) + api64.ipify (v6), ipwho.is (ülke, şehir, ISP, ASN, TZ) → hata/429'da geojs.io yedeği; tarayıcı/OS (UA-CH ile Win10/11), ekran, DPR, dil, TZ, bağlantı, CPU, bellek, dokunmatik, DNT, UA; tümünü kopyala. Servis engellenirse Türkçe uyarı | genel |
| /internet-hiz-testi/ | Cloudflare açık uç noktaları (`speed.cloudflare.com/__down`, `__up`, `/cdn-cgi/trace`; hepsi CORS *, curl ile doğrulandı). Ping/jitter (Resource Timing − Server-Timing), 4 paralel akışla 8 sn indirme, 3 paralel XHR ile 8 sn yükleme, 1,5 sn ısınma hariç; SVG log gösterge, canlı grafik, yorum, son 6 test (localStorage), sunucu şehri, harcanan veri | genel |

## Ortak dosyalar (yeni)
- `assets/js/media-tools.js` (window.MT): destek tespiti, Türkçe izin/hata kartları (NotAllowed, sistem izni, NotFound, NotReadable/meşgul, Overconstrained, güvensiz bağlam, desteksiz tarayıcı), cihaz listesi, MediaRecorder mime seçimi, analyser (RMS/peak dBFS), osiloskop/spektrum/kayan dalga çizimi (DPR uyumlu, tema rengi), WAV kodlayıcı, tam ekran yardımcıları.
- `assets/css/media-tools.css`: sahne, rozet, geri sayım, segmentli seviye ölçer, durum kartları, kv tablosu, kayıt listesi.
- Sayfalar `filetools.css`'ten yalnız `.ft-pills/.ft-steps/.ft-facts/.ft-warn/.ft-result` kullanır (filetools.js yüklenmez).
- core.css'e dokunulmadı. Diğer tools*.json ve başka sayfalara dokunulmadı.

## Test sonuçları (playwright-core + Chrome, fake media cihazları, localhost:4610) — 10/10 geçti
- ekran-kaydi: kayıt + duraklat/devam + durdur → 533 KB WebM indirildi, "Sistem + mikrofon" karışımı, 1280×900.
- ses-kaydedici: ölçer hareket etti (maks 0,47), 3 sn kayıt; WebM 50 KB, WAV (RIFF) 345 KB, MP3 (FFFB başlık) 58 KB indirildi; 3 mikrofon listelendi.
- mikrofon-testi: ölçer 0,77, spektrum çizildi, cihaz değişimi çalıştı, 5 sn kayıt çaldı; izin reddi → "Mikrofon izni verilmedi", meşgul cihaz → "Mikrofon açılamadı".
- kamera-testi: 1920×1080 / 20 fps ölçüldü, 4K üst sınır okundu, 720p geçişi, JPG (FFD8) indirildi.
- klavye-testi: 10 tuş sayıldı, 4 tuş aynı anda (rollover 4), numpad → tam boy, log, sıfırla.
- yaziyi-sese-cevirme (speechSynthesis taklidi): Türkçe sesler önce, hız 1,5 uygulandı, kelime vurgusu, duraklat, 4 cümle parçası; Türkçe ses yok uyarısı.
- sesi-yaziya-cevirme (SpeechRecognition taklidi): "Merhaba ahmet, yarınki toplantı saat üçte.\nKatılabilecek misin? İstanbul çok güzel" — noktalama + büyük harf doğru; TXT indi; taslak yenilemede korundu; desteksiz tarayıcı mesajı. Gerçek headless Chrome "not-allowed" verdi → Türkçe izin mesajı gösterildi.
- olu-piksel-testi: renk döngüsü klavye + dokunma, Esc çıkış, düzeltici gürültü üretiyor ve kapanıyor.
- ip-adresim: IPv4 + IPv6, Türkiye/Ankara/Superonline/AS34984; servis engellenince uyarı; ipwho 429 → geojs yedeği çalıştı.
- internet-hiz-testi (gerçek ağ): ~256-370 Mbps indirme, ~35-51 Mbps yükleme, ping 55-59 ms (curl RTT 52 ms ile tutarlı), sunucu Amsterdam (AMS).
- Ekran görüntüleri: `_review/tools-medya/<slug>-1440.png`, `-390.png`, etkin durumlar `-active.png`. Konsol hatası yok, 390 px'te yatay taşma yok.
- `node _scripts/build.mjs <10 slug>`: eksik SEO alanı yok, kırık iç bağlantı yok. Prose 438-474 kelime (+ görünür SSS).

## Bilinen eksikler / riskler
- Gerçek SpeechRecognition ve speechSynthesis headless'ta test edilemez; mantık taklitlerle (mock) test edildi. Gerçek Chrome/Edge/Safari'de elle denenmeli.
- Ekran kaydı WebM dosyalarında süre meta verisi yok (MediaRecorder kısıtı); oynatıcıda düzeltme hilesi var, bazı programlar süreyi geç gösterebilir.
- ipwho.is ücretsiz kotası yoğun trafikte dolabilir (geojs yedeği var). Hız testi Cloudflare'in herkese açık ama resmî olarak "API" diye belgelenmemiş uç noktalarını kullanıyor (açık kaynak @cloudflare/speedtest ile aynı); değişirse test bozulur.
- Hızlı hatta hız testi 100-400 MB veri harcar (sayfada uyarılıyor).
- Klavye testi 390 px'te kompakt görünümde küçük; araç esasen masaüstü için.
- Headless sahte kamerada açılışta nadiren akış düşüyordu; tek seferlik sessiz yeniden bağlanma eklendi.
- OG görselleri (`/assets/og/<slug>.png`) ana ajan tarafından üretilecek.
- Sayfa kaynak üreticisi (gen.cjs + pages/*.cjs) scratchpad'de; canlı kaynak doğrudan `<slug>/index.html`.
