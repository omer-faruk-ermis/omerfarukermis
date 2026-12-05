# Eğitim satış hunisi — araştırma notları (Kasım 2026)

Kısa araştırma (~15 dk, web araması). Amaç: sayfa yapısı, fiyat aralığı, yasal çerçeve.

## 1. Global örnekler: ne satılıyor, kaça

| Ürün | Format | Fiyat | Not |
|---|---|---|---|
| AI Hero "Claude Code for Real Engineers" | 2 hafta canlı kohort, 6 office hour | $795 | Kıdemli geliştiriciye hitap |
| "Build with Claude Code" (buildwithcc) | 4 hafta kohort | $450 (erken kayıt kodu ile) | Erken kayıt tarihi açık yazılmış (gerçek aciliyet) |
| Agentic AI with Pete | kohort | $795 "founders' rate" | "İlk dönem fiyatı" mantığının aynısı |
| Camp Claude Foundations | kohort, 30 kişi sınırı | $97'den | Kontenjan sınırı teklif özelliği olarak |
| Kurumsal "Claude Code: Developer Productivity" | 2 gün | $3.500/kişi | Kurumsal üst sınır |
| Udemy Claude Code kursları | kayıt | $15 (indirimde) / $85-100 liste | Alt sınır: kayıtlı içerik ucuz |
| Faceless YouTube / AI video kursları (Selar, Nas, Udemy) | kayıt | $7-100 | Pazar dolu ve ucuz; çoğu "pasif gelir" vaadi, güven düşük |
| Kohort programlar genel | canlı + topluluk + hesap verebilirlik | $1.000-5.000 | Fungies 2026 rehberi |

Çıkarım: kayıtlı içerik ucuzladı (Udemy, ücretsiz Anthropic Academy "Claude Code in Action" ~3 saat). Para **canlı geri bildirim, gerçek proje ve eğitmenin kendi sistemi** için ödeniyor. Bu yüzden her programda 3 kademe: kayıt (giriş), canlı dönem (ana ürün), birebir/kurulum (üst).

## 2. Türkiye fiyat seviyesi

- Kesin bir "YouTube büyütme eğitimi TL fiyatı" listesi bulunamadı; pazar Udemy indirimleri ve bireysel eğitmenlerin WhatsApp'tan sattığı paketlerden oluşuyor.
- Bir meslek odası yapay zekâ eğitimi: 21 saat online, 6.300 TL + KDV (2026). Bu, "kurumsal/mesleki AI eğitimi" için referans.
- Udemy Türkiye için bölgesel fiyat ayarı var (enflasyon nedeniyle), indirimde birkaç yüz TL.
- Global kohortlar ($450-800) TL'ye çevrilince 20-35 bin TL'ye denk geliyor; Türkiye'de alım gücü için bunun ~%30-40'ı makul.

Seçilen fiyatlar (ilk dönem / normal):

| Program | Kayıt | Canlı dönem | Üst paket |
|---|---|---|---|
| YouTube Kanal Büyütme | 3.900 / 4.900 | 7.400 / 9.900 | Birebir eşlik 15.900 / 19.900 |
| Yapay Zekâ ile Verimlilik | 2.900 / 3.900 | 5.900 / 7.900 | Ekip (5 kişi) 23.900 / 29.900 |
| Claude Code ile Yazılım | 4.400 / 5.900 | 9.900 / 13.900 | Canlı + birebir kod incelemesi 19.900 / 24.900 |
| AI İçerik Otomasyonu | 4.400 / 5.900 | 9.400 / 12.900 | Kurulum dahil 27.900 / 34.900 |
| Birebir mentorluk | 60 dk 2.500 | 3 seans 6.500 | Aylık eşlik 11.900/ay |

"İlk dönem" fiyatı gerçek bir gerekçeye dayanıyor (program ilk kez açılıyor, yorum/sonuç henüz yok). Tarih ya da "son X kontenjan" uydurulmadı.

## 3. Dönüşen satış sayfası yapısı (2026 rehberlerinin ortak noktası)

