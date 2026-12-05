# DONE: Rehber (blog) bölümü (/rehber/)

Araştırma notları `_plan/rehber-research.md` dosyasında. Bütün rehberlerde güncelleme tarihi 6 Kasım 2026.

## URL'ler ve hedef kelimeler
| URL | Kategori | Ana kelime | Kelime | Yönlendirdiği yer |
|---|---|---|---|---|
| /rehber/ | Hub | rehber | – | Kategori süzgeci (#arac #maas #davetiye #ai #youtube), arama, 5 öne çıkan |
| /rehber/e-devlet-pdf-boyutu-kucultme/ | Araç | e-devlete yüklemek için pdf boyutu küçültme | 1077 | /pdf-sikistirma/, /resim-kucultme/, /jpg-to-pdf/ |
| /rehber/iphone-fotografi-jpg-yapma/ | Araç | iphone fotoğrafı jpg yapma | 979 | /heic-to-jpg/ |
| /rehber/birden-fazla-fotografi-tek-pdf-yapma/ | Araç | birden fazla fotoğrafı tek pdf yapma | 940 | /jpg-to-pdf/, /pdf-birlestirme/, /pdf-sikistirma/ |
| /rehber/instagram-cekilisi-nasil-yapilir/ | Araç | instagram çekilişi nasıl yapılır | 1038 | /kura-cekme/, /cark-cevir/, /geri-sayim/ |
| /rehber/asgari-ucret-2026-net-ne-kadar/ | Maaş & hak | 2026 asgari ücret net ne kadar | 1021 | /brut-net-maas-hesaplama/ |
| /rehber/brutten-nete-maas-hesaplama/ | Maaş & hak | brütten nete maaş hesaplama nasıl yapılır | 1021 | /brut-net-maas-hesaplama/ |
| /rehber/kidem-tazminati-nasil-hesaplanir/ | Maaş & hak | kıdem tazminatı nasıl hesaplanır 2026 | 1070 | /kidem-tazminati-hesaplama/, /ihbar-…/, /issizlik-…/, /yillik-izin-…/ |
| /rehber/kira-artis-orani-nasil-hesaplanir/ | Maaş & hak | kira artış oranı 2026 nasıl hesaplanır | 1023 | /kira-artis-hesaplama/ |
| /rehber/kdv-dahil-fiyat-nasil-hesaplanir/ | Maaş & hak | kdv dahil fiyat nasıl hesaplanır | 1019 | /kdv-hesaplama/, /yuzde-hesaplama/, /sayiyi-yaziya-cevirme/ |
| /rehber/dugun-davetiyesi-sozleri/ | Davetiye | düğün davetiyesi sözleri | 1852 (49 söz) | /davetiye/, /davetiye/ornekler/ |
| /rehber/kina-gecesi-davetiye-sozleri/ | Davetiye | kına gecesi davetiye sözleri | 1298 (32 söz) | /davetiye/, /davetiye/ornekler/kina-gecesi/ |
| /rehber/nisan-davetiyesi-sozleri/ | Davetiye | nişan davetiyesi sözleri | 1158 (32 söz) | /davetiye/, /davetiye/ornekler/nisan/ |
| /rehber/dijital-davetiye-nasil-hazirlanir/ | Davetiye | dijital davetiye nasıl hazırlanır | 1382 | /davetiye/, /qr-kod-olusturucu/ |
| /rehber/chatgpt-ile-excel-formulu-yazdirma/ | Yapay zekâ | chatgpt ile excel formülü yazdırma | 940 | /egitim/yapay-zeka-egitimi/ |
| /rehber/claude-code-nedir/ | Yapay zekâ | claude code nedir nasıl kullanılır | 1068 | /egitim/ai-ile-yazilim-gelistirme/, /yazilim/ |
| /rehber/youtube-kanali-acma/ | YouTube | youtube kanalı açma 2026 adım adım | 961 | /egitim/youtube-kanal-buyutme/ |
| /rehber/youtube-shorts-nasil-viral-olur/ | YouTube | youtube shorts nasıl viral olur | 1002 | /egitim/youtube-kanal-buyutme/, /egitim/ai-icerik-otomasyonu/ |

Her rehberde şunlar var: kısa cevap kutusu, içindekiler (masaüstünde yapışkan, mobilde açılır), numaralı adımlar, tablolar, araç ya da teklif CTA'sı (`.cta-band`, eğitim ve davetiye CTA'larında WhatsApp hazır mesajı), bağlama uygun ev reklamı (`data-ad-id`), yan sütunda araç kartı ve reklam kartı, SSS, yazar kutusu, ilgili rehberler. Davetiye söz sayfalarındaki her metnin yanında Kopyala düğmesi var.
JSON-LD: her rehberde Article (yazar Person `#person`, datePublished/dateModified 2026-11-06), BreadcrumbList ve FAQPage. 13 rehberde ayrıca HowTo var. Hub'da CollectionPage, ItemList ve BreadcrumbList var. SSS metinleri sayfada birebir görünüyor (betikle kontrol edildi).

