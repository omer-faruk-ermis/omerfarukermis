# FEEDBACK — anasayfa (/) · yeni "Lab Defteri" tasarımı

(Eski tasarım için yazılan geri bildirim geçersiz; bu dosya yeni sayfayı değerlendiriyor.)

Yöntem: 390/1440 tam sayfa + kesit (`home2-*`), ilk ekran (`home2-390-vp0.png`), Playwright: "Çalıştır" prompt demosu, "Kaydı aç" kartları, iletişim formu (WhatsApp URL'si yakalandı), "Adresi kopyala", dönüşüm (rotate) taraması, iç link kontrolü. Konsol hatası yok, yatay taşma yok.

Çalışanlar: Form → `Merhaba Ömer, ben Mehmet.\nKonu: Özel yazılım / CRM\n\n25 kişilik inşaat firmasıyız…` doğru. "Adresi kopyala" panoya e-postayı yazıyor. "Kaydı aç" kartı yerinde açılıyor. Prompt demosu çıktı akıtıyor.

## Puanlar
| Persona | Puan | Not |
|---|---|---|
| Konya inşaat şirketi sahibi (telefon) | 6 | Ne yaptığı anlaşılıyor; ama "Deney kayıtları", "Bir deney önerin" dili "benim işim deney mi olacak?" dedirtiyor; fiyat yok. |
| Pazarlama müdürü | 6 | Prompt demosu iyi bir "nasıl düşünüyor" kanıtı; ancak anasayfa ile vaka sayfaları birbirini tutmuyor (SMS, video hattı, davetiye). |
| Gelin adayı | 6 | Davetiye satırı ve "Davetiyeleri gör" var; "aynı gün yayında" vaadi davetiye sayfasındaki "48 saatte taslak" ile çelişiyor. |
| Memur / muhasebeci / girişimci (eğitim) | 6 | "15 yıl video" güçlü; eğitim satırı tek cümle, kime/ne kadar belirsiz. |
| Awwwards jürisi | 8 | Defter metaforu özgün, tipografi ve doku güçlü; yamuk sayfa okunurluğu düşürüyor, mobilde vurgu kalemi kelimeyi ortadan kesiyor. |
| Türkçe editör | 7,5 | Doğal ve kısa; birkaç bozuk cümle. |
| SEO uzmanı | 6,5 | 588 kelime, kişi şeması tamam; araçlar hub'ına hiç link yok, deney kartlarının linki boş metinli. |

## Düzeltmeler

### MUST
1. **SMS kartı olmayan özellikleri anlatıyor** → Açılan kayıt: "Java 21, Spring Boot 4, JWT, RabbitMQ, Redis … ölü mektup kuyruğu … idempotency, kullanıcı başına hız sınırı". Vaka sayfası: yığın Java 21 + Spring Boot 4 + JPA + MySQL + Flyway; JWT ve kuyruk "sonraki adımlar, planlı". Bir teknik müdür ikisini açınca güven biter. → Kart özeti: `"SMS gönderimi için referans mimari: numara doğrulama, alıcı bazında durum takibi, değiştirilebilir sağlayıcı katmanı."` Düzenek: `"Java 21, Spring Boot 4, Spring Data JPA, MySQL, Flyway. Sağlayıcı bir arayüzün arkasında; bugün mock, yarın gerçek operatör."` Sonuç: `"Çekirdek çalışıyor. JWT, kuyrukla asenkron gönderim ve teslim raporu webhook'u planlı. Müşteri işi değil, referans mimari."` Ya da önce kodu güncelle, sonra iki sayfayı birlikte değiştir.
2. **Video hattı kartı ile vaka sayfası iki farklı sistem anlatıyor** → Anasayfa: "Uzun videodan dikey kısa video çıkaran … Transkript, anlamlı an seçimi". Vaka: "Senaryodan dikey videoya … senaryo → seslendirme (TTS) → görsel → Remotion". → Gerçekte ikisi de varsa vaka sayfasına "İki giriş: senaryodan sıfırdan üretim ya da uzun videodan an seçimi" bölümü ekle ve kartı `"Senaryodan ya da uzun videodan dikey kısa video üreten hat: seslendirme, altyazı, Remotion render."` yap. Yalnız biri varsa diğerini sil.
3. **Davetiye vaadi çelişkili** → Anasayfa: "Matbaa beklemeden aynı gün yayında." /davetiye/: "48 saatte taslak … 24 saatlik ekspres". → `"Linkle paylaşılan davetiye: konum, geri sayım, katılım bildirimi, müzik. 48 saatte taslak, matbaa beklemek yok."` (Not: davetiye vaka sayfası hâlâ "LCV formu henüz yok" diyor; yazilim feedback'inde.)
4. **Prompt demosu gizli müşteriyi ele veriyor ve vaka sayfasıyla çelişiyor** → Çıktı "[gizli]-3 … [gizli]-1 … Diğer 6 [gizli]" diyor; CRM vakası müşteriyi "Bir B2B şirket (gizli)" diye saklıyor. Sektörü ([gizli] [gizli]) ve tesis kodlarını göstermek gizliliği zayıflatır. Ayrıca not kâğıdı "Bu çıktıyı her sabah CRM'deki rapor ekranı alıyor. Okuyan kişi 20 sayfa yerine 4 satır görüyor." diyor; vaka sayfası "AI servisi aşamalı açılıyor" ve "Rakamsal kazanç vermiyorum" diyor. → Örneği sektörü belli olmayan bir veriye çevir ("şantiye", "şube", "hat 3"), ya da Ömer'in onayıyla vaka sayfasına da sektörü yaz. Not kâğıdı: `"Bu tür bir istemi CRM'deki rapor ekranı çağırıyor; sonuç insan onayından geçiyor."` "20 sayfa yerine 4 satır" kalacaksa vaka sayfasındaki "rakam vermiyorum" cümlesini kaldır; ikisi birlikte duramaz.
5. **Müşteriye "deney" dili** → İletişim başlığı "Bir deney önerin", proje başlığı "Deney kayıtları", "Hipotez/Düzenek/Sonuç". Tasarım dili güzel, ama para ödeyecek bir işletme sahibi işinin deney olmasını istemez. Metafor eyebrow'da kalsın, başlık iş dilinde olsun: H2 `"Bir iş önerin"` (eyebrow `s. 7 · yeni kayıt`), H2 `"Kurduğum sistemler"` (eyebrow `Deney kayıtları · s. 3–4`). Kart etiketleri "DENEY-014" kalabilir.

### SHOULD
6. **"Web siteleri" gri ışık (iş almıyor) ↔ /yazilim/ landing paketi 25.000 TL'den satılıyor** → Ya satırı yeşil yap ve `"Yazılım sayfası"` linki ver (`/yazilim/#paketler`), ya da /yazilim/'deki landing paketini kaldır. Şu an "talebe göre" + "WhatsApp'tan sor" ile paket kartı çelişiyor.
7. **Fiyat ipucu yok** → Her "Düzenek" satırının mono alt satırına başlangıç fiyatı: Özel yazılım `120.000 TL'den`, Yapay zekâ `60.000 TL'den`, Davetiye `990 TL'den` (davetiye sayfasındaki rakam), Eğitim (eğitim sayfalarındaki en düşük fiyat). Rakamlar kaynak sayfalarla birebir aynı olmalı.
8. **Yamuk kâğıt okunurluğu ve form kullanılabilirliği** → Tüm `main` sayfası (ve kartlar ±0,4°, not kâğıdı 3°) döndürülmüş; 1440'ta satırlar eğik okunuyor, form alanları ve "WhatsApp ile gönder" butonu da eğik, metin yumuşuyor. → Sayfa gövdesinin dönüşünü 0'a al; eğikliği yalnız dekoratif öğelerde (not kâğıdı, bant, kart gölgesi) bırak. Form panelinde kesinlikle `transform:none`.
9. **Mobilde vurgu kalemi kelimeyi kesiyor** → 390px'te yeşil vurgu "ne" kelimesinin ortasından başlıyor, "veri|yorum"da bitiyor (piksel konumlu arka plan). → Vurguyu `<mark>` + `box-decoration-break:clone; -webkit-box-decoration-break:clone; background:linear-gradient(transparent 35%, var(--accent) 35% 85%, transparent 85%)` ile metne bağla.
10. **Araçlar sitesine link yok** (header, gövde, footer'da `/araclar/` yok; "Ücretsiz araçlar sitesi" kartı vaka sayfasına gidiyor) → Footer "Projeler" sütununa `Ücretsiz araçlar → /araclar/` ekle; DENEY-019 sonucuna `"Yayında: <a href='/araclar/'>45 araç</a>."`
11. **Deney kartı linkleri boş metinli** (`<a href="/yazilim/projeler/…"></a>` erişilebilir adı yok; SEO'da anlamsız çapa) → `aria-label="Vaka çalışması: Şirket içi CRM ve yanındaki yapay zekâ servisi"` ve açılan kaydın sonuna görünür link: `"Vaka çalışmasını oku →"`.
12. **"Kaydı aç (kapat)" etiketi** → açıkken `"Kaydı kapat"`, kapalıyken `"Kaydı aç"`; `aria-expanded` güncellensin.
13. **"Şirketlere CRM ve yapay zekâ servisleri geliştiriyorum"** (çoğul; tek müşteri vakası var) → `"Bir B2B şirketin CRM'ini ve yapay zekâ servisini geliştirdim; aynısını işletmeler için kuruyorum."`
14. **Yöntem adımlarında görüşme/teklif yok** → Konya patronu "ilk görüşme ücretli mi?" diye soruyor. Adım 1: `"Dinlerim — 30 dakikalık ücretsiz görüşmede işin bugün nasıl yürüdüğünü öğrenirim."` Adım 2'den önce ya da içinde: `"Yazılı teklif, sabit fiyat."`
15. **Türkçe** → Form notu "Not, mesaj olarak hazırlanır; göndermeden önce görürsünüz." → `"Notunuz WhatsApp mesajı olarak hazırlanır; göndermeden önce görürsünüz."` · "15 yıldır içerik üretiyor" (3. tekil, kendi sayfasında) → `"15 yıldır içerik üretiyorum"` ya da eyebrow biçiminde `"15 yıl içerik"`.

### COULD
16. Header'daki canlı saat "Ankara · 01:28" gece saatinde "şu an uyuyor" hissi veriyor; ya kaldır ya yanına `"genelde aynı gün dönüş"`.
17. Meta description hâlâ eski (143 kr.) ve araçları anmıyor → `"Ankara'da yazılımcı. Özel yazılım, CRM ve yapay zekâ entegrasyonu, dijital davetiye, eğitimler ve ücretsiz online araçlar. 15 yıldır içerik üretiyorum."`
18. Ömer'in gerçek fotoğrafı yok; defter metaforuna uygun "zımbalı polaroid" olarak hero'ya bir fotoğraf güveni belirgin artırır.
19. Menüde "Dijital Davetiye" Title Case → `"Dijital davetiye"`.
