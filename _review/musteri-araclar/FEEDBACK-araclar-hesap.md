# Müşteri gözüyle inceleme: araclar-hesap

Kapsam: 17 hesaplama aracı. Brüt-net, kıdem, kredi, yüzde ve KDV derinlemesine; gerisi varsayılan sonuç ve ekran düzeniyle göz geçirildi.
Yöntem: 390×844 mobil (dokunmatik) ile her sayfa ölçüldü (`audit-hesap.json`). Formlar playwright ile gerçek kullanıcı gibi dolduruldu (`hesap.cjs`). Sonuçlar 2026 parametreleriyle (`_plan/tools-research.md`) elle karşılaştırıldı.

## Elle doğrulanan sonuçlar (hepsi doğru ✓)
| Girdi | Araç sonucu | Elle hesap |
|---|---|---|
| Brüt 50.000, Ocak | net 40.207,53 | SGK 7.000 + işsizlik 500, GV 42.500×%15 = 6.375 − istisna 4.211,33 = 2.163,67, damga 379,50 − 250,70 = 128,80 → **40.207,53** ✓ |
| Brüt 50.000, Kasım | net 36.511,30 | Kümülatif 425.000 → %27 dilim: 11.475 − 5.615,10 = 5.859,90, damga 128,80 → **36.511,30** ✓ |
| Brüt 120.000, Kasım | net 79.415,00 | 18.000 kesinti, GV 102.000×%27 = 27.540 − 5.615,10, damga 660,10 → **79.415,00** ✓ |
| Brüt 33.030 (asgari) | 28.075,50 | ✓ |
| Kıdem 06.11.2016–06.11.2026, 100.000 TL | 731.702,60 | tavan 73.729,87 × 10 = 737.298,70 − damga 5.596,10 → **731.702,60** ✓ |
| Kıdem çıkış 15.03.2026, 80.000 TL | 398.360,44 | 1. dönem tavanı 64.948,77 × (6 + 2/12 + 5/365) = 401.407,13 − 3.046,68 ✓ |
| Kredi ihtiyaç 200.000 / 24 ay / %3,29 | 13.492,01 | r = 0,0329 × 1,30 = 0,04277 → anüite 13.492 ✓ |
| Konut 1.000.000 / 120 / %2,79 | 28.966,07 | KKDF/BSMV otomatik 0 ✓ |
| Yüzde 250'nin %20'si / 1.250,50 × %18 | 50 / 225,09 | ✓ |
| KDV 1.000 hariç %20 / 1.200 dahil %10 | 1.200,00 / 1.090,91 | ✓ |
| Kira 20.000, Kasım 2026 (%31,23) | 26.246,00 | ✓ |
| Tapu 4.500.000 | 180.000 | ✓ |

Hesap motoru güvenilir. Sorunlar sonucun **sunumunda** ve **kenar durumlarda**.

## Persona puanları

| Persona | Puan | Kısa gerekçe |
|---|---|---|
| 45 yaş çalışan ("kıdem tazminatı hesaplama 2026", "brütten nete maaş") | 8/10 | Rakamlar doğru, tavan dönemi otomatik, 12 aylık bordro tablosu hesaplama.net'ten iyi. Eksi: mobilde sonuç rakamı katlanma çizgisinde kesiliyor. Brüt-net Ocak'ı gösteriyor, oysa bugün Kasım. 1 yıldan az çalışana büyük bir "net kıdem" rakamı gösteriliyor. |
| Esnaf ("kdv hesaplama") | 9/10 | Mod, tutar, oran ve sonuç ilk ekranda. Dahil/hariç anlaşılır. Negatif tutar kabul ediliyor (küçük kusur). |
| Anne ("gebelik hesaplama") | 6,5/10 | Sayfa açılınca başkasının tarihiyle "21 hafta 2 gün" çıkıyor. Tahmini doğum tarihi (en çok aranan bilgi) büyük kutuda değil, tabloda. Yanında "Özel yazılım / CRM" ve "AI eğitimi" reklamları var, güveni zedeliyor. |
| Öğrenci (not/vize-final) | 7,5/10 | Vize-final net ("Finalden en az 54"). Not ortalamasında sonuç 925 px'te, ilk ekranın altında. |
| SEO uzmanı | 6,5/10 | Title'lar iyi (yıl ve anahtar kelime başta), JSON-LD tam, iç linkler mantıklı, prose 404-526 kelime. Eksi: her sayfada yalnız 3 SSS (hesapkurdu ve hesaplama.net 6-10 soruyla "Diğer kullanıcılar şunları da sordu" kutusunu alıyor). 8 sayfada meta description 140 karakterin altında. |
| Türkçe editör | 7,5/10 | İçerik somut ve rakamlı, iyi. Eksi: gövde "sen", SSS ve meta "siz" diliyle yazılmış. Bir yazım hatası, birkaç kalıp ifade var. |

