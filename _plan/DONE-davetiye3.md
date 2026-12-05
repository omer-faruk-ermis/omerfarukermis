# DONE — Dijital davetiye, 3. dalga: "Kendi davetiyeni önizle" canlı yapılandırıcı

## Ne yapıldı
Ziyaretçi /davetiye/ sayfasında kendi bilgilerini yazar, telefondaki davetiye yazdıkça değişir, tek dokunuşla WhatsApp'tan sipariş verir.

### 1) Ortak motor — `/davetiye/assets/demo.js` (geriye uyumlu)
- **Önizleme modu**: URL `?p=1&a=&b=&t=YYYY-MM-DDTHH:MM&m=&adr=&msg=&ev=` ya da üst sayfadan `postMessage({type:"davetiye-preview", data:{…}, focus})`. Mesaj yalnızca `e.origin === location.origin` **ve** `e.source === window.parent` ise kabul edilir. Hazır olunca iframe `davetiye-preview-ready` gönderir.
- Girdiler temizlenir (kontrol karakteri, `<>` atılır, uzunluk sınırı: isim 40, mekân 80, adres 120, mesaj 280; tarih regex + gerçek tarih kontrolü). Yazım yalnız `textContent`/`nodeValue` ile; HTML hiç yazılmaz.
- **Kancalar** `data-pv="names|nameA|nameB|initials|date|time|venue|address|place|message"` + isteğe bağlı `data-pv-fmt` (belirteçler `{a} {b} {A} {B} {a:gen} {D} {DD} {MM} {MMMM} {YYYY} {dddd} {HH} {mm} {venue} {adr} {msg}`), `data-pv-case="upper"`, `data-pv-split` (harf harf başlık). Alan boşsa öğe özgün (biçimli) içeriğine döner.
- **Genel dönüştürücü**: `#davet` içindeki yeni `"pv"` alanı (özgün isimler/mekân/soyadı) ile sayfadaki diğer metinlerde de isim, mekân, tarih (5 biçim + gün adı) değişir; **Türkçe ek uyumu** (Merve'nin → Ayşe'nin, Selin & Can'ın → … Mehmet'in, Mayıs'ta → Haziran'da, saatlerde "19.00'da"). Program saatleri yeni başlangıç saatine göre kaydırılır (`data-pv-noshift` ile kapatılır). Sonradan eklenen metinler (kurumsal terminal satırları) MutationObserver ile yakalanır.
- Geri sayım, .ics, Google Takvim, WhatsApp paylaş, `<title>`, harita (Google/Apple linkleri + gömme iframe) yeni bilgilerle güncellenir. Taşan uzun isimler satır bazında otomatik küçülür (390 px'te 14 temada taşma yok).
- Önizlemede "Bu bir örnek davetiyedir" şeridi gizli; LCV gönderilmez (pencere "Davetiyeniz yayına girince bu mesaj size gelir", "Bu sistemi istiyorum" düğmesi yok; `real:true` davetiyede de). Tam ekran (iframe dışı) önizlemede küçük şerit: "Önizleme · Ayşe & Mehmet · Tema" + **Sipariş ver** (WA, önizleme linkiyle) + **Düzenle** (`/davetiye/?…&tema=slug#cfg`, form dolu açılır).
- iframe içinde düzenlenen alana göre telefon o bölüme kayar ve kısa vurgu yapar (`.pv-hit`). Yalnız iframe belgesi kayar (üst sayfa zıplamaz).
- Test kancası: `window.DVPreview.apply({...})`.
- `demo.css`: `.pv-hit`, `.dv-pvbar` stilleri.

### 2) 14 örneğe kancalar (dilek-omer hariç)
minimal-modern, botanik, gece-mavisi, nisan, kina-gecesi, sunnet-dugunu, dogum-gunu, kurumsal-lansman, sahil-dugunu, kir-dugunu, soz-kiz-isteme, baby-shower, mevlut, mezuniyet: açılış (splash), hero, tarih/saat kartları, program başlığı, mekân bölümü, kısa mesaj paragrafı. Tek isimli temalar: kına (damat isteğe bağlı), sünnet, doğum günü, baby shower, mevlüt (soyadı "… ailesi"ne de geçer), mezuniyet. Kurumsal: isim 1 = firma, isim 2 = etkinlik/ürün adı (büyük harfli başlık).

### 3) Satış sayfası `/davetiye/`
- Hero ile birleşik yapılandırıcı (`#onizle` bölüm, form `#basvuru`, başlık çapası `#cfg`): sol üstte mevcut hero metni, altında **form**; sağda yapışkan (sticky) canlı telefon. Eski alttaki başvuru formu ve hero tema sekmeleri kaldırıldı → **tek form**.
- Alanlar: etkinlik (9 tür) → tema seçici (renk noktalı, türe göre filtreli 14 tema), isim 1/2 (etiketler türe göre: Gelin/Damat, Çocuğun adı, Firma/Etkinlik…), tarih, saat, mekân, adres/ilçe, kısa mesaj; paket (Temel/Standart/Premium/karar vermedim), ekstralar (kına+düğün, alan adı, ikinci dil, QR kartı, ekspres), notlar; mesaj önizlemesi.
- Yazdıkça 220 ms debounce ile postMessage (iframe yeniden yüklenmez); tema değişince iframe bilgilerle yeniden açılır. "Tam ekran önizle" (yeni sekme, parametreli link, aileyle paylaşılabilir), "Linki kopyala", masaüstünde QR kod artık kişisel önizleme linkini açıyor.
- "Bu haliyle sipariş ver" → `UI.wa` ile düzenli mesaj (etkinlik, tema + slug, isimler, tarih/saat, mekân, mesaj, paket, ekstralar, not, **önizleme linki**). İkincil: e-posta.
- Mobil: telefon hero'nun altında, alanlardayken altta yapışkan **"Önizle"** düğmesi (yazınca kısa titreşim animasyonu) → telefon tam ekran sayfa olarak açılır (iframe yeniden yüklenmez, Escape/× ile kapanır).
- İzleme: `davetiye_preview_edit` (bir kez), `generate_lead {method:"whatsapp", form:"davetiye-configurator", theme, package}`, e-posta için `{method:"email", …}`; ayrıca `demo_preview`, `davetiye_preview_open/share/sheet`, önizleme şeridinden `generate_lead {form:"davetiye-preview-bar"}`.
- Final CTA'ya "Kendi davetiyeni önizle" eklendi. SEO (title/description/JSON-LD/FAQ/tek h1) değişmedi; `/davetiye/ornekler/` içindeki `/davetiye/#basvuru` linki çalışıyor.

### 4) Koordinatörün ek maddeleri (FINAL-REVIEW)
1. "Bu bir örnek davetiyedir" şeridi artık ilk ekranı kapatmıyor: ilk ekran kaydırılınca ya da açılıştan 4 sn sonra çıkıyor (tüm örnekler, demo.js).
2. Baby shower: uçan balonlar kenarlarda (%2/9/88/95), metnin arkasında; mobilde küçük ve yarı saydam.
3. Sahil düğünü: üst bilgi saati 19.00 → **18.30** (karşılama 18.30, nikâh 19.15 ile tutarlı; config start zaten 18.30).
4. Paketlerin altında nötr not: "Ödeme: havale/EFT · fatura bilgisi için WhatsApp'tan yazın" (KDV durumu iddia edilmedi).

## QA
- `_review/davetiye3/`: land-top/typed/form 1440+390, land-sheet-390 (mobil tam ekran önizleme), land-prefill-1440 (Düzenle linkiyle dolu form), land-pay-1440, pv-* ve pv-full-* (botanik, kına, sahil, kurumsal), pv-long-* (uzun isim sığdırma).
- Playwright (`scratchpad/tools/cfg1.cjs`, `smoke3.cjs`, `fit.cjs`, `pv1.cjs`):
  - Yapılandırıcıya yazılan "Ayşe/Mehmet/12.06.2027 19:00/Kır Bahçesi/Çankaya" iframe'de görünüyor (1440 ve 390); tema değiştirme (gece mavisi) ve tür değiştirme (kına → "Ayşe'nin Kına Gecesi") bilgileri koruyor; WhatsApp metni doğru; izleme olayları doğru; yatay taşma yok; konsol hatası yok.
  - 14 örnek **parametresiz**: açılış kilidi → açık, geri sayım sayı, şerit ilk ekranda gizli, kaydırınca görünür, LCV → örnek penceresi + "Bu sistemi istiyorum", popup yok, hata yok.
  - 14 örnek **parametreli** (tam ekran): isim/mekân/tarih yeni, özgün isim/mekân kalmadı, örnek şeridi yok, önizleme şeridi var, LCV penceresi önizleme metniyle ve CTA'sız. (gece-mavisi'nde test regex'i tarihi ayrı öğelerde bulamadı; gözle ve DOM'da doğru: "12 · 06 · 2027 | Haziran | 12 | 2027".)
  - Uzun isimlerle 14 temada 390 px taşma yok. dilek-omer ve /davetiye/ornekler/ hatasız.