## Dosyalar
- `_scripts/rehber-gen/lib.mjs`: şablon ve yardımcılar (cta, ad, note, steps, table, sozler)
- `_scripts/rehber-gen/articles/*.mjs`: her rehber için bir veri dosyası
- `_scripts/rehber-gen/build.mjs`: sayfaları üretir; title, description ve kelime sayısını denetler
- `rehber/rehber.css` ve `rehber/rehber.js`: bölüm stili; içindekiler vurgusu, hub süzgeci ve arama, kopyala geri bildirimi
- Düzenleme yolu: `articles/*.mjs` dosyasını değiştir → `node _scripts/rehber-gen/build.mjs` → **mutlaka** `node _scripts/build.mjs rehber`. Üreteç HTML'i sıfırdan yazar, HTML'de elle yapılan değişiklikler silinir.

## QA
- `node _scripts/build.mjs rehber`: eksik SEO alanı yok, tekrarlanan başlık yok, kırık iç link yok. Title'lar 44-58 karakter, description'lar 143-155 karakter, her sayfada tek h1.
- Ekran görüntüleri `_review/rehber/` klasöründe: hub, düğün sözleri, asgari ücret, Claude Code ve kira rehberleri 1440 ve 390 genişlikte; koyu tema; 17 rehberin hepsi 390'da (`tum/`). Konsol hatası ve yatay taşma yok.
- Playwright testi: kategori süzgeci ve hash ile açılış (#maas → 5), arama ("kıdem" → 1), boş sonuç mesajı, Kopyala düğmesi (panoya doğru metin gidiyor), aynı sayfada aynı reklamın iki kez çıkmaması.

## Ana ajan için: araç sayfası → rehber bağlantı önerileri (araç sayfalarına dokunmadım)
| Araç sayfası | Eklenecek rehber linki | Önerilen yer ve bağlantı metni |
|---|---|---|
| /pdf-sikistirma/ | /rehber/e-devlet-pdf-boyutu-kucultme/ | prose ya da SSS altı: "e-Devlet için PDF boyutu nasıl küçültülür?" |
| /resim-kucultme/ | /rehber/e-devlet-pdf-boyutu-kucultme/#vesikalik | "Vesikalık ve başvuru fotoğrafında KB sınırı" |
| /jpg-to-pdf/ | /rehber/birden-fazla-fotografi-tek-pdf-yapma/ | "Telefonda birden fazla fotoğrafı tek PDF yapma" |
| /pdf-birlestirme/ | /rehber/birden-fazla-fotografi-tek-pdf-yapma/#pdf-birlestir | "Fotoğraf ve PDF'leri tek dosyada toplamak" |
| /heic-to-jpg/ | /rehber/iphone-fotografi-jpg-yapma/ | "iPhone'u JPG çekecek şekilde ayarlama" |
| /kura-cekme/ (+ /cark-cevir/) | /rehber/instagram-cekilisi-nasil-yapilir/ | Instagram sekmesinin altına: "Instagram çekilişi nasıl yapılır? Kural metni örneği" |
| /brut-net-maas-hesaplama/ | /rehber/brutten-nete-maas-hesaplama/ ve /rehber/asgari-ucret-2026-net-ne-kadar/ | "Net maaş neden yıl içinde düşer?" ve "2026 asgari ücret tablosu" |
| /kidem-tazminati-hesaplama/ | /rehber/kidem-tazminati-nasil-hesaplanir/ | "Kıdem tazminatı şartları ve 3 örnek hesap" |
| /ihbar-tazminati-hesaplama/, /issizlik-maasi-hesaplama/, /yillik-izin-hesaplama/ | /rehber/kidem-tazminati-nasil-hesaplanir/ | "İşten ayrılırken alacakların" |
| /kira-artis-hesaplama/ | /rehber/kira-artis-orani-nasil-hesaplanir/ | "Hangi ayın oranı uygulanır? Kira artış rehberi" |
| /kdv-hesaplama/ (+ /yuzde-hesaplama/) | /rehber/kdv-dahil-fiyat-nasil-hesaplanir/ | "KDV dahil fiyattan KDV nasıl ayrılır?" |
| /qr-kod-olusturucu/ | /rehber/dijital-davetiye-nasil-hazirlanir/ | "Karekodlu davetiye kartı nasıl yapılır?" |
| /resim-boyutlandirma/ | /rehber/youtube-kanali-acma/#olculer | "YouTube banner ve kapak ölçüleri" |
| /davetiye/ (rehber bölümü) | 4 davetiye rehberi | "Davetiye sözleri: düğün · kına · nişan" ve "Dijital davetiye nasıl hazırlanır?" |
| /davetiye/ornekler/kina-gecesi/, /nisan/ | kına / nişan sözleri rehberi | "Davetiyene yazacak söz mü arıyorsun?" |
| /egitim/yapay-zeka-egitimi/ | /rehber/chatgpt-ile-excel-formulu-yazdirma/ | ücretsiz içerik şeridi |
| /egitim/ai-ile-yazilim-gelistirme/ | /rehber/claude-code-nedir/ | "Önce ücretsiz rehberle başla" |
| /egitim/youtube-kanal-buyutme/ | /rehber/youtube-kanali-acma/ ve /rehber/youtube-shorts-nasil-viral-olur/ | ücretsiz içerik şeridi |

## Ana ajanın yapması gerekenler
1. **Menü ve footer:** `_partials/header.html` ve `footer.html`'e "Rehber" (`/rehber/`) bağlantısı ekle. Şu an rehbere yalnızca bu sayfalardan gelinebiliyor. Ana sayfaya ve `/araclar/` sayfasına da bir "Rehber" şeridi iyi olur.
2. **OG görselleri:** `/assets/og/rehber.png` ve `/assets/og/rehber-<slug>.png` (17 adet) meta etiketlerde tanımlı ama dosyalar yok.
3. **Sitemap:** tüm site derlemesi (`node _scripts/build.mjs`, argümansız) 18 yeni URL'yi ekleyecek.
4. İstersen `core.js` ADS dizisine bir "rehber" reklamı eklenebilir (araç sayfalarından rehbere trafik için).

## Bilinen eksikler ve teyit gerekenler
- **Kira oranı:** Kasım 2026 için %31,23. Kaynak teklifimgelsin (3 Kasım TÜİK bülteni) ve sitedeki `tr-params-2026.js`. TÜİK'ten doğrudan teyit edilmedi; sayfada "TÜİK'ten teyit et" notu var. Her ayın 3'ünde tabloya yeni satır eklenmeli.
- **YouTube YPP şartları ve 1 Şubat 2027 değişikliği** (8.000 saat / 20 milyon Shorts), **Claude Code fiyatları** ve **Shorts 3 dakika sınırı** üçüncü taraf kaynaklardan alındı. Resmî sayfalardan teyit edilmeli.
- **e-Devlet dosya sınırı:** resmî tek bir sınır yok. Rehberde "formda yazar; sık görülenler 1/2/5 MB" diye anlatıldı.
- **Bilgiden yazılan hukuki maddeler** (kaynakla tek tek doğrulanmadı): kira rehberinde %25 sınırının 11.06.2022–01.07.2023 arası uygulanması, kira uyuşmazlıklarında zorunlu arabuluculuk, 10 yıllık uzama; kıdem rehberinde 1475 s. Kanun md. 14 şartları ve 5 yıllık zamanaşımı. Bir mali müşavir ya da hukukçuya hızlıca kontrol ettirilmeli.
- **Kişisel rakam temizliği** (ana ajanın düzeltmesi üzerine): "1 milyon izlenen video", "2012'den beri" ve "benim kanalımda en iyi tutan" gibi kaynaksız kişisel metrikler kaldırıldı. Yerlerine genel ifadeler ve "15 yıldır içerik üretiyorum" kondu. Tüm rehberler grep ile tarandı, başka kişisel izlenme, abone ya da yıl iddiası kalmadı.
- 2. tur için aday konular: "2027 asgari ücret" (Aralık 2026'da açıklanınca, Ocak trafik zirvesi), "yapay zekâ ile para kazanma: gerçekçi yollar", "sünnet davetiyesi sözleri", "doğum günü davetiye mesajları", "işten ayrılınca alacaklar".
- Hub araması aksan duyarsız ("kidem" yazınca "kıdem" de bulunuyor).


---

# Dalga 2 (6 Kasım 2026): 12 yeni rehber + "Teknik sorunlar" kategorisi

## Üreteç değişiklikleri
- `lib.mjs`: `CATS`'e `teknik` ("Teknik sorunlar") eklendi (hub süzgecinde Araç rehberlerinden sonra, `#teknik` hash'i çalışıyor). Hub title/description/lead/arama placeholder'ı ve alt CTA metni yeni konuları da kapsayacak şekilde güncellendi.
- `build.mjs`: yeni alan **`linkFrom: [slug]`**. Yeni rehber, eski rehberlerin "İlgili rehberler" bölümüne kendini ekliyor; eski `articles/*.mjs` dosyalarına dokunulmadı. Kullanılanlar: youtube-kanali-acma ← ekran kaydı; youtube-shorts ← AI video; claude-code ← para kazanma; chatgpt-excel ← CV; düğün sözleri ← sünnet; dijital davetiye ← sünnet + doğum günü; nişan sözleri ← kız isteme.
- Öne çıkanlara 3 kart eklendi (featured 6-8: mikrofon, sünnet sözleri, AI video). 3 sütunluk ızgarada artık tam bir 3. satır oluşuyor.

## Yeni URL'ler
| URL | Kategori | Ana kelime | Kelime | HowTo | Yönlendirdiği yer | Reklam (gövde / yan) |
|---|---|---|---|---|---|---|
| /rehber/bilgisayarda-ekran-kaydi-nasil-alinir/ | Teknik | bilgisayarda ekran kaydı nasıl alınır | 1277 | var | /ekran-kaydi/, /mikrofon-testi/, /mb-gb-cevirme/ | egitim-youtube / egitim-otomasyon |
| /rehber/mikrofon-calismiyor-ne-yapmali/ | Teknik | mikrofon çalışmıyor ne yapmalıyım | 1234 | var | /mikrofon-testi/, /ses-kaydedici/, /internet-hiz-testi/ | egitim-youtube / egitim-ai |
| /rehber/laptop-kamerasi-calismiyor/ | Teknik | laptop kamerası çalışmıyor | 1121 | var | /kamera-testi/, /mikrofon-testi/, /internet-hiz-testi/ | egitim-youtube / egitim-otomasyon |
| /rehber/internet-hizi-kac-olmali/ | Teknik | internet hızı kaç olmalı (+ nasıl ölçülür) | 1170 | var | /internet-hiz-testi/, /ip-adresim/, /mb-gb-cevirme/ | ctx genel / yazilim |
| /rehber/sesli-yazma-nasil-yapilir/ | Teknik | sesli yazma nasıl yapılır | 1065 | var | /sesi-yaziya-cevirme/, /yaziyi-sese-cevirme/, /ses-kaydedici/, /kelime-sayaci/, /egitim/yapay-zeka-egitimi/ | egitim-ai / egitim-ai |
| /rehber/yapay-zeka-ile-video-yapma/ | Yapay zekâ | yapay zeka ile video nasıl yapılır | 1215 | var | /egitim/ai-icerik-otomasyonu/ (CTA + WA), /ses-kaydedici/, /yaziyi-sese-cevirme/ | egitim-otomasyon / egitim-youtube |
| /rehber/yapay-zeka-ile-para-kazanma/ | Yapay zekâ | yapay zeka ile para kazanma | 1326 | – | /egitim/yapay-zeka-egitimi/ (CTA + WA), /yazilim/, /arka-plan-silme/ | egitim-ai / yazilim |
| /rehber/chatgpt-ile-cv-hazirlama/ | Yapay zekâ | chatgpt ile cv hazırlama | 1082 | var | /egitim/yapay-zeka-egitimi/, /pdf-sikistirma/, /jpg-to-pdf/, /kelime-sayaci/, /karakter-sayaci/, /sesi-yaziya-cevirme/ | egitim-ai / egitim-ai |
| /rehber/sunnet-davetiyesi-sozleri/ | Davetiye | sünnet davetiyesi sözleri | 1231 (31 söz) | – | /davetiye/, /davetiye/ornekler/sunnet-dugunu/, /resim-kucultme/ | davetiye / davetiye |
| /rehber/dogum-gunu-davetiye-sozleri/ | Davetiye | doğum günü davetiye sözleri | 1164 (30 söz) | – | /davetiye/, /davetiye/ornekler/dogum-gunu/, /geri-sayim/, /yas-hesaplama/ | davetiye / davetiye |
| /rehber/kiz-isteme-soz-davetiyesi-sozleri/ | Davetiye | kız isteme davetiye sözleri / söz davetiyesi sözleri | 1165 (30 söz) | – | /davetiye/, /davetiye/ornekler/soz-kiz-isteme/ | davetiye / davetiye |
| /rehber/mevlut-davetiyesi-sozleri/ | Davetiye | mevlüt davetiyesi sözleri | 1207 (28 söz) | – | /davetiye/, /davetiye/ornekler/mevlut/ | davetiye / davetiye |

Hepsinde: kısa cevap kutusu, tablo(lar), SSS (FAQPage, metin sayfada birebir), Article + BreadcrumbList (+ HowTo 7 rehberde), og:image `/assets/og/rehber-<slug>.png` (dosyalar henüz yok), yan araç kartı, gövde içi ev reklamı (`data-ad-id`). Söz sayfalarında her metinde Kopyala düğmesi var; davetiye ve eğitim CTA'ları WhatsApp hazır mesajlı. Title 52-60, description 141-155 karakter (üreteç uyarı vermiyor).

## QA
- `node _scripts/rehber-gen/build.mjs` uyarısız (29 rehber), `node _scripts/build.mjs rehber` eksik SEO ya da kırık link bildirmiyor. Betikle ek kontrol: tüm rehberlerde kırık iç link 0, JSON-LD parse ediliyor, her sayfada tek h1.
- Ekran görüntüleri `_review/rehber2/`: hub, mikrofon, sünnet, AI video, internet hızı 1440 ve 390 (c-*.png kırpımlar); 12 yeni rehberin hepsi 390'da `tum/`. Konsol hatası ve yatay taşma yok.
- Düzeltilenler: öne çıkanlarda tek başına kalan kart (3 karta tamamlandı); `rh-note` içinde `<strong>` blok olarak göründüğü için yarım kalan başlıklar ve kamera rehberinde küçük harfle devam eden adım başlıkları tam cümleye çevrildi; sünnet program tablosu gerçek örnekteki programla eşitlendi.

## Araç sayfası → rehber bağlantı önerileri (araç sayfalarına dokunmadım)
| Araç sayfası | Eklenecek rehber linki | Önerilen yer ve bağlantı metni |
|---|---|---|
| /ekran-kaydi/ | /rehber/bilgisayarda-ekran-kaydi-nasil-alinir/ | prose altı: "Windows 11, Windows 10 ve Mac'te programsız ekran kaydı" |
| /mikrofon-testi/ | /rehber/mikrofon-calismiyor-ne-yapmali/ | "Ses gelmiyor" sonucunun yanına: "Mikrofon çalışmıyorsa adım adım çözüm" |
| /kamera-testi/ | /rehber/laptop-kamerasi-calismiyor/ | Kamera açılamadı hatasının yanına: "Kamera çalışmıyor mu? 9 adımda çözüm" |
| /internet-hiz-testi/ | /rehber/internet-hizi-kac-olmali/ | sonuç kutusu altı: "Bu hız yeterli mi? Kişi sayısına göre tablo" |
| /ip-adresim/ | /rehber/internet-hizi-kac-olmali/#olcum | "VPN açıkken hız testi neden düşük çıkar?" |
| /sesi-yaziya-cevirme/ | /rehber/sesli-yazma-nasil-yapilir/ | "Telefonda ve Windows'ta sesle yazmayı açmak" |
| /yaziyi-sese-cevirme/, /ses-kaydedici/ | /rehber/yapay-zeka-ile-video-yapma/#is-akisi | "Seslendirmeyi videoya dönüştürmek" |
| /klavye-testi/, /olu-piksel-testi/ | /rehber/laptop-kamerasi-calismiyor/ ve /rehber/mikrofon-calismiyor-ne-yapmali/ | "Diğer donanım sorunları" şeridi |
| /pdf-sikistirma/, /kelime-sayaci/, /karakter-sayaci/ | /rehber/chatgpt-ile-cv-hazirlama/ | "CV'ni başvuru sınırına sığdır" |
| /geri-sayim/, /yas-hesaplama/ | /rehber/dogum-gunu-davetiye-sozleri/ | "Doğum günü davetiyesine ne yazılır?" |
| /davetiye/ (rehber şeridi) | sünnet, doğum günü, kız isteme, mevlüt sözleri | "Davetiye sözleri: düğün · kına · nişan · söz · sünnet · doğum günü · mevlüt" |
| /davetiye/ornekler/sunnet-dugunu/, /dogum-gunu/, /soz-kiz-isteme/, /mevlut/ | ilgili söz rehberi | "Davetiyene yazacak söz mü arıyorsun?" |
| /egitim/ai-icerik-otomasyonu/ | /rehber/yapay-zeka-ile-video-yapma/ | ücretsiz içerik şeridi |
| /egitim/yapay-zeka-egitimi/ | /rehber/chatgpt-ile-cv-hazirlama/ ve /rehber/yapay-zeka-ile-para-kazanma/ | ücretsiz içerik şeridi |

## Bilinen eksikler ve teyit gerekenler (dalga 2)
- **OG görselleri:** 12 yeni `/assets/og/rehber-<slug>.png` yok (önceki 17 ile birlikte toplu üretilmeli). Sitemap için argümansız tam derleme gerekli.
- **Üçüncü taraf kaynaktan alınanlar:** üretken video saniye fiyatları (0,03-0,40 $ aralığı; magichour, cometapi, fluxnote derlemeleri), Sora'nın 2026 baharında kapatılması (engadget, the-decoder), içerik üreticisi 20/B istisnasının 2026 sınırı 5.300.000 TL (alomaliye ve vergi blogları; gelir vergisi 4. dilimiyle tutarlı), düşük internet hızında cezasız fesih (2022 yönetmelik değişikliği; webrazzi, bloomberght). Sayfalarda "kontrol et" notu var; resmî kaynaktan teyit önerilir.
- **Bilgiden yazılan teknik adımlar:** Windows ve Mac menü adları Türkçe arayüze göre yazıldı (Ayarlar > Gizlilik ve güvenlik > Mikrofon vb.); Zoom ve Discord'un Türkçe menü adları sürüme göre küçük farklar gösterebilir. Platform hız önerileri (Netflix HD 5 / 4K 15 Mbps, YouTube 4K ~20 Mbps, Zoom ~3-4 Mbps) yuvarlanmış değerler.
- LinkedIn "Hakkında" sınırı (~2.600 karakter) bilgiden yazıldı, doğrulanmadı.
- Mevlüt rehberinde 28 söz var (diğer söz sayfaları 30+). "mevlit/mevlüt" yazım notu TDK'ya dayanıyor.
- 3. dalga için aday konular: "2027 asgari ücret" (Aralık açıklaması), "klavye tuşları çalışmıyor" (/klavye-testi/), "ölü piksel nasıl anlaşılır" (/olu-piksel-testi/), döviz ve birim çevirme soruları (/doviz-cevirici/, /birim-cevirici/), "baby shower / mezuniyet davetiye sözleri" (örnek sayfaları mevcut), "işten ayrılınca alacaklar".


## Son tur düzeltmeleri (FINAL-REVIEW.md, rehber maddeleri)
- Yazar kutusundaki "rehberini okudum, bir sorum var" WhatsApp linki kaldırıldı (`lib.mjs` `authorBox(a)`); WhatsApp yalnız davetiye kategorisinde ("davetiye için bilgi almak istiyorum") ve teklif/eğitim CTA'larında kaldı. Hub'daki boş arama sonucundaki WhatsApp linki de "ücretsiz araçlar" linkine çevrildi.
- `lib.mjs` `DEFAULT_END`: makalede `endCta` yoksa kategoriye göre kapanış CTA'sı. Maaş & hak (asgari ücret, brütten nete, kıdem, kira, KDV) → /yazilim/ "İşletmen için bordro ya da teklif paneli ister misin?" (WA: teklif/fatura paneli). YouTube (Shorts) → /egitim/youtube-kanal-buyutme/. Araç ve teknik rehberlerde yalnız araç CTA'sı var.
- Claude Code rehberi: "Bu sitedeki 70'ten fazla aracın…" ve "(70'ten fazla araç sayfasına…)".
- Hub: title "Rehberler: Teknik Sorun, Maaş, Davetiye ve Yapay Zekâ" (53 kr.); H1'in başına anahtar kelimeli satır (`.rh-hub-kw`, rehber.css).
- Kişisel metrikler: YouTube kanalı açma ve Shorts rehberlerindeki "yüz binleri bulur / 50 / 300 izlenme" ifadeleri genelleştirildi. Grep'te başka kişisel izlenme, abone ya da yıl iddiası yok (yalnız "15 yıldır içerik üretiyorum").
- Kira rehberi: kaynaksız "yıllık TÜFE %29,77" kaldırıldı; yalnız 12 aylık ortalama %31,23 kaldı.


---

# Dalga 3 (6 Kasım 2026): 6 yeni rehber

Yeni dosyalar: `_scripts/rehber-gen/articles/30-…35-*.mjs`. Üreteçte (`lib.mjs`, `build.mjs`) değişiklik yok; öne çıkanlar değişmedi (3x3 ızgara bozulmasın diye `featured` verilmedi).

## Yeni URL'ler
| URL | Kategori | Ana kelime | Kelime | HowTo | Yönlendirdiği yer | Reklam (gövde / yan) | linkFrom |
|---|---|---|---|---|---|---|---|
| /rehber/instagram-bio-sozleri/ | Araç | instagram bio sözleri | 1439 (61 söz, Kopyala) | – | /instagram-yazi-tipi/ (CTA), /karakter-sayaci/ | egitim-youtube / egitim-ai | instagram çekilişi |
| /rehber/zil-sesi-yapma/ | Araç | zil sesi yapma | 1129 | var | /ses-kesme/ (CTA), /mp4-to-mp3/, /ses-kaydedici/, /mb-gb-cevirme/ | egitim-youtube / egitim-otomasyon | iphone jpg |
| /rehber/baby-shower-davetiye-sozleri/ | Davetiye | baby shower davetiye sözleri | 1113 (30 söz) | – | /davetiye/ (CTA + WA), /davetiye/ornekler/baby-shower/ | davetiye / davetiye | doğum günü sözleri, dijital davetiye |
| /rehber/mezuniyet-davetiyesi-sozleri/ | Davetiye | mezuniyet davetiyesi sözleri | 1139 (32 söz) | – | /davetiye/ (CTA + WA), /davetiye/ornekler/mezuniyet/, /geri-sayim/ | davetiye / davetiye | ChatGPT CV, doğum günü sözleri |
| /rehber/donum-kac-metrekare/ | Araç | 1 dönüm kaç metrekare | 955 | – | /metrekare-donum-cevirme/ (CTA), /birim-cevirici/ | yazilim / egitim-ai | KDV dahil fiyat |
| /rehber/klavye-tuslari-calismiyor/ | Teknik | klavye tuşları çalışmıyor | 1203 | var | /klavye-testi/ (CTA), /olu-piksel-testi/ | egitim-ai / egitim-otomasyon | laptop kamerası, mikrofon |

QA: `rehber-gen/build.mjs` uyarısız (35 rehber), `build.mjs rehber` temiz; betikle kırık iç link 0, JSON-LD parse ediliyor, tek h1, linkFrom bağlantıları 8 eski rehberde görünüyor. Ekran görüntüleri `_review/rehber3/`: 6 rehber 390 tam sayfa, instagram-bio ve dönüm 1440, `c-*.png` çapa kırpımları. Konsol hatası ve yatay taşma yok.

## Araç sayfası → rehber bağlantı önerileri (araç sayfalarına dokunmadım)
| Araç sayfası | Eklenecek rehber linki | Önerilen yer ve bağlantı metni |
|---|---|---|
| /instagram-yazi-tipi/ | /rehber/instagram-bio-sozleri/ | şablonların altı: "Bio'ya ne yazsam? 60+ hazır söz" |
| /karakter-sayaci/ | /rehber/instagram-bio-sozleri/ | Instagram sınırı satırının yanı: "150 karaktere sığan bio örnekleri" |
| /ses-kesme/ | /rehber/zil-sesi-yapma/#iphone | Zil sesi (30 sn) düğmesinin altı: "iPhone'da GarageBand ile zil sesi yapma" |
| /mp4-to-mp3/ | /rehber/zil-sesi-yapma/ | sonuç kutusu altı: "Bu sesi zil sesi yap" |
| /davetiye/ornekler/baby-shower/ | /rehber/baby-shower-davetiye-sozleri/ | "Davetiyene yazacak söz mü arıyorsun?" |
| /davetiye/ornekler/mezuniyet/ | /rehber/mezuniyet-davetiyesi-sozleri/ | "Davetiyene yazacak söz mü arıyorsun?" |
| /davetiye/ (rehber şeridi) | baby shower ve mezuniyet sözleri | mevcut "Davetiye sözleri" şeridine iki madde |
| /metrekare-donum-cevirme/ | /rehber/donum-kac-metrekare/ | eski dönüm bölümünün altı: "Örnek hesaplar ve eski dönüm tablosu" |
| /birim-cevirici/ (alan sekmesi) | /rehber/donum-kac-metrekare/ | "Dönüm, evlek, hektar farkı" |
| /klavye-testi/ | /rehber/klavye-tuslari-calismiyor/ | "Tuş yanmıyor" sonucunun yanı: "Klavye tuşları çalışmıyorsa adım adım çözüm" |

## Bilinen eksikler ve teyit gerekenler (dalga 3)
- **OG görselleri:** 6 yeni `/assets/og/rehber-<slug>.png` yok. Sitemap için argümansız tam derleme gerekli.
- **Bilgiden yazılanlar (kaynakla teyit edilmedi):** Instagram sınırları (bio 150, ad/kullanıcı adı 30 karakter, 5 link); iPhone zil sesi 30 sn sınırı ve GarageBand menü adları (iOS sürümüne göre değişebilir); Samsung/Xiaomi menü yolları; Windows Filtre Tuşları (sağ Shift 8 sn), ekran klavyesi kısayolu Win+Ctrl+O, Hızlı Başlatma yolu; Mac tanılama (D tuşu); Fn/Num Lock kısayolları modele göre değişir (sayfada "modeline göre" diye yazıldı). Eski dönüm 919,3 m² araç sayfasıyla aynı.
- Baby shower ve mezuniyet CTA'larındaki fiyatlar (990 / 1.790 / 2.990 ₺) sünnet rehberinden alındı; /davetiye/ fiyatı değişirse güncellenmeli. Mezuniyet "mezun başına 2-4 misafir kartı" genel bir ifade, okul bazında değişir.
- 4. dalga adayları: "ölü piksel nasıl anlaşılır" (/olu-piksel-testi/), "2027 asgari ücret" (Aralık), döviz soruları (/doviz-cevirici/), "Instagram yazı tipi nasıl değiştirilir", "MP4'ü MP3'e çevirme telefonda".
