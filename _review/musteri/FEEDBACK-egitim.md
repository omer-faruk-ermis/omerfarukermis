# FEEDBACK — egitim (/egitim/ + 4 program + birebir mentorluk)

Yöntem: 6 sayfa × 390/1440 tam sayfa + kesit (`eg-*`, `egyt-*`, `egai-*`, `egcode-*`, `egoto-*`, `egmen-*`), metin/meta/JSON-LD dökümü, Playwright: "Hangi program bana uygun?" testi (sonuç + WhatsApp metni), YouTube programı ön kayıt formu (WhatsApp URL'si yakalandı). Konsol hatası yok, yatay taşma yok.

Çalışanlar: Test sonucu → "YouTube Kanal Büyütme Programı · Kayıt · ilk dönem 3.900 TL" + WA: `Merhaba Ömer, eğitim sayfasındaki testte bana YouTube Kanal Büyütme Programı (Kayıt) önerildi. Hedefim: kanalımı ya da hesabımı büyütmek. Bilgi almak istiyorum.` Ön kayıt formu → `…ön kayıt yaptırmak istiyorum.\n\nAd: Ayşe\nİletişim: 0532…\nPaket: Canlı dönem\nSeviye: Kanalım yok\nHedefim: …`. İkisi de anlamlı ve hazır.

Genel kanı: Bölüm sitenin en olgun kısmı. Dürüstlük notu ("henüz mezun yok, uydurmak yerine boş bıraktım"), "Senin için değil, eğer" listeleri, 14 gün iade ve "Resmî ya da akredite değildir" açıklaması güven veriyor. Sorunlar fiyat sunumunda ve birkaç vaatte.

## Puanlar
| Persona | Puan | Not |
|---|---|---|
| YouTube kanalı açmak isteyen 30 yaşında memur | 7,5 | "Haftada 4-5 saat", "Çarşamba 20:30", "yüzümü göstermek zorunda mıyım" cevaplı; başlangıç tarihi yok, eğitmenin yüzü yok, "1 milyon" iddiasına link yok. |
| ChatGPT'yi işinde kullanmak isteyen muhasebeci | 7 | Hero'daki "muhasebe asistanı" prompt'u tam ona konuşuyor, veri güvenliği SSS'si var; fatura/kurum adına ödeme belirsiz. |
| Claude Code merak eden, yazılımcı olmayan girişimci | 6,5 | Yöntem inandırıcı; ama "kod bilmeyen biri 6 haftada yayında CRM + araç sitesi" iddialı, ek maliyet rakamı ve Windows/Mac sorusu yok. |
| Awwwards jürisi | 8 | Program başına renk kimliği, video zaman damgası metaforu, harita; mobilde iki sabit buton üst üste. |
| Türkçe editör | 8 | Doğal, sıcak "sen" dili tutarlı; birkaç büyük harf kazası. |
| SEO uzmanı | 8 | Program sayfaları ~2.000 kelime, rehber bölümü + tablo, Course şeması; H1'ler anahtar kelimesiz (title doğru). |

## Düzeltmeler

### MUST
1. **Üstü çizili "Normal fiyat" yanıltıcı indirim sayılır** → Her paket kartında `Normal fiyat ~~4.900 TL~~` (YouTube 4.900/9.900/19.900, Yapay zekâ 3.900/7.900/29.900, Claude Code 5.900/13.900/24.900, Otomasyon 5.900/12.900/34.900). Program hiç bu fiyattan satılmadı; Türkiye'de indirimli satışta "önceki fiyat" son 30 günde gerçekten uygulanan fiyat olmalı ve brief de sahte kıtlık/indirim kurgusunu yasaklıyor. → Üstü çizmeyi kaldır, ileriye dönük yaz: `"İkinci dönemden itibaren 4.900 TL"` (mono, gri, çizgisiz). JSON-LD `Offer`'da da yalnız gerçek fiyat kalsın.
2. **"Hepsinde canlı ders var" + "canlı + kayıt · 3.900 TL'den" yanlış izlenim** → Hub hero "hepsinde canlı ders ve 14 gün koşulsuz iade var", kartlarda `canlı + kayıt` etiketi ile `3.900 TL'den` yan yana; oysa 3.900 TL'lik "Kayıt" paketinde canlı ders yok (canlı = 7.400 TL). Memur 3.900'e canlı ders bekleyerek yazar. → Hero: `"Dört program ve birebir mentorluk: hepsi gerçek bir çıktıyla biter, hepsinde 14 gün koşulsuz iade var. Canlı ders isteyen canlı döneme katılır."` Kartlarda fiyatı iki satır yap: `Kayıt 3.900 TL · Canlı 7.400 TL` (YouTube), `2.900 / 5.900` (Yapay zekâ), `4.400 / 9.900` (Claude Code), `4.400 / 9.400` (Otomasyon). Program hero şeridindeki "İÇERİK 35 ders + 6 canlı" yanına da `"(canlı dersler Canlı dönem paketinde)"`.
3. **Claude Code programında vaat ölçeği** → "Kod bilen de bilmeyen de", "başlangıç dostu", çıktı "Yayında araç sitesi ve CRM", 6 hafta. Kod bilmeyen girişimci bunu "6 haftada şirketime CRM" diye okur; olmazsa iade/itibar sorunu. → Karşılaştırma tablosu ve kart: `"Yayında bir araç sitesi ve giriş yapılan küçük bir CRM (müşteri + teklif ekranı)"`; seviye etiketi `"başlangıç dostu"` → `"kod bilmeyen için zorlayıcı ama mümkün"` ya da `"temel bilgisayar becerisi yeter"`. "Kimin için" listesine: `"Haftada 6-8 saat ayırabilirsin (kod bilmiyorsan ilk iki hafta daha fazla)."`

### SHOULD
4. **Toplam maliyet görünmüyor (Claude Code + Otomasyon)** → SSS "Claude aboneliği gerekiyor mu?" rakam vermiyor. Girişimci "programa 4.400 verdim, sonra ayda ne kadar?" diye soruyor. → Cevaba ekle: `"Kasım 2026 itibarıyla en uygun plan aylık yaklaşık 20 dolar; alan adı yılda birkaç yüz TL, barındırma araç sitesi için ücretsiz (GitHub Pages), CRM için aylık 100-300 TL'lik bir sunucu yeter."` (rakamları güncel fiyata göre doğrula). Otomasyon programında "Araç maliyetleri ne kadar tutar?" cevabında da aylık TL aralığı olsun.
5. **Fatura / kurum adına ödeme belirsiz** → Muhasebeci ve "Ekip paketi 23.900 TL / 5 kişi" alan şirket fatura ister. "Ödemeyi nasıl yapıyorum, taksit var mı?" SSS'sine (gerçek duruma göre): `"Kişisel ya da şirket adına fatura kesilir. Havale/EFT ve kredi kartı; kartta taksit seçeneği ön kayıt görüşmesinde netleşir."` Bu soru Claude Code ve Otomasyon sayfalarının SSS'sinde hiç yok; dört programın SSS'sine de ekle.
6. **Kişisel iddialara kanıt linki** → "Bir videom 1 milyon izlendi, bir başkası 50", "2012'de sıfır takipçiyle 12 bin". Sayfa sahte sosyal kanıt kullanmıyor, bu iyi; ama tek doğrulanabilir kanıt bu iki rakam ve linksiz. → Rakamların yanına ilgili videonun linki: `<a href="https://www.youtube.com/watch?v=…">1 milyon izlenen video ↗</a>`. Link verilemiyorsa rakamı yuvarlak ifadeye çevir: `"bir videom milyonu geçti"`.
7. **Eğitmen görseli monogram ("ÖF.")** → Kurs alıcısı yüz görmek ister; satın alma kararında en etkili güven öğesi. Eğitmen kartına gerçek bir fotoğraf (ekran başında, `width/height`, `loading="lazy"`) ve bir kısa video (YouTube embed, tembel yükleme) ekle: "Bu programı 90 saniyede anlatıyorum".
8. **Başlangıç tarihi belirsiz** → "Tarih ön kayıt yapanlarla birlikte belirlenir." Memur ön kayıt için somut ay ister. → `"İlk dönemin hedefi: Ocak 2027. Kesin tarih en az 2 hafta önce duyurulur."` (gerçek hedefe göre). Bir ay vermek ön kayıt oranını artırır.
9. **Mobilde iki sabit buton çakışıyor** → Program sayfalarında alttaki/üstteki yapışkan "Ön kayıt / bilgi al" şeridi ile WhatsApp balonu aynı anda görünüyor; hero altındaki "İlk dönem ön kayıtları açık · tarih…" satırı balonun altında kalıyor. → Yapışkan CTA görünürken `.wa-float{display:none}`.
10. **Büyük harf kazaları** → `MASAUSTU/YAPAY-ZEKA` (Ü eksik), `İCERİK-HATTİ/` (Ç eksik, İngilizce kural + Türkçe büyütme karışık), `BİREBİR · ONLİNE · 60 DK'DAN` ("ONLİNE"). → Kaynağı doğru yaz: `MASAÜSTÜ/YAPAY-ZEKÂ`, `İÇERİK-HATTI/`, `BİREBİR · ÇEVRİM İÇİ · 60 DK'DAN` (ya da "online" kelimesine `lang="en"`). Yolu dosya adı gibi göstermek istiyorsan küçük harf + `text-transform:none`: `masaustu/yapay-zeka/`.
11. **Ön kayıt formunda paket varsayılanı "Canlı dönem"** → Form "Paket" seçimini önceden canlı döneme ayarlıyor; kullanıcı fark etmeden en pahalı ikinci paketi yazmış oluyor. → Varsayılan `"Henüz karar vermedim"`.
12. **Hub haritası okunmuyor** → "Kesikli çizgiler önerdiğim sırayı gösterir: önce temel, sonra sistem." ama çizgiler YouTube → Otomasyon ve Yapay zekâ → Otomasyon / Claude Code arasında, yön oku yok. → Çizgilere ok ucu (`marker-end`) ve küçük numara (1 → 2) ekle; alt yazı: `"Önce alttakiler (temel), sonra üsttekiler (sistem)."`
13. **H1'ler anahtar kelimesiz** → "Kanalını şansa değil, sisteme bağla." / "Yapay zekâyı sohbet için değil, iş için kullan." / "Kodu yapay zekâ yazsın, kararları sen ver." Güzel sloganlar; anahtar kelimeyi eyebrow'dan H1'e taşı: `<h1><span class="kicker">YouTube kanal büyütme eğitimi</span> Kanalını şansa değil, sisteme bağla.</h1>` (aynı kalıp diğer programlarda: "Yapay zekâ eğitimi", "Claude Code eğitimi", "AI içerik otomasyonu eğitimi").

### COULD
14. "Bir şekilde hep içerik ürettim" (zaman çizelgesi) ve "15 yıldır bir şekilde içerik üretiyorum" → "bir şekilde" iki yerde, gevşek. `"15 yıldır içerik üretiyorum."`
15. Mentorluk "Kodumu ya da videomu benim yerime yapar mısın?" cevabını /yazilim/ ile bağla: "İşin yapılmasını istiyorsan → yazılım hizmetleri", zaten var; davetiye için de aynı yönlendirme (içerik üreticisi düğün davetiyesi isteyebilir) gerekmez, atla.
16. Ekip paketi (23.900 TL / 5 kişi) yalnız Yapay zekâ sayfasında; hub karşılaştırma tablosunda "İşletmeler için: 5 kişilik ekip paketi" satırı pazarlama müdürünü bu sayfaya taşır.
17. Program sayfalarında "Diğer programlar" kartları başlıklarında "4 HAFTA · İLK DÖNEM 2.900 TL'DEN" büyük harf; madde 2'deki iki fiyatlı biçime çevir.
