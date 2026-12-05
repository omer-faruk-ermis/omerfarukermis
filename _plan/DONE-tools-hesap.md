# DONE — Hesaplama ve finans araçları (tools-hesap)

Tarih: 6 Kasım 2026 · 17 araç · hepsi `node _scripts/build.mjs <slug...>` ile derlendi.

## Oluşturulan sayfalar

| Kategori | URL | Not |
|---|---|---|
| hesaplama | /yuzde-hesaplama/ | 6 mod tek ekranda: x'in %y'si, yüzde kaçı, artış/azalış, yüzde ekle, indirim, zam öncesi fiyat |
| hesaplama | /kdv-hesaplama/ | Hariç→dahil / dahil→hariç, %20/%10/%1 + özel oran, 3 oranlı karşılaştırma tablosu |
| hesaplama | /not-ortalamasi-hesaplama/ | Üniversite AGNO/GANO (kredi + harf, önceki GANO, düzenlenebilir katsayılar) + lise (ders saati, takdir/teşekkür). Satırlar paylaşım linkine `d=` parametresiyle yazılır |
| hesaplama | /vize-final-hesaplama/ | Gereken final (tam sayıya yuvarlanmış), ortalama + geçti/kaldı, final barajı, hedef ortalama tablosu |
| hesaplama | /vucut-kitle-indeksi-hesaplama/ | VKİ, DSÖ sınıfı, renkli ölçek, boya göre sağlıklı aralık |
| hesaplama | /ideal-kilo-hesaplama/ | Devine, Robinson, Miller, Hamwi, VKİ 22 + ortalama, sağlıklı aralık |
| hesaplama | /gebelik-hesaplama/ | SAT + döngü düzeltmesi → hafta+gün, trimester, TDT, ilerleme çubuğu, 10 adımlı takvim |
| hesaplama | /yas-hesaplama/ | Yıl/ay/gün, toplam ay/hafta/gün/saat, doğduğu gün, sonraki doğum günü (29 Şubat → 1 Mart) |
| hesaplama | /gun-hesaplama/ | İki tarih arası (dahil/hariç, iş günü, resmî tatil, Cumartesi seçeneği) + tarihe (iş) günü ekle/çıkar |
| finans | /brut-net-maas-hesaplama/ | Brütten nete + netten brüte (ay ay ikili arama), 12 aylık bordro tablosu, kümülatif matrah, AÜ GV/damga istisnası, SGK tavanı, teşvik, yıl içi zam, CSV |
| finans | /kidem-tazminati-hesaplama/ | Çıkış tarihine göre tavan dönemi, giydirilmiş ücret, yıl/ay/gün kırılımı, damga, 1 yıl uyarısı |
| finans | /ihbar-tazminati-hesaplama/ | 2/4/6/8 hafta, GV dilimi seçimi, damga |
| finans | /issizlik-maasi-hesaplama/ | 4 ay ortalama × %40, taban/tavan, 180/240/300 gün, 120 gün şartı |
| finans | /kira-artis-hesaplama/ | Yenileme ayı → önceki ayın 12 aylık TÜFE ortalaması, elle oran, tıklanabilir oran tablosu (2025-01 → 2026-10 verisi) |
| finans | /kredi-hesaplama/ | İhtiyaç/taşıt/konut, KKDF/BSMV düzenlenebilir, masraf, tam ödeme planı, CSV |
| finans | /tapu-harci-hesaplama/ | Binde 20 + 20, emlak vergi değeri karşılaştırması, döner sermaye (elle), "hepsini alıcı öder" |
| finans | /yillik-izin-hesaplama/ | 14/20/26 gün, 18 yaş ve altı / 50 yaş ve üstü en az 20, yer altı +4, yıl yıl hak tablosu |