**Bölüm puanı: 7,5/10**

## Düzeltmeler (etki sırasıyla)

1. **MUST: /kidem-tazminati-hesaplama/ `.result--hero`, çalışma süresi < 1 yıl** → 01.03.2026–06.11.2026 için kutuda büyük puntoyla "NET KIDEM TAZMİNATI 33.760,06 TL" yazıyor, uyarı altta küçük kalıyor (`kidem-1yil-alti-390.png`). Kullanıcı ekran görüntüsünü alıp işverene götürür. → Hero'yu değiştir. Etiket: `KIDEM TAZMİNATI HAKKI`, değer: `Yok`, alt satır: `Çalışma süren 8 ay 5 gün. Hak, aynı işverende en az 1 yıl çalışınca doğar. 1 yılı doldurduğunda yaklaşık 33.760 TL alırsın.` Döküm tablosu kalabilir, başlığı "Bilgi için: 1 yılı doldursaydın" olsun.
2. **MUST: /brut-net-maas-hesaplama/ mobil düzen** → 390 px'te sonuç kutusu 798-920 px arasında, yani "OCAK NET MAAŞ" etiketi görünüyor ama rakam katlanma çizgisinin altında kalıyor (`brut-net-maas-hesaplama-390-top.png`). Kıdemde de rakam 722-867 px'te sınırda. → Mobilde (`@media (max-width:720px)`) "İşveren SGK teşviki", "Dökümü gösterilecek ay" ve "Yıl içinde zam aldıysan" alanlarını sonuç kutusunun **altına** taşı ya da `<details>Gelişmiş</details>` içine al. Sıra şöyle olsun: mod → brüt tutar → sonuç. Bunu hesap-tools.css'te ortak bir `.calc-advanced` sınıfıyla yap; kıdem (yan ödemeler + tavan kutusu), kredi (KKDF/BSMV/masraf), not ortalaması ve ihbar için de aynı kalıbı kullan.
3. **MUST: /brut-net-maas-hesaplama/ `#ay` varsayılanı** → Kasım'da gelen kullanıcıya Ocak neti (40.207,53) gösteriliyor, gerçek Kasım neti 36.511,30. Kişi bordrosuyla karşılaştırınca "site yanlış hesaplıyor" der. → `#ay` varsayılanı içinde bulunulan ay olsun (`new Date().getMonth()`). Hero alt satırına şu cümleyi ekle: `Ocak'ta 40.207,53 TL · Yıllık ortalama 38.844,64 TL · Vergi dilimi yükseldiği için yıl sonuna doğru net düşer.`
4. **MUST: Sağlık sayfalarında reklam bağlamı (gebelik, VKİ, ideal kilo)** → `data-ad-context="hesap"` olduğu için gebelik sayfasında "İşine özel CRM, panel, otomasyon" ve "Yapay zekâyı işinde kullan" çıkıyor (`gebelik-hesaplama-1440.png`). → Bu üç sayfaya `data-ad-context="saglik"` ver. core.js ADS'te `saglik` etiketini yalnız `davetiye` (ve sosyal hesaplar) taşısın; ya da bu sayfalarda aside kart reklamını hiç gösterme.
5. **SHOULD: Varsayılan örnek değerler (gebelik, yaş, kıdem, ihbar, yıllık izin, gün)** → Sayfa açılınca "YAŞIN 31 yaşında", "21 hafta 2 gün" gibi kullanıcıya ait olmayan sonuçlar çıkıyor. Kişisel tarih isteyen araçlarda bu kafa karıştırıyor; anne, yanlış tarih girdiğini sanıyor. → Tarih alanlarını boş başlat. Sonuç kutusunda placeholder göster: `Son adet tarihini seç; haftan ve tahmini doğum tarihin burada çıkacak.` Tutar araçlarında (KDV, brüt-net, kredi) örnek değer kalabilir, ama hero etiketinin yanına küçük bir `ÖRNEK` rozeti koy; kullanıcı ilk değişikliği yapınca kalksın.
6. **SHOULD: /gebelik-hesaplama/ hero** → En çok aranan bilgi "tahmini doğum tarihi", ama tablonun ilk satırında. → Hero'yu iki satır yap: `21 hafta 2 gün` + `Tahmini doğum: 17 Mart 2027 Çarşamba (131 gün kaldı)`. İlerleme çubuğundaki "%53" etiketini `Gebeliğin %53'ü tamamlandı` yap.
7. **SHOULD: SSS sayısı (17 sayfa, `.faq details` = 3)** → Rakipler 6-10 soru veriyor. → Her sayfaya en az 3 soru daha ekle; JSON-LD aynı diziden üretilsin. Öneriler:
   - Kıdem: "İstifa eden kıdem tazminatı alır mı?", "1 yıllık kıdem tazminatı ne kadar?", "Kıdem tazminatı kaç günde ödenir?"
   - Brüt-net: "Asgari ücretli neden vergi ödemez?", "Net maaşım neden Temmuz'dan sonra düştü?", "İşveren maliyeti nasıl hesaplanır?"
   - KDV: "KDV dahil fiyattan KDV nasıl çıkarılır? (1.200 / 1,20)", "%18 KDV hâlâ geçerli mi?", "Hangi ürünlerde %1 KDV var?"
   - Kredi: "Erken kapamada faiz iadesi var mı?", "KKDF ve BSMV ne kadar?", "Konut kredisinde neden vergi yok?"
   - Gebelik: "Döngüm düzensizse hesap doğru mu?", "Ultrason haftası neden farklı?"
