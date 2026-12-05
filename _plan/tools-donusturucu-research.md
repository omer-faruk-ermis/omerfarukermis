# Dönüştürücü + geliştirici araçları (2. dalga) — kısa araştırma notu

Tarih: 6 Kasım 2026. Kaynak: WebSearch (ABD tabanlı, Türkiye hacmi yok — hacimler tahmini büyüklük sırası), rakip SERP başlıkları, `tools-research.md` 0. bölümdeki döviz notları.

## Döviz API doğrulaması (curl, Origin başlıklı, 6 Kasım 2026)
- `https://api.frankfurter.dev/v1/latest?base=TRY` → 200, `access-control-allow-origin: *`, `date: 2026-11-05`, 29 para birimi (ECB listesi). 1 TRY = 0,019981 USD → 1 USD ≈ 50,05 TL.
- `https://open.er-api.com/v6/latest/TRY` → 200, CORS `*`, 160+ para birimi, günde 1 güncelleme, atıf ister ("Rates by Exchange Rate API").
- Karar: frankfurter birincil (ECB referans kuru); ECB listesinde olmayan ve Türkiye'de çok aranan SAR, AED, RUB, AZN, KWD, QAR, GEL için er-api tamamlayıcı. İkisi de düşerse localStorage önbelleği.
- Rakipler (milliyet uzmanpara, cnnturk, bigpara, bloomberght) "döviz çevirici / döviz hesaplama" başlığını kullanıyor; hepsi "teorik orta kur, banka makası ayrı" uyarısı yapıyor. Google "dolar kaç TL" sorgusunu kendi widget'ıyla tutuyor → hedef "döviz çevirici", "döviz hesaplama", "euro tl çevirme", "riyal kaç tl" gibi uzun kuyruk.

## Anahtar kelime ve başlık planı
| Slug | Ana kelime | Yan kelimeler | Title (≤60) |
|---|---|---|---|
| doviz-cevirici | döviz çevirici | döviz hesaplama, dolar tl çevirme, euro tl hesaplama, riyal kaç tl | Döviz Çevirici – Dolar, Euro, Sterlin TL Hesaplama |
| birim-cevirici | birim çevirici | birim dönüştürme, ölçü birimi çevirme, uzunluk/ağırlık çevirme | Birim Çevirici – Uzunluk, Ağırlık, Sıcaklık, Alan |
| cm-inc-cevirme | cm inç çevirme | inç kaç cm, 1 inç kaç santim, inch cm | CM İnç Çevirme – İnç Kaç Cm? (Tablolu) |
| kg-lb-cevirme | kg lb çevirme | pound kaç kg, libre kg, lbs kg | KG LB Çevirme – Pound Kaç Kg? (Tablolu) |
| mil-km-cevirme | mil km çevirme | 1 mil kaç km, mph km/s, deniz mili | Mil Km Çevirme – 1 Mil Kaç Km? (Tablolu) |
| fahrenheit-celsius-cevirme | fahrenheit celsius çevirme | fahrenhayt santigrat, 100 F kaç C | Fahrenheit Celsius Çevirme – F Kaç Derece? |
| metrekare-donum-cevirme | dönüm metrekare çevirme | 1 dönüm kaç metrekare, evlek, ar, hektar | Dönüm Metrekare Çevirme – 1 Dönüm Kaç m²? |
| mb-gb-cevirme | mb gb çevirme | 1 gb kaç mb, kb mb, tb gb | MB GB Çevirme – 1 GB Kaç MB? (1024 ve 1000) |
| romen-rakami-cevirme | romen rakamı çevirme | romen rakamları, sayıyı romen rakamına çevirme, tarihi romen rakamına çevirme (dövme) | Romen Rakamı Çevirme – Sayı ↔ Romen Rakamı |
| qr-kod-okuyucu | qr kod okuyucu | resimden qr kod okuma, ekran görüntüsünden qr okuma, karekod okuyucu | QR Kod Okuyucu – Resimden ve Kameradan Okuma |
| json-formatlayici | json formatlayıcı | json formatter, json düzenleyici, json doğrulama, json minify | JSON Formatlayıcı – Biçimlendir, Doğrula, Küçült |
| base64-donusturucu | base64 dönüştürücü | base64 encode decode, base64 çözme, resmi base64'e çevirme | Base64 Dönüştürücü – Encode, Decode, Dosya |
| metin-karsilastirma | metin karşılaştırma | iki metin arasındaki fark, diff checker, metin fark bulma | Metin Karşılaştırma – İki Metin Arasındaki Fark |
| renk-kodu-donusturucu | renk kodu dönüştürücü | hex rgb çevirme, renk kodu bulma, kontrast oranı, resimden renk paleti | Renk Kodu Dönüştürücü – HEX, RGB, HSL, CMYK |
| lorem-ipsum-olusturucu | lorem ipsum | lorem ipsum oluşturucu, türkçe dolgu metin, örnek metin | Lorem Ipsum Oluşturucu – Latince ve Türkçe Metin |
| url-encode-decode | url encode decode | url kodlama, url çözme, yüzde kodlama | URL Encode Decode – URL Kodlama ve Çözme |
| uuid-olusturucu | uuid oluşturucu | guid oluşturma, uuid v4, uuid v7 | UUID Oluşturucu – v4 ve v7 GUID Üret |

## Farklılaştırıcılar (rakiplerde zayıf olanlar)
- Türkçe arayüz: JSON/diff/base64 SERP'i neredeyse tamamen İngilizce araçlar. Türkçe hata mesajı (satır:sütun) ve Türkçe karakter (ş, ğ, İ) güvenli Base64 ayrım noktası.
- Birimde Türkiye'ye özgü: dönüm (1000 m²), evlek (250 m²), eski dönüm (919,3 m²), okka, su bardağı / yemek kaşığı. Rakip birim çeviricilerde dönüm yok.
- MB/GB: 1024 (Windows) ile 1000 (üretici) farkını açıkça gösteren tek tablo — "500 GB disk neden 465 GB görünüyor" sorusunu cevaplar.
- QR okuyucu: bağlantıyı açmadan önce alan adı/HTTP/kısaltıcı uyarısı (rakiplerde yok), Wi-Fi şifresini kopyala, vCard'ı .vcf olarak indir.
- Kütüphaneler: jsQR 1.4.0 (`https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js`, 200 doğrulandı), BarcodeDetector varsa önce o. Diff, JSON doğrulayıcı, renk, Base64, UUID kendi kodumuz (bağımlılık yok).