1. Sonuç odaklı başlık + somut vaat (Schoolmaker, Learnybox)
2. Problem → çözüm çerçevesi ("şu an / program sonunda")
3. Kimin için / kimin için değil (itirazları baştan cevaplar, yanlış alıcıyı eler → iade azalır)
4. Modül modül müfredat, ders sayısı ve süre (taranabilir, akordeon)
5. Ne inşa edeceksin: somut proje / çıktı listesi
6. Format: canlı + kayıt, topluluk, ödev. Kohortta başlangıç tarihi, canlı kısım, küçük grup, kayıt kapanışı vurgulanır (Framer)
7. Eğitmen: gerçek kanıt (yoksa olanı: kendi sistemleri, geçmişi)
8. Fiyat kademeleri (ortadaki önerilen)
9. Garanti (risk tersine çevirme)
10. SSS
11. Tekrarlanan CTA + mobilde yapışkan CTA (trafiğin %60+'ı mobil — Learnybox)

Notlar:
- Teachery: sahte aciliyet güveni öldürür; gerçek aciliyet (tarihli dönem başlangıcı) dönüşümü %30-40 artırabilir. → Biz yalnız "ilk dönem fiyatı" ve "canlı grup en fazla 20 kişi" (teklif özelliği) kullanıyoruz.
- Kohort CTA'sı "Ön kayıt / bilgi al" — ödeme sayfası yok, satış WhatsApp görüşmesinde kapanıyor. Türkiye'de bu kanal en hızlı dönüşen kanal.
- Sayfa dönüşüm kıyasları %2-15 arası, kaynaklar satıcı kaynaklı; kendi verimizle doğrulanmalı (GA4 `generate_lead` olayı zaten core.js'te).

## 4. Yasal çerçeve (Türkiye)

- Mesafeli sözleşmelerde 14 gün cayma hakkı var (6502 sayılı Kanun m.48, Mesafeli Sözleşmeler Yönetmeliği). Hizmette süre sözleşme tarihinden başlar.
- Anında ifa edilen dijital içerik / tüketicinin onayıyla başlayan hizmette istisna tartışmalı; tüketici örgütleri "materyal açılınca hak düşüyor" uygulamasını eleştiriyor.
- Karar: Sayfalarda istisnaya yaslanmıyoruz. **Koşulsuz 14 gün iade** veriyoruz (kayıtlar açılmış olsa da). Bu hem güven unsuru hem yasal riski sıfırlıyor. Uydurma yorum, öğrenci sayısı, puan yok (Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği).
- Belge: "katılım belgesi" denildi, akreditasyon iması yok.

## 5. Konumlandırma (kişinin gerçek sesi)

- "Yazılımcıyım. Yapay zekâyla iş yapmanın pratik tarafını anlatıyorum."
- Gerçek, kullanılabilir kanıtlar: 15 yıl içerik; 2012'de ilk viral denemesi (sıfır takipçiyle sabaha 12 bin izlenme); bir videosu 1 milyon, bir başkası 50 izlendi; videolarını tek çekimde çekiyor; şirket içi CRM ve yapay zekâ servisi geliştiriyor; kodu yapay zekâya yazdırıp yöneten "operatör yazılımcı"; kendi kanalları için senaryodan paylaşıma AI video hattı; bu site.
- Ton: 1. tekil, kısa cümle, rakamlı, hafif espri; "yolculuk, hayalinizdeki, dijital dünyada" yok.

## Kaynaklar
- https://schoolmaker.com/blog/course-sales-page
- https://www.teachery.co/blog/sales-page-for-online-course
- https://learnybox.com/blog/how-to-create-sales-page-for-online-courses/
- https://framerwebsites.com/blog/online-course-website-design
- https://fungies.io/how-to-sell-online-courses.md
- https://www.aibuilderclub.com/blog/best-claude-code-courses-2026
- https://buildwithcc.vercel.app/paid
- https://camp-claude.github.io/cohort
- https://claudereadiness.pages.dev/training-courses/claude-code-developer-productivity/
- https://ai.surgem.org.tr/Static/yapay_zeka_egitim_brosu%cc%88r_.pdf
- https://community.udemy.com/t5/Community-News/Upcoming-pricing-adjustments-for-the-Turkish-market/ba-p/94056
- https://hukukcularevi.com/14-gunluk-cayma-hakki-mesafeli-sozlesme-tks-48/
- https://hukukcularevi.com/mesafeli-sozlesme-cayma-hakki-istisnalari/
