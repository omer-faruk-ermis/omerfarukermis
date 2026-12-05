# DONE: portfolyo tasarım örnekleri 09-15 + galeri

Tarih: 6 Kasım 2026. Hepsi `noindex, follow`, canonical `https://www.omerfarukermis.com/`, `lang="tr"`, favicon `/assets/img/favicon.svg`, JSON-LD `Person`, sağ/sol altta "Tasarım örneği NN/15 · Tümünü gör" çipi. Ortak header/footer partial'ı ve core.css KULLANILMADI; her örnek kendi kimliğiyle tek dosya (CSS/JS satır içi).

## URL'ler

| # | URL | Fontlar | İmza etkileşim |
|---|---|---|---|
| 09 | /portfolyo/ornekler/09-kinetik/ | Bricolage Grotesque (tek aile, wght/wdth/opsz) | İmlece yakın harflerin wght/wdth ekseni değişir; GSAP 3.13 ScrollTrigger ile pinlenen bölümde "YAZILIM" harfleri dağılıp CRM / YAPAY ZEKÂ / DAVETİYE / EĞİTİM olarak yeniden kurulur; scroll'a bağlı marquee; proje adları hover'da genişler, imleci izleyen önizleme kartı; "YAZ." WhatsApp'a gider |
| 10 | /portfolyo/ornekler/10-liste/ | Geist + Newsreader italik | Ctrl K / ⌘K komut menüsü (`<dialog>`, bulanık arama, ok tuşları); proje satırında imleci izleyen küçük çizim; View Transitions ile proje detayı (başlık yerinde kalır, Esc/Geri ile döner, hash ile derin link); açık/koyu tema |
| 11 | /portfolyo/ornekler/11-vaka-dosyasi/ | Literata + Familjen Grotesk | Pudding tarzı sticky SVG: 3 vaka, her adımda diyagram kendini çizer (stroke-dashoffset, offset-path ile akan veri noktaları), scroll-timeline ilerleme çubuğu, view() ile adım kartı opaklığı, 4 adımlı süreç |
| 12 | /portfolyo/ornekler/12-yayin/ | Anton + Onest | Stüdyo multiview: PGM monitöründe 4 sahnelik "reel" (prompt yazılıyor, bulanık kod, kurgu timeline'ı, karaoke altyazılı dikey video), alt bant; 1-6 tuşları/kumanda ile kanal değiştirme (canvas parazit + chroma yeşili OSD); REC timecode scroll'a bağlı; yayın akışında Ankara saatine göre "Şu an yayında" |
| 13 | /portfolyo/ornekler/13-seker/ | Bricolage Grotesque + Shantell Sans | Gözleri imleci izleyen çizim avatar (elinde çay bardağı); 4 şekilli sticker (dişli, bulut, zarf, bilet) `linear()` yay easing; polaroid projeler; matter-js 0.20 ile 15 bilyeli kavanoz ("her bilye bir yıl") + "Kavanozu salla"; konfeti yalnız WhatsApp tıklama ve e-posta kopyalamada |
| 14 | /portfolyo/ornekler/14-uzamsal/ | Instrument Sans + Instrument Serif | Ankara alacakaranlık silüeti (Atakule, cami kubbesi ve minareler, SVG) önünde cam pencereler; ornament bar'dan açılan pencere öne gelir, öncekiler z'de geri çekilir ve bulanıklaşır; pointer/jiroskop parallax; pencere üstünde "bakış" ışığı; projelerde 3D karusel; iletişim sistem bildirimi penceresi |
| 15 | /portfolyo/ornekler/15-kapak/ | Fraunces (opsz/SOFT/WONK) + Schibsted Grotesk | Dergi kapağı: "ERMİŞ" logosu figürün arkasından geçer, scroll() ile yükselir; İçindekiler'den View Transitions ile "sayfa çevirme"; kapak konusu denemesi (drop cap/initial-letter, WONK pull quote); sage zeminli hizmet rehberi; 6 portfolyo spread'i; rakamlar; WhatsApp numarasından çizilen barkodlu arka kapak |
| — | /portfolyo/ornekler/ | Geist | Galeri: 15 örnek, masaüstü + mobil ekran görüntüsü (webp), ad, tek cümle konsept, "Tam ekran aç". Statik HTML (JS'siz çalışır) |

Önizlemeler: `portfolyo/ornekler/_thumbs/<slug>.webp` (720x450) ve `<slug>-m.webp` (234x506). Yeniden üretmek için:
`node C:/Users/user/AppData/Local/Temp/claude/ec29f026d20d029c/0e3c3f4c-9fd4-4fe3-83be-28598e09a647/scratchpad/tools/p915/thumbs.cjs [slug ...]` (sunucu 4610 açıkken; argümansız hepsini çeker). 01-08'in görüntüleri 6 Kasım 01:26'da alındı; diğer ajan sonradan değiştirdiyse yeniden çekilmeli.

## QA

- Her örnek 1440x900 ve 390x844'te çekildi, okundu, düzeltildi, yeniden çekildi (`_review/portfolyo/`). Son tur: 7 örnekte de konsol hatası yok, 390'da yatay taşma yok (`final-*.png`).
- JS kapalı test: hepsinde içerik görünür (`nojs-*.png`). 09'da kinetik bölüm statik listeye, 11'de diyagramlar son hallerine, 14'te pencereler alt alta akışa döner.
- `prefers-reduced-motion` test edildi (`rm-*.png`): kinetik/pin, reel döngüsü, parazit, fizik, konfeti, parallax, view transition kapanır.
- Türkçe glifler (ğ ş ı İ ö ç â) tüm fontlarda ekranda kontrol edildi; büyük harfe çevirmede `toLocaleUpperCase('tr')` kullanıldı (YAZILIMCIYIM, EĞİTİM, DAVETİYE doğru).
- CDN: gsap 3.13.0 (gsap + ScrollTrigger), matter-js 0.20.0, canvas-confetti 1.9.3 HTTP 200 doğrulandı; Google Fonts'ta tüm aileler latin-ext ile geliyor.
- Proje metinleri ana ajanın düzeltmesine ve `/yazilim/projeler/<slug>/` vaka sayfalarına göre güncellendi: CRM = Laravel + Filament + MySQL, B2B saha şirketi (teklif, sözleşme, onay, proje, personel), yapay zekâ servisi ayrı ve aşamalı (rapor analizi, ilan tarama; mesaj sınıflama YOK); SMS API = Java 21 + Spring Boot + JPA + MySQL referans mimari, sağlayıcı mock; video hattı = senaryodan dikey videoya (LLM/TTS, Remotion, FFmpeg); davetiye = müzik, geri sayım, harita, galeri, GitHub Pages, LCV formu YOK (dönüşler WhatsApp'tan); araçlar = PDF birleştirme, görsel küçültme, KDV/maaş vb.

## Dürüst sıralama (09-15)

1. **11 Vaka Dosyası**: En güçlüsü. Hizmeti satmak yerine nasıl çalıştığını gösteriyor; üç diyagram birbirinden farklı ve gerçek mimariye sadık. Kurumsal müşteriye en çok güven veren örnek.
2. **09 Kinetik**: En cesur ve en "unutulmaz" ilk ekran. Harflerin sökülüp hizmet adına dönüşmesi gerçekten tek orkestre an gibi çalışıyor. Zayıf yanı: içerik okumak için çok scroll gerekiyor.
3. **14 Uzamsal**: Atmosferi en güzel olan; cam bu kez gerçekten derinlik anlatıyor, Ankara silüeti kişisel. Uygulama gibi davrandığı için tarama/SEO açısından en zayıf; mobilde pencere içi kaydırma gerekiyor.
4. **12 Yayın**: İçerik üreticisi kimliğini en iyi taşıyan. Reel şu an sentetik (DOM ile kurulan sahneler); gerçek 8-10 sn video ile ciddi şekilde yükselir.
5. **10 Liste**: Teknik olarak en temiz, en erişilebilir, en hızlı. Ama bilerek sessiz; "wow" yok. Kurumsal/sade bir ana sayfa istenirse güvenli seçim.
6. **13 Şeker**: Sıcak ve davetiye müşterisine uygun; sticker'lar ve kavanoz keyifli. Avatar Ömer'e benzemeyen genel bir çizim; B2B yazılım müşterisi için fazla oyuncak kalabilir.
7. **15 Kapak**: Tipografi ve iç sayfalar (deneme, rehber, spread'ler) dergi kalitesinde, ama kapağın tamamı gerçek bir portreye dayanıyor. Şu anki arkadan silüet yer tutucu ve kapağın en zayıf halkası; gerçek dekupe portre gelince sıralamada 3. sıraya çıkar.

## Bilinen eksikler / Ömer'den gerekenler

- **Gerçek fotoğraf yok**: 15'te portre (dekupe PNG, logonun önünde duracak), 13'te avatar için referans, 14'te isteğe bağlı gerçek Ankara silüeti fotoğrafı.
- **Gerçek video yok**: 12'deki reel yer tutucu; YouTube video ID'si olmadığı için hiçbir örnekte "son videolar" embed'i yok, onun yerine kanal linkleri var.
- **Takipçi/izlenme sayısı yok** (bilinçli). Kullanılan rakamlar: 15 yıl, 4 platform, 6 iş, 1 kişi.
- 11'deki Vaka 1 "önceki durum" anlatımı (e-posta / Excel / telefon, "durum için bakılan yer 3 → 1") vaka sayfasıyla uyumlu ama müşteri onaylı ölçüm değil, hikâye anlatımı; yayından önce Ömer'e teyit ettirilmeli.
- "Operatör yazılımcı" ifadesi görev tanımı gereği her örnekte var; BRIEF.md'nin 8. satırında bu cümle sonradan kaldırılmış görünüyor. Kelime tercihi istenmiyorsa her örnekte tek bölümde geçtiği için kolayca değiştirilir.
- OG görselleri üretilmedi (noindex örnekler); meta etiketleri var.
- 12'deki "yayın akışı" saatleri metafor (sayfada "Saatler şaka, hizmetler gerçek" yazıyor).
- 14'te Playwright testinde karusel "sonraki" düğmesine pencere açılır açılmaz yapılan ilk tıklama parallax hareketi yüzünden kaçabiliyor; gerçek kullanımda sorun gözlenmedi.