- Koordinatörün 02:39 taramasındaki "Invalid regular expression: missing /" hatası, düzenleme sırasında demo.js'ye geçici olarak giren U+2028 karakterindendi; düzeltildi, `node --check` temiz, 14 örnekte sayfa hatası yok.
- `node _scripts/build.mjs davetiye`: 17 sayfa, eksik SEO / kırık link uyarısı yok (partial'lar yeniden basıldı).

## Bilinen eksikler
- LCV son tarihleri ("15 Nisan'a kadar" vb.) ve hikâye bölümündeki yıllar/özel metinler yeni tarihe göre değişmiyor; yalnız etkinlik tarihi biçimleri ve program saatleri değişiyor.
- Adres yalnız işaretli öğelerde değişiyor; hikâye/not metinlerindeki şehir adları (ör. "Urla'ya döndük", "Kordon'da parti") temanın kendi metni olarak kalıyor. Kısa mesaj alanı yalnız hero'daki ana paragrafı değiştirir.
- Tema seçici etkinlik türüne göre katı filtreli (ör. nişan için düğün temaları listelenmiyor; not ile istenebilir).
- Mevlütte saat "Öğle namazından sonra" yazısı, saat girilince "Saat 14.00" olur; namaz vakti hesaplanmıyor.
- Tam ekran önizleme linkleri uzun (QR yoğun); kısaltıcı yok. Önizleme linki herkese açık parametre taşır (kişisel veri olarak yalnız isim/tarih/mekân).
- sitemap değişmedi (yeni URL yok).

## final2 geri bildirimi (FEEDBACK-final2.md, davetiye) — uygulananlar
1. MUST kına: damat boşsa örnek "Emre" hiçbir yerde yok (`pv.bOpt` + yeni `data-pv-nob`): "Evlenmeden önce son bir kez, kızlar ve kadınlar bir arada.", alt imza yalnız gelin adı. Sünnet: formda yeni isteğe bağlı "Anne ve babasının adı"; boşsa "Anne ve babası: …" satırı gizli, alt imza "Ömer Çağan'ın ailesi"; doluysa "Kaya ailesi" (soyadı `surFrom:"b"`).
2. MUST mevlüt: "'ın" eki artık `{a:gsuf}` ile üretiliyor (Hacı Mustafa Güleç'in).
3. SHOULD ek uyumu: ince l istisna listesi (Kemal, Celal, Bilal, Hilal, Nihal, İclal, Cemal, Neval, Şevval, Meral, Lal, Visal, İkbal) → Şevval'in, Kemal'e; tüm eklerde geçerli.
4. SHOULD mevlüt formu: "Kimin ruhuna? (ad soyad)" + vefat dışı sebepler için ipucu.
5–6. SHOULD WA mesajı: "Önizleme linkim:" okunur link (Türkçe harfler kodlanmadan, yalnız & # ? % + = boşluk kaçırılır), "Tema: Botanik", "saat 19.30". "Linki kopyala" da okunur link.
7. SHOULD mobil: düğme "Davetiyemi gör"; görünürken WhatsApp yüzen düğmesi gizli; form altında 96 px boşluk.
8. SHOULD isim odaklı kaydırma tüm başlığı (h1) hedefliyor, üstte en az 90 px çentik payı; telefonda isim başlığı ekranın %42'sini aşarsa yazı 4 kademeye kadar küçülüyor.
11. COULD kurumsal önizleme şeridinde ayraç " · ".
Test: 14 örnek parametresiz + parametreli yeniden geçti (gece-mavisi'ndeki tek "FAIL" bilinen test regex'i: tarih ayrı öğelerde), yapılandırıcı testi, `f2.cjs` senaryoları (Şevval, sünnet, mevlüt, uzun isimler), build temiz.
Yapılmayanlar: COULD 10 (mobilde tema çiplerinin yatay kaydırması), 12 (form içi paket özeti, tema örnek değerlerinden placeholder), kurumsal `<title>` değişimi.
