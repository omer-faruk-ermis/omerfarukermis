# FEEDBACK — davetiye (/davetiye/, /davetiye/ornekler/, 9 örnek)

Yöntem: /davetiye/ ve /ornekler/ 390/1440 tam sayfa + kesit (`dv-*`, `dvorn-*`), 8 örneğin `?ac=1` ilk ekranı + tam sayfası (`dvd-<slug>-vp/full.png`), Botanik'te gerçek açılış akışı (`dvd-botanik-open0/1/2.png`, mühüre dokunma → içerik ~1,7 sn), Dilek & Ömer gerçek davetiyesinde "AÇ" akışı ve etkinlik sonrası görünüm, Playwright ile LCV formu ve başvuru formu (WhatsApp metinleri yakalandı). Yatay taşma yok, konsol hatası yok (yalnız YouTube müzik gömmesinin takip istekleri). Örneklerdeki tarih–gün eşleşmeleri doğru (8 Mayıs 2027 Cmt, 12.06.2027 Cmt, 02 Temmuz 2027 Cuma, 29 Ağustos 2027 Pazar).

Yakalanan mesajlar:
- Başvuru formu → `Merhaba Ömer, dijital davetiye başvurusu:\n\nİsimler: Dilan & Emre\nEtkinlik: Düğün\nTarih: 12 Haziran 2027 Cumartesi, saat 19:00\nMekân: Kır Bahçesi, Konya\nPaket: Standart (1.790 ₺)\nTema: Fark etmez, siz önerin\n\nFotoğrafları bu mesajın ardından gönderiyorum.` Çok iyi: tarih Türkçe ve günüyle yazılıyor.
- Örnek LCV (Botanik) → `Merhaba, Zeynep & Mert Düğünü için katılım bildirimim:\n\nİsim: Ayşe Teyze\nDurum: Geliyorum\nKişi sayısı: 2\nMenü: Fark etmez\n\n(Örnek davetiyeden gönderildi: Botanik)`. Ömer'in numarasına gidiyor (aşağıda madde 4).

## Puanlar
| Persona | Puan | Not |
|---|---|---|
| 27 yaşında gelin adayı (Instagram → telefon) | 8 | Fiyat net, "beğenmezseniz ödeme yok" ve "Kendi düğünümüz" hikâyesi güven veriyor; Temel paketin müzik/fotoğraf içeriği belirsiz. |
| Annesi ("basılı kadar klas mı?") | 7 | Botanik, Gece Mavisi, Klasik Mühür gerçekten şık; açılışta yaprak dalları yazının üstüne biniyor, "LCV" ve koyu, teknoloji görünümlü satış sayfası annenin dilinden biraz uzak. |
| Kına organizatörü | 6 | Kına teması güzel; toplu/beyaz etiket için fiyat çıpası yok, yalnız "Teklif iste". |
| Awwwards jürisi | 8,5 | Örnekler tema başına gerçekten farklı (perde, yüzük kutusu, saray kapısı), mobil öncelikli; birkaç üst üste binme. |
| Türkçe editör | 8 | Sıcak, doğal; birkaç satır kırılması ve "tıklayın/dokunun" tutarsızlığı. |
| SEO uzmanı | 8 | Landing 1.590 kelime, rehber + karşılaştırma tablosu, SSS; galeri 407 kelime, iç linkler iyi. |

## Düzeltmeler

