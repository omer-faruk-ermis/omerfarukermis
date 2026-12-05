# DONE — Dijital davetiye bölümü

## Oluşturulan / güncellenen URL'ler
| URL | Ne |
|---|---|
| /davetiye/ | Satış sayfası: canlı telefon önizlemesi (iframe, 8 tema sekmesi, masaüstünde gerçek QR kod), 4 adım, 10 özellik bento'su, 6 örnek kartı, hikâye (kendi düğünü), 3 paket + kurumsal not + ekstralar + "önce taslak sonra ödeme", basılı vs dijital tablo, ~700 kelime rehber, başvuru formu (WhatsApp + mailto, mesaj önizlemeli), 10 SSS, final CTA. JSON-LD: Service + 3 Offer + BreadcrumbList + FAQPage |
| /davetiye/ornekler/ | 9 temalık galeri, filtre (Hepsi/Düğün/Nişan/Kına/Sünnet/Doğum günü/Kurumsal, `#kina` gibi hash ile de), kartlarda kapak + üstüne gelince iç görünüm, "Tam ekran aç" + "Bu temayı istiyorum" (WA, tema adıyla). JSON-LD: CollectionPage + ItemList + BreadcrumbList |
| /davetiye/ornekler/minimal-modern/ | Siyah-beyaz editoryal düğün (Instrument Serif + Manrope), perde açılışı |
| /davetiye/ornekler/botanik/ | Adaçayı + suluboya SVG zeytin dalları (Cormorant + Jost), 3B zarf + mühür |
| /davetiye/ornekler/gece-mavisi/ | Lacivert + animasyonlu altın varak, yıldız gökyüzü, dönen yazılı halka (Playfair + Pinyon Script + Raleway), geri sayım halkaları |
| /davetiye/ornekler/nisan/ | Pudra pembe, yüzük kutusu açılışı, sohbet balonlu hikâye, polaroid galeri (Fraunces + Nunito + Caveat) |
| /davetiye/ornekler/kina-gecesi/ | Kırmızı-altın, duvak kaldırma açılışı, üretilen kına mandalası, SVG kına tepsisi/lale/buta çizimleri, kına+düğün LCV (Yeseva One + Alegreya) |
| /davetiye/ornekler/sunnet-dugunu/ | Lacivert-altın çini, saray kapısı açılışı, SVG şehzade çizimi, çocuk şenliği (Baloo 2 + Cinzel) |
| /davetiye/ornekler/dogum-gunu/ | Renkli parti, hediye kutusu + canvas konfeti, kayan bant, bento bilgi kartları (Bricolage Grotesque) |
| /davetiye/ornekler/kurumsal-lansman/ | Koyu teknoloji, terminal açılışı (Enter ile açılır), ajanda, konuşmacılar, kayıt formu (Unbounded + IBM Plex) |
| /davetiye/ornekler/dilek-omer/ | Orijinal: canonical, yeni title/description, OG, breadcrumb JSON-LD, örnek şeridi; geri sayım tarih geçince "Bu mutlu günü 21 Temmuz 2026'da kutladık" durumunu gösteriyor (script.js) |

## Ortak dosyalar
- `/davetiye/assets/demo.js` + `demo.css` — örneklerin ortak motoru: açılış, müzik, geri sayım, .ics + Google Takvim, paylaş, WhatsApp LCV, lightbox (klavye + kaydırma), reveal, kapatılabilir "Bu bir örnek davetiyedir · Bu temayı istiyorum · Paketler" şeridi, `?embed=1` vitrin modu (şerit/müzik gizli, kendiliğinden açılır ve yavaşça kayar; satış sayfasındaki telefon bunu kullanır), `?ac=1` (açılışı atla, ekran görüntüsü için).
- Müzik: telif riskini sıfırlamak için örneklerde YouTube yerine tarayıcıda WebAudio ile üretilen kutu müziği (temaya göre: piyano, müzik kutusu, vals, pizzicato, hicaz, bayram, parti, ambient). Otomatik başlamaz; açılıştaki "Müzikle aç" kutusu ya da düğmeyle çalar. Müşteri davetiyelerinde kendi şarkıları (YouTube iframe API, orijinaldeki gibi) kullanılacak.
- `/davetiye/assets/davetiye.css` — satış + galeri stilleri; core.css'e dokunulmadı, bölümde vurgu rengi şampanya altını (`.dv` kapsamında).
- `/davetiye/assets/onizleme/*.webp` — 18 gerçek ekran görüntüsü önizleme (kapak + iç), Playwright ile üretildi.
- Kına ve sünnet SVG çizimleri: `ornekler/kina-gecesi/art/`, `ornekler/sunnet-dugunu/art/`.

## Fiyatlar (araştırma: `_plan/davetiye-research.md`)
Temel 990 ₺ · Standart 1.790 ₺ (Önerilen) · Premium 2.990 ₺ · Kurumsal teklif. Ekstralar: alan adı +690 ₺/yıl, ekspres +400 ₺, ek dil +350 ₺, ek revizyon +150 ₺, 6 ay uzatma +250 ₺.

## QA
- 1440 ve 390 ekran görüntüleri `_review/davetiye/` (açılış, açılış animasyonu, tam sayfa). Konsol hatası yok, yatay taşma yok.
- Playwright ile 8 örnekte işlev testi: açılış, müzik, LCV → wa.me mesajı, .ics indirme, şerit linki çalışıyor.
- `node _scripts/build.mjs davetiye`: 11 sayfa, eksik SEO alanı ve kırık iç link yok. Tüm title ≤ 60, description 148–154 karakter, tek h1, JSON-LD geçerli.

## Bilinen eksikler / ana ajan için notlar
- OG görselleri yok (`/assets/og/davetiye*.png` meta'da var, toplu üretimde eklenmeli: davetiye, davetiye-ornekler, davetiye-<slug>).
- Paket vaatleri sahibin teslim etmesini gerektiriyor: Premium'daki "LCV yanıtları Google E-Tablolar'da" (Apps Script ile kurulmalı), çoklu dil, alan adı. Fiyatlar ilk dönem önerisidir, Ömer onaylamalı.
- "En çok tercih edilen" rozeti yerine "Önerilen" kullanıldı (henüz müşteri verisi yok, BRIEF'teki uydurma sosyal kanıt kuralı).
- Orijinal Dilek & Ömer sayfasındaki `data-i18n` öznitelikleri için çeviri kodu zaten yoktu; dokunulmadı.
- Örnek sayfalar Unsplash fotoğrafları kullanıyor (tamamı doğrulandı, 200 dönüyor); harita gömmeleri anahtarsız `maps.google.com/maps?output=embed`.
- tools.json'a kayıt yapılmadı (araç değil).
