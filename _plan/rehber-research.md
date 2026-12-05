# Rehber (blog) — konu ve anahtar kelime araştırması

Hazırlanma: 6 Kasım 2026 · Amaç: araçlara ve ücretli tekliflere (eğitim, dijital davetiye, yazılım) akan pasif Google trafiği.

## Yöntem ve sınırlar
- WebSearch ABD tabanlı; Türkiye için hacim verisi (Keyword Planner/Semrush) açık kaynakta yok. Aşağıdaki hacimler, `tools-research.md`'deki tahmin yöntemiyle aynı mantıkta **büyüklük sırası tahminidir**. Yayından 4-6 hafta sonra Search Console ile doğrula.
- Seçim ölçütü: (tahmini hacim) × (niyet netliği: "nasıl yapılır / ne kadar / örnek") × (sitedeki bir araca ya da teklife doğal geçiş) × (yeni bir sitenin ilk sayfaya girebilme ihtimali).
- Rehber konuları araç sayfalarının ana kelimeleriyle **çakışmamalı** (kanibalizasyon). Araç sayfası "kdv hesaplama"yı hedefler; rehber "kdv dahil fiyat nasıl hesaplanır" sorusunu hedefler ve araca link verir.

## Doğrulanan güncel bilgiler (6 Kasım 2026)
| Konu | Bilgi | Kaynak |
|---|---|---|
| Kira artış üst sınırı | Kasım 2026 yenilemeleri: %31,23 (Ekim 2026 TÜFE 12 aylık ort.) · Ekim: %31,49 · Eylül: %31,79 | teklifimgelsin.com/blog/kira-artis-orani (3 Kasım TÜİK bülteni), sitedeki `tr-params-2026.js` ile aynı. TÜİK'ten teyit edilmeli |
| Asgari ücret 2026 | Brüt 33.030 TL, net 28.075,50 TL, işveren maliyeti 40.874,63 TL; Temmuz'da ara zam yok | tools-research.md §3.1 |
| Kıdem tavanı | 01.01-30.06.2026: 64.948,77 TL · 01.07-31.12.2026: 73.729,87 TL | tools-research.md §3.7 |
| Gelir vergisi dilimleri 2026 (ücret) | 190.000 / 400.000 / 1.500.000 / 5.300.000 TL; %15-20-27-35-40 | tools-research.md §3.3 |
| KDV | %1, %10, %20 (10.07.2023'ten beri değişmedi) | tools-research.md §3.11 |
| YouTube Partner Programı | 500 abone + son 90 günde 3 yükleme + 3.000 saat (365 gün) ya da 3 milyon Shorts izlenmesi (90 gün) → hayran desteği/alışveriş. Reklam geliri: 1.000 abone + 4.000 saat ya da 10 milyon Shorts izlenmesi. **1 Şubat 2027'den itibaren** reklam geliri eşiği 8.000 saat ya da 20 milyon Shorts izlenmesi (10 Ağustos 2026 duyurusu) | air.io, vidiq.com, ppc.land (üçüncü taraf; YouTube Yardım'dan teyit) |
| Shorts süresi | 15 Ekim 2024'ten beri 3 dakikaya kadar; telifli müzik içeren Shorts'ta sınır 60 sn olabilir | async.com, blitzcutai.com |
| Claude Code | Ücretsiz planda yok; Pro (aylık 20 $), Max (100 $ / 200 $) ya da API ile. Önerilen kurulum yerel yükleyici; npm (`@anthropic-ai/claude-code`, Node 18+) hâlâ çalışıyor | findskill.ai, superblocks.com (üçüncü taraf) |
| Instagram çekilişi ve izin | Milli Piyango İdaresi yönetmeliğine göre her çekiliş izin gerektirmez; ödül değeri ve dağıtım biçimine göre izin şartı doğabilir; izinsiz çekiliş idari para cezası riski taşır | isbank.com.tr blog, hukukihaber.net |
| e-Devlet yükleme sınırı | Tek bir resmî sınır yok; her kurum formu kendi sınırını yazar (sık görülen: 1, 2, 5, 10 MB). UYAP: dosya başı 30 MB | kazimceylan.av.tr, form metinleri |

## Seçilen konular (17)