### MUST
1. **Gerçek davetiyede "Bu bir örnek davetiyedir" şeridi** → /davetiye/ornekler/dilek-omer/ landing'de "GERÇEK DAVETİYE · Kendi düğünümüz için yaptığımız davetiye" diye sunuluyor ama sayfanın altında "Bu bir örnek davetiyedir" şeridi çıkıyor. Gelinin aklına "gerçek mi değil mi?" sorusu gelir. → Bu sayfanın `#davet` yapılandırmasına `"barTitle":"Gerçek davetiye","barSub":"Temmuz 2026'da kendi düğünümüzde kullandık"` ekle ve `demo.js`'de `<b>` metnini `C.barTitle || "Bu bir örnek davetiyedir"` yap.
2. **Paket içerikleri birbiriyle çelişiyor** →
   - Temel (990 ₺) listesinde "Müzik ve fotoğraf galerisi" var; Standart'ta "Kendi şarkınızla müzik" ve "15 fotoğraflık galeri" ek özellik olarak yazıyor; SSS "Standart ve Premium pakette istediğiniz şarkıyı YouTube bağlantısıyla ekliyorum" diyor. Gelin "990'da şarkımız olacak mı, kaç fotoğraf?" diye soracak. → Temel satırını `"Temanın hazır müziği ve 5 fotoğraflık galeri"` yap.
   - Standart'ın farkı olarak "Yayından sonra küçük düzeltmeler ücretsiz" yazıyor; SSS ise "küçük değişiklikleri paket revizyon hakkından düşmeden ücretsiz yapıyorum" diyerek bunu tüm paketlere veriyor. → Ya SSS'ye `"Standart ve Premium'da"` ekle ya da bu satırı Standart'tan kaldırıp tüm paketlerin ortak güvencesi olarak fiyat tablosunun altına yaz: `"Saat, salon ya da yazım hatası değişiklikleri her pakette ücretsiz; link değişmez."`
3. **Yazılım vakası artık yanlış** → /yazilim/projeler/dijital-davetiye-platformu/ "LCV formu henüz yok" diyor; bu sayfa her pakette LCV satıyor. (Ayrıntı FEEDBACK-yazilim.md madde 7.) Anasayfa "aynı gün yayında" diyor, burası "48 saatte taslak" (FEEDBACK-anasayfa.md madde 3).

