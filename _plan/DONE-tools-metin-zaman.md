# DONE — Metin, zaman ve eğlence araçları

Tarih: 6 Kasım 2026. Hepsi statik, istemci tarafı, bağımlılıksız (CDN kütüphanesi yok; canvas, CSS 3D, WebAudio, Web Animations).
Kayıt: `assets/data/tools-metin-zaman.json` (11 araç). Reklam bağlamları: metin → `metin`, zaman → `zaman`, eğlence → `genel`.

## URL'ler
| URL | Kategori | Öne çıkanlar |
|---|---|---|
| /kelime-sayaci/ | metin | Türkçe kelime sayımı (kesme işareti, tire, 1.250,50 tek kelime), cümle (Dr./Prof. kısaltmaları bölmez), paragraf, hece, okuma/konuşma süresi (hız seçilir), anahtar kelime yoğunluğu (bağlaç filtresi), hedef kelime çubuğu, .txt/.srt açma, taslak yerelde saklanır |
| /karakter-sayaci/ | metin | Boşluklu/boşluksuz (grapheme, emoji = 1), 9 platform kartı (X ağırlıklı sayım: link 23, emoji 2; Threads, IG bio/açıklama, YouTube başlık/açıklama, meta title/description, kendi sınırın), SMS GSM-7/UCS-2 hesabı (160/153, 70/67), Unicode'a düşüren harfleri listeler, "Türkçe harfleri sadeleştir" |
| /buyuk-kucuk-harf-cevirme/ | metin | tr-TR: BÜYÜK, küçük, Başlık Düzeni (bağlaçlar küçük), Her Kelime Büyük, Cümle düzeni, tERS, aLtErNe, url-slug; kesme işaretinden sonrası küçük; İngilizce kural düğmesi; ?mod= parametresi |
| /sayiyi-yaziya-cevirme/ | metin | BigInt, 999 katrilyona kadar; ayrı yazım (TDK), çek/senet bitişik + "Yalnız", fatura büyük harf; lira/Türk lirası/TL/dolar/avro/sterlin; kuruş yuvarlama; düz sayı modu ("üç virgül on dört"); TR/EN sayı biçimi algılama; ?n= paylaşımı |
| /sifre-olusturucu/ | metin | crypto + reddetme örneklemesi, her seçili türden en az 1 karakter, benzer karakter/özel hariç tutma, güç ölçer + entropi + kırılma süresi, ~390 kelimelik Türkçe parola cümlesi (ASCII seçeneği), 8'li toplu üretim, "şifreni test et" |
| /kronometre/ | zaman | Salise, turlar (tur + ara süre, en hızlı/yavaş), istatistik, Space/L/R/F, tam ekran, CSV/kopyala, 60 çizgilik saniye şeridi, durum localStorage'da (yenilemede sürer), sekme başlığı |
| /geri-sayim/ | zaman | Zamanlayıcı (hazır süreler, +1 dk, duraklat) + tarihe geri sayım (Yılbaşı, 23 Nisan, 19 Mayıs, 30 Ağustos, 29 Ekim, 14 Şubat), halka ilerleme, WebAudio alarm (3 ses, seviye), başlık yanıp söner, titreşim, tam ekran, paylaşılabilir link `?t=300&b=Ad&auto=1` / `?to=2027-01-01T00:00&b=Ad` |
| /cark-cevir/ | eğlence | Canvas çark (DPR, offscreen önbellek), ağırlık + renk + 4 tema, toplu düzenleme, hazır listeler, kazanan önce crypto ile seçilir, easeOutQuart dönüş, çivi tıklaması + ok sekmesi, fanfar, konfeti (kendi yazımı), kazanan penceresi (çıkar / tekrar), otomatik çıkarma, sonuç geçmişi, `?c=` base64url paylaşım, tam ekran, Space/Enter |
| /kura-cekme/ | eğlence | Kazanan + yedek (tekrarsız), davul animasyonu + atla, takım oluşturma (takım sayısı / kişi sayısı, dengeli), Instagram yorum ayrıştırma (gürültü satırları, etiket sayısı, kelime şartı, hariç hesaplar, tek hak), çekiliş tutanağı, .txt |
| /rastgele-sayi-uretici/ | eğlence | Aralık, adet (10.000'e kadar), tekrarsız, sıralı, ondalık, negatif; Sayısal Loto 6/90, Süper Loto 6/60, Şans Topu 5/34+1/14, On Numara 10/80; zar modu (1-6 adet, d4–d20); geçmiş; `?min=&max=&adet=` |
| /yazi-tura/ | eğlence | CSS 3D para (kalınlık katmanları), Web Animations atış + gölge, 1-10 para, istatistik, şu anki/en uzun seri, son 60 atış, metalik ses, Space |

Paylaşılan saf modüller (tarayıcı + Node, UMD):
- `/kelime-sayaci/sayac.js` (kelime/karakter sayacı ikisi de kullanır)
- `/buyuk-kucuk-harf-cevirme/harf.js`, `/sayiyi-yaziya-cevirme/yazi.js`, `/sifre-olusturucu/sifre.js`, `/kura-cekme/kura.js`
- `/rastgele-sayi-uretici/rastgele.js` — crypto tabanlı tek RNG; çark, kura, yazı tura, şifre ve rastgele sayı bunu yükler.

Tüm sayfalar `prefers-reduced-motion`'a uyar (çark 1,1 sn tek tur + konfeti yok, para animasyonsuz, davul anında).

## Kaynak / üretim
- Sayfa HTML'i `_review/tools-metin-zaman/src/<slug>.mjs` → `node _review/tools-metin-zaman/gen.mjs [slug]` ile üretilir (head, JSON-LD, görünür SSS ve schema SSS aynı diziden). Sonra `node _scripts/build.mjs <slug...>`.
- Sayfa JS'i elle: `/<slug>/app.js`. **index.html'i elle düzenleyen olursa gen.mjs yeniden çalıştırılınca değişiklik ezilir** — kaynak dosyayı düzenleyin.

## Testler
- Birim: `node _review/tools-metin-zaman/unit.test.cjs` → **79/79 geçti** (sayıyı yazıya: 1.250.300,45 → "bir milyon iki yüz elli bin üç yüz lira kırk beş kuruş", bin/bir milyon, trilyon, kuruş yuvarlama, parse; Türkçe harf: İ/ı, başlık, cümle, ters, slug, İngilizce kural; sayım: kelime/cümle/paragraf/grapheme/okuma/yoğunluk/SMS; RNG: aralık, tekrarsız, χ², ağırlık; şifre; Instagram ayrıştırma, takım dengesi).
- Tarayıcı: `node _review/tools-metin-zaman/e2e.cjs [slug]` (playwright-core + Chrome, 1440 açık tema ve 390 koyu tema) → **196/196 geçti**. Her sayfada: schema türleri, görünür SSS = FAQPage, tek h1, title ≤ 60, description 140-155, canonical, related kartlar, header/footer, reklam yerleri, yatay taşma yok, konsol hatası yok + araca özel etkileşimler. Ekran görüntüleri: `_review/tools-metin-zaman/shots/`.
- `node _scripts/build.mjs <11 slug>`: eksik SEO alanı yok; kırık link yalnız henüz yapılmamış bölümlere (`/egitim/…`, `/davetiye/`, `/yazilim/`, header/footer partial'ından).

## Ana ajan için notlar
- **core.css önerisi:** `.tool-main` ve `.tool-aside` örtük `auto` sütunlu grid; içindeki uzun `nowrap` içerik (ör. aside'da uzun şifre) mobilde tüm `tool-shell`'i genişletip yatay taşma yapıyor. Sayfalarıma `.tool-main, .tool-aside { grid-template-columns: minmax(0, 1fr); min-width: 0; }` ekledim; core.css'e eklenirse diğer bölümler de korunur.
- Header menüsünde Zaman/Eğlence bağlantısı yok (yalnız PDF/Görsel/Hesaplama/Metin); breadcrumb `/araclar/#zaman` ve `/araclar/#eglence` kullanıyor (tools-grid bu id'leri üretiyor).
- OG görselleri (`/assets/og/<slug>.png`) henüz yok.

## Bilinen eksikler
- Geri sayımda telefon uyku moduna geçerse tarayıcı sayfayı dondurabilir; alarm ekran açılınca çalar (SSS'te belirtildi). Bildirim API'si kullanılmadı.
- Instagram ayrıştırma sezgisel: tek kelimelik ASCII yorum satırı ikinci satırdaysa yeni kullanıcı sanılabilir; takip şartı kontrol edilemez (sayfada yazıyor).
- X karakter sayımı twitter-text'in sadeleştirilmiş hali (link 23, emoji 2, CJK 2).
- Sayısal Loto/Süper Loto/Şans Topu/On Numara aralıkları Milli Piyango'nun bilinen kurallarına göre; kural değişirse `rastgele-sayi-uretici/app.js` PRE nesnesi güncellenmeli.
- Arama hacimleri ve başlıklar `tools-research.md`'den; Search Console ile doğrulanmalı.

## Geri bildirim turu (FEEDBACK-araclar-metin-zaman.md)
- Kelime/karakter sayacı: mobilde sticky sayaç rozeti (`.count-peek`, ≤760px) + `interactive-widget=resizes-content` viewport; karakter sayacında karta dokununca seçilen platform rozette ("111 / 280 · X", aşınca kırmızı), seçim hatırlanır.
- Sayıyı yazıya: lead/meta "999 katrilyon (18 basamak)"; yeni **Çek · tamamen bitişik, # ile** çıktısı (`#onikibinbeşyüztürklirası#`, `yazi.js` `full`/`hash` seçenekleri), Senet satırı ayrı; SSS ve aside güncellendi.
- Geri sayım: hazır süreler halkanın hemen altında (mobilde yatay kaydırmalı tek satır), mobil halka 220px.
- Hitap: tüm meta açıklamaları ve SSS cevapları "sen"; lead'lerdeki "kriptografik" jargonu sadeleştirildi (teknik açıklama SSS/prose'da).
- Prose: 11 sayfanın hepsi 449→453-487 kelime.
- Küçük işler: dokunmatikte `.btn--sm/.icon-btn/.chip` ≥44px (gen ortak stil), kronometre tam ekran düğmesi 44px; yazı tura title "(Yazı mı Tura mı?)"; şifre "Kırma süresi (saniyede 10 milyar deneme)"; kura Instagram sekmesine Millî Piyango izin notu; büyük-küçük harfte mod ipucu (Cümle düzeni özel isim uyarısı).
- Yapılmayan: breadcrumb href'leri (ana ajan merkezi düzeltiyor), çarkta sol yarı yazıların çevrilmesi (çark döndüğü için sabit çevirme işe yaramıyor).
- Testler: birim 81/81, tarayıcı 204/204.