8. **SHOULD: Meta description uzunluğu** → 140'ın altında kalanlar: yüzde 133, KDV 129, vize-final 135, VKİ 130, yaş 137, işsizlik 134, kira 138, tapu 134. → 145-155 karaktere tamamla. Örnek KDV: `KDV dahil ve KDV hariç tutarı 2026 oranlarıyla (%1, %10, %20) hesapla. Tersten KDV, KDV tutarı ve üç oranın karşılaştırması tek ekranda, ücretsiz.` (152)
9. **SHOULD: Hitap birliği (17 sayfa)** → Lead, form ve prose "sen" diliyle yazılmış ("Brüt maaşını yaz", "bakabilirsin"). SSS cevapları, meta description ve uyarı "siz" diliyle ("hesaplayın", "işvereniniz, muhasebeciniz"). → Marka sesi "sen". SSS'yi ve uyarıyı da "sen"e çevir. Uyarı: `Sonuçlar bilgi amaçlıdır; resmî işlemlerde işverenin, muhasebecin ya da ilgili kurumla doğrula.` Meta: "hesaplayın" → "hesapla".
10. **SHOULD: /kidem-tazminati-hesaplama/ prose, yazım hatası** → "…insan kaynakları birimine danışman en sağlıklısı." → `…insan kaynakları birimine danışmak en sağlıklısı.`
11. **SHOULD: /kredi-hesaplama/ geçersiz girdi** → Vade 0 yazınca hero kayboluyor ("Tutar, vade (1–480 ay) ve faizi gir."), ama altta eski "Ödeme planı · 24 ay · %3,29 faiz" tablosu duruyor. → Girdi geçersizken ödeme planını ve CSV düğmesini gizle. Uyarıyı alan altına taşı: `Vade 1 ile 480 ay arasında olmalı.`
12. **SHOULD: /not-ortalamasi-hesaplama/ mobil** → Hero 302 px, sonuç 925 px'te, ilk ekranın altında. → Lead'i iki satıra indir: `Ders, kredi ve harf notunu gir; dönem ve genel ortalaman anında çıksın.` Sonuç kutusunu ders listesinin üstüne al ya da mobilde sticky küçük şerit yap (`AGNO 3,06 / 4,00`).
13. **SHOULD: /brut-net-maas-hesaplama/ "Netten brüte" sonucu** → Net 40.000 için hero "OCAK BRÜT MAAŞ 49.709,72" diyor, tabloda brüt Mayıs'tan itibaren 51.291 ve üstüne çıkıyor. Maaş pazarlığı yapan kişi tek rakam bekler. → Hero alt satırı: `Yıl boyunca her ay net 40.000 TL için brüt 49.709,72 → 55.xxx TL arasında değişir; yıllık toplam brüt X TL.` "Sabit brüt" seçeneği de ekle (yıllık ortalama neti 40.000 yapan tek brüt).
14. **SHOULD: /yuzde-hesaplama/ mobil düzen ve dil** → 6 kart alt alta, her kart iki tam genişlik input + kopuk etiketler ("sayısının yüzde", "kadarı"). Araç 1.791 px uzunluğunda. "250 sayısının yüzde 20 kadarı 50" Türkçede zorlama duruyor. → Cümle içi küçük inputlar kullan: `[250] sayısının %[20]'si = 50`, `[50], [200] sayısının %25'i`, `[80] → [100] değişim: +%25`. Kart başlıklarını sekme çiplerine çevir, mobilde aynı anda tek mod görünsün.
15. **COULD: /kdv-hesaplama/ negatif tutar** → `-50` kabul ediliyor, "KDV HARİÇ TUTAR -42,37" çıkıyor. → Negatifte `Tutar sıfırdan büyük olmalı.` yaz (iade faturası senaryosu için ayrı bir not gerekmez).
16. **COULD: /ihbar-tazminati-hesaplama/ GV dilimi** → Varsayılan %15. Kasım'da çıkan orta gelirli biri %27 dilimindedir, sonuç olduğundan yüksek çıkar. → Dilimi çıkış tarihi ve brüt ücretten tahmin et (brüt-net motorundaki kümülatif matrahı kullan). Seçim kutusu yanında `Tahmin: %27 (Kasım, 50.000 brüt)` yazsın.
17. **COULD: /issizlik-maasi-hesaplama/ prose** → "toplamda yaklaşık 134.173,84 TL net alır". "Yaklaşık" ile kuruş hassasiyeti çelişiyor. → `toplamda 134.173,84 TL net alır` ya da `yaklaşık 134 bin TL`.
18. **COULD: Kalıp ifadeler (meta)** → KDV meta "saniyeler içinde hesaplayın", not ortalaması meta "kolayca hesaplayın". → Somut ifade kullan: KDV `…%1, %10 ve %20 ile hesapla; tersten KDV ve üç oran karşılaştırması tek ekranda.`, not: `…kredi ve harf notuyla AGNO/GANO'nu hesapla, önceki dönemi de ekle.`
19. **COULD: Finans sayfaları güncellik rozeti** → "Parametreler: 2026 — Son güncelleme 6 Kasım 2026" bilgisi masaüstünde aside'da var, mobilde sayfanın en altına düşüyor. → Mobilde lead'in altına küçük bir mono satır koy: `2026 parametreleri · güncelleme 6 Kasım 2026 · kaynaklar ↓`. Hesapkurdu'ya karşı en güçlü güven sinyali bu.

## Cross-cutting
- Mobilde sonuç ilk ekranın altına düşüyor (brüt-net, kıdem, not ortalaması, kredi 790 px, ihbar 774 px, tapu 777 px). hesap-tools.css'te ortak "gelişmiş ayarlar katlanır + sonuç girdiden hemen sonra" kalıbı kurulmalı. Alternatif: mobilde hero değeri değişince altta 56 px'lik sticky `.result-peek` şeridi göster.
- Örnek değerlerle açılış: kişisel tarih isteyen araçlarda boş başla, tutar araçlarında "ÖRNEK" rozeti kullan.
- SSS 3 → 6+ ve meta 140-155: iki üretici (`_review/tools-hesap/src/pages/*.mjs`) tek seferde düzeltilebilir.
- Hitap birliği: sen/siz karışık. SSS, meta ve uyarı metinleri ortak şablonda.
- Reklam bağlamı: `hesap` etiketi sağlık araçlarına uymuyor (`saglik` bağlamı açılmalı).