Her sayfada: referans `hesap-makinesi` yapısı (head/OG/canonical, JSON-LD WebApplication + BreadcrumbList + FAQPage, tool-hero + breadcrumb, tool-shell panel + aside, `data-ad` banner + card `data-ad-context="hesap"`, 400–511 kelime prose + örnek tablolar, şemayla birebir aynı görünür SSS, `<!--@related:hesaplama|finans-->`, header/footer-tools işaretleri). Canlı hesap (yazarken), Türkçe sayı girişi (1.234,56 / 33.030 / 1234.56), büyük `.result` + döküm, Kopyala (sonuç + link), Paylaşım linki (sorgu parametreleri formu ön doldurur; mobilde Web Share), Yazdır (print CSS), Sıfırla. Finans sayfalarında aside'da "Parametreler: 2026 — Son güncelleme 6 Kasım 2026" + kaynak linkleri; tüm sayfalarda bilgi amaçlı uyarı (sağlık sayfalarında tıbbi uyarı).

## Dosyalar
- `assets/js/tr-params-2026.js` — TEK parametre dosyası (`window.TR_PARAMS` / Node `module.exports`), her blokta kaynak URL yorumu: asgari ücret, SGK, GV tarifesi, damga, kıdem tavanları, ihbar, izin, işsizlik, KDV, kira TÜFE tablosu, tapu, kredi vergileri, resmî tatiller 2025–2027.
- `assets/js/calc/` — saf hesap modülleri (UMD, tarayıcıda `window.HC.*`, Node'da `require`): `tarih.js`, `maas.js`, `tazminat.js`, `finans.js`, `genel.js`; `kit.js` = sayfa yardımcıları (`Kit.parse/f/tl/pct/table/kv/csv/tool`).
- `assets/css/hesap-tools.css` — bu 17 aracın ortak bileşenleri (core.css'e dokunulmadı).
- `assets/data/tools-hesap.json` — 17 kayıt; popüler: brüt-net, kıdem, kredi, yüzde, KDV.
- Üretici: `_review/tools-hesap/src/gen.mjs` + `src/pages/<slug>.mjs` + `src/extra-prose.mjs`. Metin/SSS değişikliği: sayfa dosyasını düzenle → `node _review/tools-hesap/src/gen.mjs [slug]` → `node _scripts/build.mjs <slug>`. (Üretici sayfayı baştan yazar; doğrudan index.html'i elle düzenlersen üretici tekrar çalışınca kaybolur.)

## Testler
- `node _review/tools-hesap/calc.test.cjs` → **199/199 geçti**. Örnekler: asgari ücret brüt 33.030 → 12 ayın hepsinde net 28.075,50; işveren maliyeti 40.874,63 / 39.223,13 / 40.214,03; GV istisnası 4.211,33 / 4.537,75 / 5.615,10; tarife sınırları; netten brüte gidiş-dönüş; kıdem 5 yıl × 50.000 → net 248.102,50; tavan dönemleri; ihbar sınırları (tam 6 ay = 4 hafta, tam 3 yıl = 6 hafta); işsizlik taban/tavan net 13.111,72 / 26.223,44; kira 20.000 × %31,49 = 26.298; kredi 100.000 %3 12 ay = 10.046,21 ve KKDF/BSMV'li plan; tapu; izin kademeleri; tarih farkları/iş günü (2026 = 251 iş günü tatillerle), 29 Şubat; yüzde/KDV SSS örnekleri; GANO/lise; vize-final; VKİ; ideal kilo; gebelik TDT.
- `node _review/tools-hesap/browser.test.cjs` (playwright-core, localhost:4610) → **160/160 geçti**: formları doldurup sonuç okuma, mod değiştirme, paylaşım linki → yeni sekmede aynı sonuç (ondalıklı değer dahil), not ortalaması satırlarının linkle taşınması, CSV indirme, kopyala (pano), JSON-LD geçerliliği, FAQ şema = görünür metin, tek h1, related kartları dolu, konsol hatası yok.
- Ekran görüntüleri: `_review/tools-hesap/shots/<slug>-1440.png` ve `-390.png` (17 × 2), ayrıca `brut-dark-1440.png` ve `kredi-print.png`. 390 px'te yatay taşma yok.

## Bilinen eksikler / dikkat
- **Kira Kasım 2026 oranı (%31,23, Ekim 2026 verisi)** TÜİK'ten değil ikincil kaynaktan (teklifimgelsin) alındı; 2025 ayları da aynı kaynaktan. TÜİK bülteniyle teyit edilip her ayın 3'ünde `kiraTufe`'ye yeni satır eklenmeli.
- 2025 kıdem tavanları (46.655,43 / 53.919,68) kaynakla teyit edilmedi (araştırma notu). 1 Ocak 2027 tavanı açıklanınca `kidemTavan`'a eklenmeli; eklenene kadar araç son tavanı kullanıp uyarı gösterir.
- Dinî bayram tarihleri (2025–2027) bilgiyle girildi; Diyanet takvimiyle teyit önerilir. Arife yarım günleri iş günü sayılıyor.
- İhbar tazminatında GV tek dilimle hesaplanıyor (kümülatif matrahla dilim atlaması modellenmedi; sayfada not var).
- Yıllık izin SSS'sinin 2. sorusu araştırmadaki "18'den küçük, 50'den büyük" yerine kanun metnine uygun "18 yaş ve altı, 50 yaş ve üstü" olarak yazıldı. Yıllık izin meta açıklaması 140+ karaktere uzatıldı.
- Brüt-net: kısmi süreli (asgari altı) çalışma ve engellilik indirimi, BES kesintisi modellenmedi.
- OG görselleri (`/assets/og/<slug>.png`) ana ajan tarafından üretilecek.
- build kırık link uyarıları yalnız henüz olmayan `/egitim/...` ve `/davetiye/` (header/footer partial'larından), bölümüme ait kırık link yok. Sitemap argümanlı build'de yazılmadığı için ana ajanın tam build'i gerekiyor.

## Revizyon 1 — müşteri geri bildirimi (FEEDBACK-araclar-hesap.md)
- Kıdem < 1 yıl: büyük sonuç "Kıdem tazminatı hakkı: Yok" + açıklama + 1 yıl dolunca alınacak tahmini net; oransal tutar yalnız "bilgi için" notunda.
- Brüt-net: döküm ayı varsayılan olarak içinde bulunulan ay; hero alt satırı "Ocak'ta … · Yıllık ortalama … · yıl sonuna doğru net düşer". Netten brüte: aylık brüt aralığı, yıllık toplam brüt ve "sabit brüt" (yıllık ortalama neti hedefe eşitleyen tek brüt, `HC.maas.sabitBrut`).
- Mobil düzen: ikincil alanlar `.calc-advanced` grubunda; ≤759 px'te sıra mod → ana girdi → sonuç → "Ek ayarlar" (CSS `display: contents` + `order`). Not ortalamasında sonuç ders listesinin üstünde. 11 araçta sonuç değeri 390×844 ilk ekranda (testli). Sonuç ekran dışına çıkınca altta `.result-peek` şeridi.
- Kişisel tarih isteyen araçlar (gebelik, yaş, kıdem, ihbar, yıllık izin, gün bitişi) boş açılır, yer tutucu mesaj gösterir. Örnek değerli araçlarda hero'da "Örnek" rozeti, ilk düzenlemede kalkar.
- Sağlık araçları (VKİ, ideal kilo, gebelik) `data-ad-context="saglik"`. **Ana ajana not:** core.js `ADS` içinde `saglik` etiketi yok; `davetiye` ve sosyal hesap reklamlarına `saglik` etiketi eklenmeli, yoksa bu sayfalar rastgele reklam alır.
- Gebelik: tahmini doğum tarihi hero'da; ilerleme "Gebeliğin %53'ü tamamlandı" (Türkçe iyelik eki `HC.genel.iyelik`).
- SSS 3 → 5 (17 sayfa, şema = görünür), meta açıklamalar 140–155, SSS/meta/uyarılar "sen" diliyle. "danışman" → "danışmak", işsizlik "yaklaşık" kaldırıldı.
- Kredi: geçersiz girdide ödeme planı ve CSV gizlenir, alan bazlı mesaj. KDV: negatif tutar uyarısı. İhbar: GV dilimi varsayılan "Otomatik tahmin" (çıkış ayına kadar kümülatif matrah + artan oranlı vergi). Yüzde: mobilde mod çipleri ve tek kart, kısa cümle girdileri, dinamik ek ("%20'si", "%15'i"). Finans sayfalarında mobilde lead altında güncellik satırı.
- Testler: birim 216/216, tarayıcı 230/230.
