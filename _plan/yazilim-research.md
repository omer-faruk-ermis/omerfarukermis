# /yazilim — pazar notları (Kasım 2026, ~15 dk tarama)

Kaynakların çoğu ajans/freelancer blogları; rakamlar çıkar çatışmalı ve birbiriyle tutarsız. Sayfada kaynak göstermiyoruz, sadece fiyat çıpası belirlemek için kullandık.

## Fiyat çıpaları (TL, 2026)
- Kurumsal web sitesi: 15.000 – 200.000 TL bandında teklif geliyor (Bravery Technology). Karekod Mayıs 2026: ortalama 17.000 – 122.000 TL, örnek kurumsal site ~67.000 TL. Freelancer ajanstan %30–50 ucuz, ama proje yönetimi/destek riski algısı var. 2026 fiyatları 2025'e göre ~%15–25 yukarıda.
- Bir freelancer kurumsal siteyi 15.000 TL'den başlatıyor; hosting ~2.400 TL/yıl, alan adı ~800 TL/yıl (Haber Gazetesi sponsorlu içerik).
- Özel CRM / panel: Türkiye'ye özel güvenilir endeks yok. r10 forumunda kapsamlı bir uygulamanın MVP'si için "yarım milyondan başlar", tek kişi için 400–900 bin TL yorumu var (anekdot). Armut'ta freelance yazılım işleri 4.000 – 150.000 TL (kapsam karışık). Küresel: basit MVP 5–20 bin $.
- Hazır CRM: Zoho/Pipedrive giriş paketleri kullanıcı başı ~14 $/ay, HubSpot Pro ~100 $/ay → 10–30 kullanıcıda yıllık lisans tek başına 100–1.000 bin TL'ye çıkabiliyor. Özel yazılımın satış argümanı: koltuk başı ücret yok, iş akışı size göre.
- AI entegrasyonu: yabancı ajanslar tek kullanım senaryosu için ~12.000 $ / 4 hafta, canlıya hazır entegrasyon ~36.000 $ / 8 hafta (Techsy). Türkiye'de TL fiyatı yayınlayan az. Aylık AI çağrı merkezi çözümleri 49–550 $/ay.
- Bakım/destek: küresel küçük işletme bakım paketi 60–100 $/ay, yönetilen paketler 300–500 $/ay. TL paket fiyatı yayınlayan az.
- Yazılımcı maaşı ortalama ~68.900 TL/ay (eleman.net 2026) → freelancer günlük ücret tabanı için referans.

## Seçtiğimiz başlangıç fiyatları (KDV hariç)
| Paket | Başlangıç | Gerekçe |
|---|---|---|
| Landing / kurumsal site | 25.000 TL | Piyasa ortası-altı; AI hızı + statik altyapı, ajans fiyatının altında ama "ucuz iş" değil |
| MVP / yönetim paneli | 120.000 TL | ~6–8 hafta tek kıdemli geliştirici; ajans MVP'lerinin (400 bin+) belirgin altında |
| Yapay zekâ entegrasyonu | 60.000 TL | Tek senaryo, mevcut sisteme bağlama; yabancı ajansların ~1/10'u |
| Aylık bakım & destek | 7.500 TL/ay | Yedek, güncelleme, izleme + ayda 6 saat geliştirme |

## B2B alıcının görmek istedikleri
- Somut vaka çalışması ve demo (rehberli satışta karar hızlandıran şey: vaka + demo + ROI hesaplayıcı). → vaka sayfaları + canlı sınıflandırma demosu + maliyet hesaplayıcı.
- Şeffaflık ve dürüstlük kapanış oranını artırıyor (TrustRadius). → "AI neyi hızlandırır, neyi hızlandırmaz" bölümü, fiyatlara açık başlangıç rakamı, sonuçlarda abartısız dil.
- Risk azaltma: ayrıntılı bilgi, gösterim, deneme. → 2 haftalık sprint sonunda test ortamı, ilk sprint sonunda vazgeçme hakkı, kaynak kod müşteride.
- Türkiye'de karar vericiler "dijital güveni" yüz yüze görüşmenin önüne koyuyor. → net süreç, yazılı teklif, KVKK/veri notu, Ankara'da yüz yüze görüşme seçeneği.
- Gizli maliyet korkusu (veri taşıma toplamın %20–40'ı olabilir; lisans toplamın sadece %25–40'ı). → hesaplayıcıda aylık işletme maliyeti ayrı gösteriliyor, SSS'de veri taşıma sorusu.

## Anahtar kelimeler
özel yazılım, özel yazılım fiyatları, CRM yazılımı, CRM entegrasyonu, yönetim paneli yazılımı, yapay zekâ entegrasyonu, chatbot yaptırmak, iş süreçleri otomasyonu, kurumsal web sitesi fiyatları 2026, freelance yazılımcı Ankara.

## Kaynaklar
- https://braverytechnology.com/tr/web-sitesi-fiyatlari/
- https://www.karekod.org/blog/?p=56816
- https://www.habergazetesi.com.tr/2026da-web-sitesi-yaptirmak-tek-sayfa-kurumsal-ve-e-ticaret-arasindaki-fark/amp
- https://techsy.io/tr/kaynaklar/araclar/crm-uygulama-maliyet-hesaplayici
- https://www.flowlu.com/blog/crm/crm-software-pricing
- https://techsy.io/tr/cozumler/yapay-zeka-entegrasyonu
- https://www.r10.net/sorum-var/4726925-e-ticaret-ve-mobil-app-hk.html
- https://armut.com/fiyatlari/freelance-yazilimci_160
- https://www.eleman.net/meslek/yazilimci/maas
- https://www.wpbeginner.com/tr/beginners-guide/wordpress-maintenance-costs-how-much-should-you-pay/
- https://www.dhl.com/discover/tr-tr/b2b-advice/b2b-e-commerce-advice/what-is-b2b-guided-selling
- https://www.technewsworld.com/?p=139318

## Gerçeklik düzeltmesi (vaka sayfaları için)
- Kurumsal CRM aslında **Laravel 13 + Filament 5 + MySQL** (Spring Boot değil). Vaka sayfası gerçek yığını yazıyor. Modüller: teklif/sözleşme sürümleri, onay politikaları, proje aşamaları, personel/puantaj, doküman şablonları, PDF çıktı, rol/yetki.
- Yapay zekâ servisi ayrı bir Laravel servisi; CRM'den gelen analiz isteklerini kontrollü işliyor (rapor analizi, ihale/duyuru tarama, ajan ağı paneli). Kapsam aşamalı açılıyor → sayfada "aşamalı devreye alınıyor" diye dürüst anlatıldı.
- SMS API: Java 21 + Spring Boot 4 + JPA + MySQL + Flyway; sağlayıcı bir gateway arayüzünün arkasında (şu an mock). Sayfada "referans mimari / çekirdek" olarak anlatıldı.
