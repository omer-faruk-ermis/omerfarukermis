# FEEDBACK final2 — davetiye yapılandırıcı + araçlar 3. dalga

Gerçek kullanım: playwright-core, mobil 390x844 (isMobile+hasTouch) + masaüstü 1440x900. Konsol/sayfa hatası yok, 390'da yatay taşma yok (11 sayfa).
Ekran görüntüleri: `dv-*.png`, `t-*.png`. Çıktılar: `out-fx-metin.docx`, `out-fx.mp3` (bu klasörde).

---

## 1) davetiye (/davetiye/)

**Denenen akış:** Düğün (uzun Türkçe isimler "Gülşen Çiğdem Öztürkoğlu" & "İsmail Şükrü Ağaoğlu", 19.06.2027 19:30, "Çırağan Sarayı Kempinski Balo Salonu", "Beşiktaş / İstanbul") → Kına (Şevval, damat boş) → Sünnet (Ömer Çağan) → Mevlüt (Hacı Mustafa Güleç) → Kurumsal (Konelsis Yazılım A.Ş. / Yapay Zekâ Zirvesi 2027). Telefon yazdıkça doğru güncelleniyor, tema türe göre otomatik değişiyor, "Önizle" sheet'i açılıyor/kapanıyor, "Linki kopyala" doğru URL'yi kopyalıyor + "Kopyalandı" bildirimi, "Tam ekran önizle" yeni sekmede dolu açılıyor (alt şerit: Sipariş ver / Düzenle), WA mesajı düzgün satırlı.

| Persona | Puan | Kısa yorum |
|---|---|---|
| 27 yaş gelin, orta segment Android, Instagram'dan | **8/10** | İlk ekranda ne olduğu, fiyat (990 ₺'den) ve "Kendi davetiyeni önizle" net. İsmini görünce "vay" anı var. Rahatsızlık: alt köşede iki yüzen düğme, isim alanına kadar uzun kaydırma. |
| Annesi, masaüstü | **8.5/10** | Sol form, sağda yapışkan telefon + QR çok anlaşılır. WA mesajındaki yüzlerce `%C3%BC` karakterli link güven vermiyor. |
| Kına organizatörü | **6/10** | Kına temasında damat boş bırakılınca örnek damat adı ("Emre") metinde kalıyor; "Şevval'ın" ek hatası başlıkta. Müşteriye bu haliyle link atamaz. |

### Düzeltmeler (etki sırasıyla)

