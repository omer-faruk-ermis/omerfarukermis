# DONE — Dijital davetiye, 2. dalga (6 yeni tema + müşteri geri bildirimi)

## Yeni sayfalar
| URL | Hedef sorgu | Sanat yönü |
|---|---|---|
| /davetiye/ornekler/soz-kiz-isteme/ | kız isteme davetiyesi, söz davetiyesi | Terakota + krem, Gloock + Spectral. Açılış: koyu kahve zemin, buharı tüten fincan, oya kenarlı iki yarım panel ayrılır. Üstten fincan (köpükte "A & T", kenarda dönen yazı), iki aile kartı, ikonlu akış, "damadın kahvesi tuzlu" kartı, fincan biçimli geri sayım. SVG: cezve, kahve tepsisi, kurdeleli söz yüzükleri. Müzik: `nihavent` (ud) |
| /davetiye/ornekler/baby-shower/ | baby shower davetiyesi, bebek partisi davetiyesi | Pastel, Fredoka + Mulish + Patrick Hand, kalın kontur "sticker" dili. Açılış: bulutlar iki yana aralanır, bebek dönencesi sallanır. Balonlu fil çizimi, uçan balonlar, **Sürpriz / Kız / Erkek renk seçici**, LCV'de tahmin oyunu (cinsiyet + doğum kilosu). SVG: zıbınlar, puset. Müzik: `ninni` |
| /davetiye/ornekler/mevlut/ | mevlüt davetiyesi, hayır yemeği davetiyesi | Zümrüt yeşil + altın, Marcellus + Crimson Pro + Amiri (Besmele). Açılış: kendini çizen sekiz kollu geometrik gül, kafes kapılar iki yana açılır. **Müzik varsayılan kapalı**, isteğe bağlı sakin ambiyans (`huzur`). Mihrap kemerli hero, resmî davet metni, sekizgen geri sayım, başörtüsü / hanımlar mahfili notları. SVG: kandil, gülabdan + şeker, geometrik desen |
| /davetiye/ornekler/mezuniyet/ | mezuniyet davetiyesi örnekleri, mezuniyet partisi davetiyesi | Elektrik mavisi + asit sarı + mercan, Anton + Archivo + Space Mono, afiş/brutalist. Açılış: "Kepi fırlat" → kep döne döne uçar + canvas kep/konfeti yağmuru (`dv:opening` olayı). Hero'da uçan kepler, kayan bant, "Bir kep daha at" düğmesi, tören + parti kartları, DJ'e şarkı isteği alanı. Müzik: `enerji` (davullu) |
| /davetiye/ornekler/kir-dugunu/ | kır düğünü davetiyesi, rustik davetiye | Kraft kâğıt dokusu (SVG noise + lif), Amatic SC + Lora + Courier Prime. Açılış: ipi çözülen kraft etiket, ampuller sırayla yanar (JS ile sarkan tel üzerinde ampuller, titreme). El çizimi (displacement filtreli) kır çiçeği buketi, ipte asılı hikâye etiketleri, ahşap yol tabelası program, bilet geri sayım, bantlı polaroid galeri, çadır konaklama seçeneği. Müzik: `gitar` |
| /davetiye/ornekler/sahil-dugunu/ | sahil düğünü davetiyesi, Ege düğünü | Ege mavisi + beyaz + gün batımı, Gilda Display + Josefin Sans + Allura. Açılış: mavi ahşap panjurlar 3B açılır, köşelerde begonvil. Hero'da batan güneş, üç katmanlı akan dalga, sallanan yelkenli. Ege çinisi karolar, dalgalı akış çizgisi, zeytin dalı çinisi, Cunda/Ayvalık konumu. Müzik: `ege` (dalga sesi + pluck) |