| # | Slug | Hedef sorgu (ana) | İkincil sorgular | Hacim (tahmin) | Niyet | Yönlendirdiği yer |
|---|---|---|---|---|---|---|
| 1 | /rehber/e-devlet-pdf-boyutu-kucultme/ | e-devlete yüklemek için pdf boyutu küçültme | pdf boyutu küçültme telefonda, pdf mb düşürme, e-devlet dosya boyutu çok büyük | 5K-15K | Sorun çözme | /pdf-sikistirma/, /resim-kucultme/, /jpg-to-pdf/ |
| 2 | /rehber/iphone-fotografi-jpg-yapma/ | iphone fotoğrafı jpg yapma | heic dosyası nasıl açılır, iphone fotoğraf formatı değiştirme, heic jpg windows | 10K-25K | Sorun çözme | /heic-to-jpg/ |
| 3 | /rehber/birden-fazla-fotografi-tek-pdf-yapma/ | birden fazla fotoğrafı tek pdf yapma | telefonda fotoğrafı pdf yapma, resimleri pdf yapma iphone/android | 10K-30K | Nasıl yapılır | /jpg-to-pdf/, /pdf-birlestirme/ |
| 4 | /rehber/instagram-cekilisi-nasil-yapilir/ | instagram çekilişi nasıl yapılır | instagram çekiliş yapma sitesi, yorumlardan çekiliş, çekiliş kuralları | 10K-30K | Nasıl yapılır | /kura-cekme/, /cark-cevir/ |
| 5 | /rehber/asgari-ucret-2026-net-ne-kadar/ | 2026 asgari ücret net ne kadar | asgari ücret brüt 2026, asgari ücret işveren maliyeti 2026, asgari ücret kesintileri | 100K+ (Ocak zirve) | Bilgi | /brut-net-maas-hesaplama/ |
| 6 | /rehber/brutten-nete-maas-hesaplama/ | brütten nete maaş hesaplama nasıl yapılır | brüt maaştan kesintiler, net maaş neden düşer, kümülatif vergi matrahı | 5K-15K | Nasıl yapılır | /brut-net-maas-hesaplama/ |
| 7 | /rehber/kidem-tazminati-nasil-hesaplanir/ | kıdem tazminatı nasıl hesaplanır 2026 | kıdem tazminatı şartları, giydirilmiş brüt ücret, istifada kıdem tazminatı | 20K-50K | Nasıl yapılır | /kidem-tazminati-hesaplama/, /ihbar-tazminati-hesaplama/ |
| 8 | /rehber/kira-artis-orani-nasil-hesaplanir/ | kira artış oranı 2026 nasıl hesaplanır | kasım 2026 kira artış oranı, kira zammı hesaplama, %25 sınırı kalktı mı | 30K-80K (her ayın 3'ü) | Nasıl yapılır | /kira-artis-hesaplama/ |
| 9 | /rehber/kdv-dahil-fiyat-nasil-hesaplanir/ | kdv dahil fiyat nasıl hesaplanır | kdv hariç fiyat bulma, tersten kdv hesaplama, %20 kdv nasıl hesaplanır | 10K-30K | Nasıl yapılır | /kdv-hesaplama/, /yuzde-hesaplama/ |
| 10 | /rehber/dugun-davetiyesi-sozleri/ | düğün davetiyesi sözleri | davetiye metinleri, davetiye yazıları, kısa davetiye sözleri, dini/modern davetiye sözleri | 30K-60K | Örnek arama | /davetiye/ |
| 11 | /rehber/kina-gecesi-davetiye-sozleri/ | kına gecesi davetiye sözleri | kına davetiyesi yazısı, kına gecesi mesajları | 5K-15K | Örnek arama | /davetiye/, /davetiye/ornekler/kina-gecesi/ |
| 12 | /rehber/nisan-davetiyesi-sozleri/ | nişan davetiyesi sözleri | söz davetiyesi, nişan davet mesajı, nişan davetiye yazısı | 5K-15K | Örnek arama | /davetiye/, /davetiye/ornekler/nisan/ |
| 13 | /rehber/dijital-davetiye-nasil-hazirlanir/ | dijital davetiye nasıl hazırlanır | online davetiye yapma, whatsapp davetiye linki, karekodlu davetiye | 5K-15K | Nasıl yapılır / ticari | /davetiye/, /qr-kod-olusturucu/ |
| 14 | /rehber/chatgpt-ile-excel-formulu-yazdirma/ | chatgpt ile excel formülü yazdırma | yapay zeka ile excel, düşeyara chatgpt, excel formül oluşturucu | 2K-8K | Nasıl yapılır | /egitim/yapay-zeka-egitimi/ |
| 15 | /rehber/claude-code-nedir/ | claude code nedir nasıl kullanılır | claude code kurulumu, claude code türkçe, claude code fiyat | 2K-8K (hızlı artıyor) | Bilgi + nasıl | /egitim/ai-ile-yazilim-gelistirme/, /yazilim/ |
| 16 | /rehber/youtube-kanali-acma/ | youtube kanalı açma 2026 adım adım | youtube kanalı nasıl açılır, youtube para kazanma şartları 2026 | 10K-30K | Nasıl yapılır | /egitim/youtube-kanal-buyutme/ |
| 17 | /rehber/youtube-shorts-nasil-viral-olur/ | youtube shorts nasıl viral olur | shorts izlenme artırma, shorts kaç saniye olmalı, shorts algoritması | 5K-15K | Nasıl yapılır | /egitim/youtube-kanal-buyutme/, /egitim/ai-icerik-otomasyonu/ |

## Değerlendirilip bu turda alınmayanlar
- **yapay zeka ile para kazanma gerçekçi yollar** — hacim yüksek ama SERP'te "hızlı zengin ol" içerikleri ve büyük medya var; marka için riskli dil. 2. tura (dürüst, rakamlı bir versiyonla) bırakıldı.
- **yapay zeka ile video yapma** — araçlar çok hızlı değişiyor, içerik 2-3 ayda bayatlar; bir araç sayfamız yok. Otomasyon eğitimi sayfası zaten kapsıyor.
- **fotoğraf kb küçültme** — /resim-kucultme/ araç sayfasının ana kelimesiyle çakışır; e-Devlet rehberinin içinde alt başlık olarak işlendi.
- **2027 asgari ücret** — Aralık 2026'da açıklanınca ayrı rehber açılmalı (en büyük trafik dalgası Ocak).

## Yazım kararları
- Her rehberde başta 40-60 kelimelik "Kısa cevap" kutusu (featured snippet), ardından içindekiler, numaralı adımlar, tablo, gerçek 2026 rakamlarıyla örnek, SSS (FAQPage), ilgili araç CTA'sı, bağlama uygun ev reklamı, ilgili rehberler.
- Ses: birinci tekil şahıs (Ömer), sen-dili, kısa ve somut cümleler. Uydurma kullanıcı yorumu/rakam yok.
- Mevzuat rakamlarının yanında kaynak ve "bilgi amaçlıdır" notu.