1. **MUST** · `ornekler/kina-gecesi/index.html` `p.with[data-pv="message"]` (satır 196) ve `.s2` "Merve & Emre" (satır 291) → damat alanı boşken önizlemede "Emre ile evlenmeden önce, son bir kez kızlar ve kadınlar bir arada." ve "Şevval & Emre" kalıyor; misafire yanlış damat adı gider → `b` boşsa metni **"Evlenmeden önce son bir kez, kızlar ve kadınlar bir arada."** yap, `.s2`'de yalnız gelin adını yaz (" & Emre" düşsün). Genel kural: herhangi bir temada `pv.b` örnek adı, kullanıcı `b`'yi boş bırakınca sayfanın hiçbir yerinde görünmesin.
2. **MUST** · `ornekler/mevlut/index.html` satır 211 `<b>merhum <span data-pv="nameA">…</span></b>'ın` → ek span dışında sabit, sonuç **"Hacı Mustafa Güleç'ın"** → eki `data-pv-fmt="{a:gen}"` ile üret (veya span'i `{a:gen}` biçimine al) → "Güleç'in".
3. **SHOULD** · `assets/demo.js` ilgi hâli eki → "Şevval'ın" (kına başlığı, en büyük yazı) → ince "l" ile biten isimler için istisna listesi: `Şevval, Hilal, Kemal, Meral, Celal, Bilal, Nihal, İclal, Cemal, Neval, Lal, Jalal` → "Şevval'in", "Hilal'in"; aynı liste -e/-de eklerinde de ("Kemal'e").
4. **SHOULD** · Mevlüt metni sabit "Kıymetli babamız merhum … vefatının birinci yılında" → mevlüt her zaman vefat için değil (yeni ev, hac dönüşü, doğum). `/davetiye/` formunda mevlüt seçilince isim etiketi **"Kimin ruhuna? (ad soyad)"**, `#themeHint` yerine **"Vefat dışında bir sebep (yeni ev, hac dönüşü, doğum) için okutuluyorsa notlara yazın; metni ona göre yazarız."**
5. **SHOULD** · `#basvuru` compose() WA mesajı → "Önizleme:" linki ~420 karakter `%C3%BC%C5%9F…`; anne "virüslü link mi" diye düşünür, mesaj okunmaz hale gelir → sorguda Türkçe harfleri kodlama (yalnız `& # ? % +` ve boşluğu `+` kaçır; WhatsApp Unicode URL'yi link yapar): `…/botanik/?p=1&a=Gülşen+Çiğdem+Öztürkoğlu&b=İsmail+Şükrü+Ağaoğlu…`. Satır etiketini **"Önizleme linkim:"** yap.
6. **SHOULD** · compose() küçükler → "Tema: Botanik (botanik)" slug tekrarı ve "saat 19:30" (davetiyede 19.30) → **"Tema: Botanik"**, **"Tarih: 19 Haziran 2027 Cumartesi, saat 19.30"**. Slug'ı önizleme linki zaten taşıyor.
7. **SHOULD** · mobil `#peek` ("Önizle") → altta ortada, yeşil WA yüzen düğmesinin hemen solunda; iki yüzen düğme yan yana, `#peek` ayrıca "2 Davetiye bilgileri" başlığını ve alanları örtüyor → `#peek` görünürken `.wa-float`'ı gizle (`html.cfg-peek-on .wa-float{display:none}`), formun altına `padding-bottom:96px` ekle; düğme metni **"Davetiyemi gör"**.
8. **SHOULD** · mobil sheet (`.stage-in.is-sheet`) odak kaydırması → isimler yazılırken telefon isim bloğuna kayıyor ama üst kısmı çentiğin altında kalıyor; uzun isimlerde gelin adı tamamen ekran dışında, yalnız "İsmail Şükrü Ağaoğlu" görünüyor (`dv-m-sheet.png`) → `focus:"names"` kaydırmasında ~90 px üst pay bırak; iki isim toplam 4 satırı geçiyorsa yazı boyunu bir kademe daha küçült.
9. **SHOULD** · `ornekler/sunnet-dugunu/index.html` satır 207 "Anne ve babası: Hatice & Mustafa Demirci" → kullanıcı çocuğun adını değiştirince örnek anne-baba adı kalıyor → formda sünnet seçilince ikinci alanı aç: etiket **"Anne ve babasının adı (isteğe bağlı)"**, placeholder **"Örn. Hatice & Mustafa Demirci"**; boşsa önizlemede bu satırı gizle.
10. **COULD** · mobil `a[href="#cfg"]` → atlayınca isim alanına kadar ~760 px (9 etkinlik çipi + tema çipleri) kaydırma; telefon da atlanıyor → ≤600 px'te tema çiplerini tek satır yatay kaydırmalı yap; Tema başlığının yanına **"Davetiyeyi görmek için aşağıda isimleri yazın ↓"** küçük ipucu.
11. **COULD** · Kurumsal tam ekran şerit `.dv-pvbar` → "Konelsis Yazılım A.Ş. **&** Yapay Zekâ Zirvesi 2027" (formda "·"), `<title>` "Kurumsal Davetiye Örneği — Ürün Lansmanı Daveti" değişmiyor → kurumsalda ayraç " · ", başlık **"Yapay Zekâ Zirvesi 2027 — Konelsis Yazılım A.Ş."**.
12. **COULD** · Paketler (`#paketler`) sayfanın %60'ında (≈12.600/21.000 px) → form içindeki paket çiplerinin altına tek satır fark özeti koy (paketler bölümündeki ilk 2 maddeden), "karşılaştır" linki kalsın. Tarih/mekân boşken telefonda örnek "08.05.2027 · Defne Bahçe · Urla" görünüyor, placeholder "Örn. Kır Bahçesi" → placeholder'ları temanın kendi örnek değerlerinden doldur ki boş alanın nereden geldiği anlaşılsın.

---

## 2) araclar-wave3

**Gerçek koşular:** pdf-to-word (Türkçe metinli PDF: H1/H2 başlık, paragraf, liste, tablo) → .docx indi, `Heading1/Heading2` doğru, Türkçe harfler ve ₺ sağlam; taranmış PDF'de dürüst uyarı + PDF to JPG yönlendirmesi çok iyi. mp4-to-mp3 (4 sn sinüs + siyah video) → `fx.mp3` 4,05 sn, 44,1 kHz, oynatıcı + "MP3 indir" net. instagram-yazi-tipi "Çağrı Şükür" → 38 stil, kopyala çalışıyor (panoda `𝐂̧𝐚𝐠̆𝐫ı 𝐒̧𝐮̈𝐤𝐮̈𝐫`), düğme "Kopyalandı" + toast. 10 sayfanın hepsinde araç ilk ekranda (dropzone/textarea üstü 286–411 px), hata yok, taşma yok.

| Persona | Puan | Not |
|---|---|---|
| Google'dan gelen mobil ziyaretçi (genel) | **8/10** | Hızlı, dürüst ("cihazından çıkmaz", "düzen birebir korunmaz"), Türkçe temiz. Ekran kenarı sorunları küçük. |
| pdf-to-word | 8/10 | Çalışıyor; liste/tablo tek paragrafa yapışıyor, başarı mesajı kesik. |
| mp4-to-mp3 | 9/10 | Boş/yükleme/başarı durumları örnek gibi. |
| instagram-yazi-tipi | 7/10 | Yazınca ilk sonuç ekran dışında; Türkçe seçim düğmeleri ayırt edilmiyor. |
| word/excel-to-pdf, resim-kirpma, fotograf-birlestirme, ses-kesme, ters-yazi, gif-olusturucu | 8/10 | İlk ekran iyi; dokunmatikte "buraya bırak" dili. |

### Düzeltmeler (etki sırasıyla)

1. **MUST** · `/instagram-yazi-tipi/` metin yazıldıktan sonra → 390x844'te ilk stil kartı ekranın altında kalıyor (Türkçe uyarısı + "Temizle" tek başına bir satır + filtre sekmeleri ≈330 px); ziyaretçi "çalışmadı" sanar → uyarıyı tek satıra indir: **"Türkçe harfler işaretle yazılır (ç → ç). Bozuk görünürse “Düz Türkçe”yi seç."**, "Temizle"yi textarea'nın sağ üstüne al, filtre sekmelerini sonuç listesinin üstünde yatay kaydırmalı tek satır yap.
2. **SHOULD** · `/instagram-yazi-tipi/` `[data-v=mark]` / `[data-v=keep]` → mobilde "Türkçe: işaretli (𝐜̧)" ile "Türkçe: sade (ç)" aynı görünüyor → **"Süslü Türkçe"** / **"Düz Türkçe"**; uyarıya ek: **"ı ve İ çoğu stilde düz kalır."** (kalın stilde `Çağrı`daki ı ince kalıyor, bkz. `t-insta-copied.png`).
3. **SHOULD** · `/pdf-to-word/` `#go` yanındaki durum metni → 390'da "Word dosyası hazır: 6 paragraf, 7,64 KB. İndirme…" kesiliyor; ziyaretçi indirmenin başladığını anlamıyor → durumu düğmenin altına tam genişlik al, metin: **"Word dosyası hazır, indirme başladı. İnmediyse buraya dokun."** ("buraya" = indirme linki).
4. **SHOULD** · `/pdf-to-word/` varsayılan "Paragrafa birleştir" → madde işaretli satırlar birleşiyor: "Depozito: 2 kira bedeli Süre: 1 yıl"; tablo "Ay Tutar Eylül 18.500 ₺" tek satır → `•`, `-`, `1.` ile başlayan satırları ve satır arası boşluğu belirgin satırları ayrı paragraf yap (liste ise Word listesi); tablo satırlarını en azından ayrı paragraf + sekme ile ayır.
5. **SHOULD** · Dokunmatikte dropzone başlıkları (`/gif-olusturucu/` "Resimleri buraya bırak", `/ses-kesme/` "Ses dosyasını buraya bırak", `/resim-kirpma/`, `/fotograf-birlestirme/`, `/pdf-to-word/`) → telefonda sürükle-bırak yok → `@media (hover:none)` ile başlığı **"Resimlerini seç"** / **"Ses dosyanı seç"** / **"PDF dosyanı seç"** yap, düğme kalsın.
6. **SHOULD** · `/pdf-to-word/` "Dönüştürme ayarları" özeti → 390'da "Paragrafa birleştir · H…" kesik, başlık iki satıra bölünüyor → özeti mobilde gizle ya da alt satıra taşı; başlık **"Ayarlar"**.
7. **COULD** · `/ses-kesme/` lead "Şarkıdan 30 saniyelik zil sesi tek dokunuşla." → iPhone'da doğrudan olmuyor (yalnız SSS'de) → **"Şarkıdan 30 saniyelik zil sesi tek dokunuşla (Android'de hemen, iPhone'da GarageBand ile)."**
8. **COULD** · `/instagram-yazi-tipi/` "Kopyalandı" toast'u listenin ortasında kartı örtüyor → toast'u ekranın üstüne al ya da kart düğmesindeki "Kopyalandı" yeterli, toast'u kaldır.
9. **COULD** · `<title>` ayraçları tutarsız: pdf-to-word/word-to-pdf/excel-to-pdf/resim-kirpma/fotograf-birlestirme "–", mp4-to-mp3/ses-kesme/instagram-yazi-tipi/ters-yazi/gif-olusturucu "—" → hepsinde "—".
10. **COULD** · `/mp4-to-mp3/` sonuç kartı → kaynak mono ise "mono" yazıyor ama Stereo seçili kalıyor; çıktı 1 kanal → kaynak mono iken Stereo/Mono seçiciyi gizle veya **"Kaynak mono, çıktı da mono olur"** notu.