Hepsi: açılış animasyonu, müzik (mevlütte isteğe bağlı), geri sayım (+ bitince teşekkür), program, galeri + lightbox, anahtarsız Google Maps gömme + Google/Apple yol tarifi, LCV formu, .ics + Google Takvim, paylaş, "Bu bir örnek davetiyedir · Bu temayı istiyorum" şeridi (tema adıyla WA), `?ac=1` ve `?embed=1`. İsimler/mekânlar kurgusal, tarihler 2027 (gün adları kontrol edildi).
SEO: title 50–58 karakter, description 147–154, canonical, OG/Twitter (`/assets/og/davetiye-ornekler-<slug>.png` **üretildi**), tek h1, WebPage + BreadcrumbList JSON-LD, sayfa sonunda tema açıklaması + iç linkler + "… davetiyesi metni örnekleri" (3 hazır metin, `<details>`).
Fotoğraflar: 48 Unsplash URL'si curl ile 200; içerikleri temas sayfasında görsel olarak doğrulandı. Diğer görseller kendi SVG'lerimiz (`ornekler/<slug>/art/*.svg`, 15 dosya).

## Ortak motor (`/davetiye/assets/demo.js`, `demo.css`) — geriye uyumlu
- Yeni müzik ön ayarları: `nihavent`, `ninni`, `huzur`, `enerji` (kick/hat ritmi), `gitar` (yeni ses), `ege` (dalga gürültüsü katmanı). Eski 8 ön ayar değişmedi.
- Olaylar: `dv:opening` (açılış başlarken), `dv:open` (bitince). Müzik düğmesinde `data-label-on/off`.
- `#davet` yapılandırmasına yeni alanlar: `barTitle`, `barCta`, `barMsg`, `real`, `rsvpTo`.
- **LCV artık örneklerde Ömer'e mesaj attırmıyor:** "Gerçek davetiyede bu mesaj çifte/aileye/… gider:" başlıklı önizleme penceresi (WhatsApp balonu görünümünde mesaj, "Anladım" + "Bu sistemi istiyorum" → Ömer'e WA). Escape/arka plan ile kapanır, odak geri döner. `"real": true` olan davetiyede eski davranış (doğrudan WhatsApp).
- **Müzik düğmesi** açılıştan 3 sn sonra 46×46 yuvarlak ikona küçülür (etiket aria-label'da kalır) → içerikle çakışma bitti.
- `data-rsvp-count` artık birden çok öğeyi gizleyebiliyor.

## Entegrasyon
- **/davetiye/ornekler/**: 15 kart (6 yeni kapak/iç önizleme `assets/onizleme/*.webp`, aynı Playwright + sharp hattıyla), filtreler: Hepsi 15 · Düğün 6 · Nişan / söz 2 · Kına · Sünnet · Baby shower · Doğum günü · Mevlüt · Mezuniyet · Kurumsal (`#mevlut` gibi hash çalışıyor). Title/description/OG, "15 çalışan tema", ItemList JSON-LD 15 öğe, prose'a yeni temalara iç link.
- **/davetiye/** (satış sayfası): telefon önizlemesinde 8 sekme + "+6 tema" düğmesi (tıklanınca Sahil, Kır düğünü, Söz, Baby shower, Mevlüt, Mezuniyet sekmeleri açılır; QR ve "Tam ekran aç" güncellenir). Örnek kartlarının altında "+6 yeni tema" bağlantı şeridi, "Tüm 15 örnek" düğmesi. Rehberde yeni temalara iç linkler.
- Botanik ve Kına önizlemeleri yeniden üretildi (görselleri değişti).

## Müşteri geri bildirimi (FEEDBACK-davetiye.md) — uygulananlar
1. MUST — Gerçek Dilek & Ömer davetiyesinde şerit: "**Ömer'in kendi düğün davetiyesi** · Temmuz 2026'da kendi düğünümüzde kullandık · **Benzerini iste**" (WA: "kendi düğün davetiyenizin benzerini istiyorum"). "mühüre tıklayın" → "Davetiyeyi açmak için mühüre dokunun".
2. MUST — Paketler tutarlı: Temel'e "Temanın hazır müziği ve 5 fotoğraflık galeri" (dahil) + "Kendi şarkınız (Standart'ta)" (hariç); Standart "Kendi şarkınızla müzik (YouTube bağlantısı)"; "küçük düzeltmeler ücretsiz" Standart'tan çıktı, garanti kutusuna "her pakette ücretsiz; link değişmez" olarak taşındı; SSS (görünen + JSON-LD) "her pakette" ve müzik cevabı Temel/Standart ayrımıyla güncellendi; Offer açıklamaları güncellendi.
3. MUST — Yazılım vaka sayfası zaten düzeltilmişti (LCV "çifte WhatsApp mesajı olarak gidiyor"); dokunulmadı.
4. SHOULD — Örnek LCV önizleme penceresi (yukarıda), 14 örneğin hepsinde; ipucu metinleri "mesaj gönderilmez, önizlemesi gösterilir" olarak güncellendi.
5. SHOULD — Botanik açılışında metne hale + z-index, mobilde dallar kenara/yarı saydam.
6. SHOULD — Müzik düğmesi kompakt ikon (tüm örnekler).
8. SHOULD — Özellik kartı: "Kendi şarkınız, YouTube üzerinden…".
9. SHOULD — Fiyat çıpası: "Organizasyon firmaları için: 5 davetiyeden itibaren hazır temalarla davetiye başı **790 ₺**, 10 ve üzerinde **690 ₺**; beyaz etiket mümkün" + JSON-LD Offer.
10. Kına: büyük satır "Merve'nin", alt satır "Kına Gecesi" (390'da taşma yok).
11. tıklayın → dokunun (Dilek & Ömer).
13. "Katılım bildirimi (LCV), WhatsApp ile" özellik kartı; paket satırı "WhatsApp ile katılım (LCV) formu".
14. Mobil hero eyebrow kısaltıldı: "Düğün · nişan · kına · sünnet".
16. Kurumsal kartı açıklaması: "Lansman, bayi toplantısı, gala…".

## QA
- Ekran görüntüleri: `_review/davetiye2/` — her yeni tema için 1440 ve 390, açılış ekranı (`-splash`) ve `?ac=1` tam sayfa (`-full`, parçaları `parts/`), 390'da açılış ortası/sonrası (`-opening`, `-opened`), LCV penceresi (`lcv-modal-390.png`), önizleme kapakları (`thumbs.png`), eski örneklerin 390 açılış/iç görüntüleri (`old/`), satış sayfası ve galeri (`land-*`, `galeri-*`).
- Playwright (`_review/davetiye2/test-results.jsonl`, betik scratchpad `tools/dv2test.cjs`): 14 örnek (6 yeni + 8 eski) için açılış kilidi → açık, müzik aç/kapa, 3 sn sonra kompakt düğme, şerit WA linki (tema adıyla), LCV → önizleme penceresi (mesaj metni, doğru alıcı, "Bu sistemi istiyorum" WA linki, **hiç popup açılmadı**), Escape ile kapanma, "Gelemiyorum" → kişi sayısı gizleniyor, .ics indirme (doğru DTSTART/SUMMARY), Google Takvim linki, lightbox, geri sayım, yatay taşma yok, konsol/sayfa hatası yok. Dilek & Ömer: yeni şerit metni + "dokunun" doğrulandı.
- `node _scripts/build.mjs davetiye`: 17 sayfa, eksik SEO / kırık iç link uyarısı yok.

## Bilinen eksikler / ana ajana notlar
- **sitemap.xml güncellenmedi** (argümansız build yasak). 6 yeni URL için ana ajan tam derlemeyi çalıştırmalı.
- Örnek müzikleri hâlâ tarayıcıda üretilen sentez (FEEDBACK madde 7). Gerçek telifsiz kayıt (YouTube Ses Kitaplığı vb.) lisansı ve ID'si doğrulanmadan eklenmedi.
- Madde 12 (davetiye adresinde nötr alt alan adı, örn. davet.omerfarukermis.com) altyapı kararı; yapılmadı.
- Organizasyon fiyatları (790 / 690 ₺) öneridir, Ömer onaylamalı.
- Galeri sayfasındaki tam sayfa ekran görüntülerinde Google Maps iframe'i boş görünüyor (headless tam sayfa çekim sınırlaması); ayrı testte harita yükleniyor (`map-test.png`).
- Dilek & Ömer sayfasında şerit DOM'da ve doğru, ama kendi tam ekran kart düzeni yüzünden ilk ekranda görünmeyebilir (önceden de böyleydi).