### SHOULD
4. **Örnek LCV formu Ömer'e mesaj attırıyor** → Gelin örneği denerken "WhatsApp ile gönder"e basınca Ömer'in numarasına "Ayşe Teyze geliyorum" mesajı hazırlanıyor; çoğu kişi ya utanıp kapatır ya da yanlışlıkla gönderir. → Örnek modunda WhatsApp'ı açma, mesajı gösteren küçük bir pencere aç: başlık `"Gerçek davetiyede bu mesaj size gelir"`, altında mesaj metni, iki buton: `"Anladım"` ve `"Bu temayı istiyorum"` (WA). Gerçek davetiyede bugünkü davranış kalsın.
5. **Açılış ekranlarında okunurluk (anne testi)** → Botanik açılışında yaprak dalı "DAVETLİSİNİZ" satırının ve "8 Mayıs 2027 · Urla" tarihinin üstünden geçiyor; "Müzikle aç · mühüre dokunun" yazısı yaprakların üstünde okunmuyor. → Dekoratif dalı metin bloğunun arkasına `z-index` ile al ya da metne `background: radial-gradient(var(--paper) 60%, transparent)` halesi ver; dal görselini sağ kenara 40px kaydır.
6. **"Müziği kapat" düğmesi içeriğin üstüne biniyor** (Botanik, kaydırırken üst sağda metin satırlarını kesiyor) → Düğmeyi küçük yuvarlak ikon (44×44, `aria-label="Müziği kapat"`) yap; metin etiketi yalnız ilk 3 saniye görünsün.
7. **Örneklerde müzik kalitesi** → `demo.js` örneklerde "tarayıcıda üretilen telifsiz melodi" kullanıyor. Gelin müziği deneyip davetiye kalitesini buna göre değerlendirecek; sentez melodi ucuz duyulabilir. → Her örneğe gerçek bir telifsiz kayıt (ör. YouTube Ses Kitaplığı'ndan, YouTube gömmesiyle, Dilek & Ömer'deki gibi) koy; kına temasında gerçek bir hicaz enstrümantal.
8. **Kendi şarkınız: telif açıklaması** → SSS "istediğiniz şarkıyı YouTube bağlantısıyla ekliyorum" doğru yöntem; landing'deki "Kendi şarkınız. Zarf açılınca başlar" kartına da yaz ki "MP3'ümü gönderirim" diyen olmasın: `"Kendi şarkınız, YouTube üzerinden. Zarf açılınca başlar, tek dokunuşla kapanır."`
9. **Kına organizatörü / toplu iş için fiyat çıpası yok** → "Kurumsal ve toplu davetiye" bloğunda yalnız "Teklif iste". → `"Organizasyon firmaları için 5 davetiyeden itibaren adet başı indirim; kendi logonuzla (beyaz etiket) yayın. Örnek: 10 davetiye Temel tema ile 7.900 ₺'den."` (rakamı Ömer belirlesin, ama bir rakam olsun).
10. **Kına örneğinde satır kırılması** → "Merve" büyük, alt satır "'nin Kına Gecesi" kesme işaretiyle başlıyor; Türkçe editör bunu hata sayar. → Adı ve eki birlikte yaz: büyük satır `Merve'nin`, alt satır `Kına Gecesi`.
11. **"tıklayın" / "dokunun" tutarsızlığı** → Dilek & Ömer: "Lütfen davetiyeyi açmak için mühüre tıklayın"; diğer örnekler "dokunun". Misafirlerin neredeyse tamamı telefondan açacak. → `"Davetiyeyi açmak için mühüre dokunun"`.
12. **Davetiye adresi bir erkek ismi taşıyor** → Alan adı almayanlar için davetiye `omerfarukermis.com/...` altında yayınlanıyor; anne-baba "bu kimin sitesi?" diye sorabilir, misafir de yabancı bir isim görünce tereddüt eder (sahte davetiye dolandırıcılığından bahseden sayfa için önemli). → Nötr bir alt alan adı ya da kısa domain: `davet.omerfarukermis.com/dilan-emre` gibi; mümkünse ayrı kısa bir marka alanı. SSS cevabına örnek adresi yaz.
13. **LCV kısaltması** → Genç çift bilir; anne ve yaşlı misafir için ilk geçtiği yerde aç: `"LCV (Lütfen cevap veriniz) formu"`. Örneklerdeki LCV bölüm başlıkları zaten "Bize haber verir misiniz?" gibi doğal; landing'deki özellik kartı da: `"Katılım bildirimi (LCV), WhatsApp ile"`.
14. **Mobil hero eyebrow** → "DÜĞÜN · NİŞAN · KINA · SÜNNET · DOĞUM" / "GÜNÜ" diye kırılıyor. → Mobilde `"DÜĞÜN · NİŞAN · KINA · SÜNNET"` (doğum günü sayfada zaten var) ya da `white-space:nowrap` + daha küçük harf aralığı.
15. **Ödeme yalnız havale/EFT** → Gelin için sorun değil ama "kartla ödeyebilir miyim?" sorusu gelecek; SSS'ye bir satır: `"Şu an havale/EFT ile çalışıyorum; ödeme taslağı onayladıktan sonra."` (zaten var) + kart seçeneği varsa ekle.
16. **Galeri sayfası** → Filtre çipleri iyi; "Kurumsal Lansman" kartında etiket satırı boş görünüyor (metin dökümünde açıklama yok). Kartın açıklama ve etiketlerini doldur: `"Lansman, bayi toplantısı, gala. Kayıt formu, ajanda, konuşmacılar."`

### COULD
17. Satış sayfası koyu grafit zeminde (marka sayfası kuralı). Davetiye kitlesi için sıcak "kâğıt" zemin (`data-default-theme="light"` ya da bölüme özel krem arka plan) daha düğün hissi verir; örneklerin kendisi zaten açık renkli.
18. Nişan örneğindeki stok fotoğraf yabancı bir çift; Türk aile kitlesi için daha yerel görünen bir Unsplash fotoğrafı ya da illüstrasyon.
19. Dilek & Ömer davetiyesinde düğün 17:00, kına 21:00 aynı gün görünüyor; gerçekse kalsın, değilse kına satırını düzelt (dikkatli okuyan sorar).
20. Karşılaştırma tablosundaki basılı davetiye aralığı (1.000–7.000 ₺) için kaynak notu iyi; "Kasım 2026" ibaresi yıl değişince güncellenmeli.
