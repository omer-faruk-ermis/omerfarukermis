# DONE — /yazilim (özel yazılım satış modülü)

## URL'ler
| URL | İçerik |
|---|---|
| `/yazilim/` | Landing: "Özel yazılım, CRM ve yapay zekâ entegrasyonu". Hero + canlı **AI mesaj sınıflandırma demosu** (hazır 5 mesaj + "kendi mesajını dene", JSON çıktısı, onay butonu; tamamen tarayıcıda, kurallı), hizmetler (6), `#yapay-zeka` bölümü (4 kullanım + 6 güvenlik kuralı), proje ızgarası (6 vaka), süreç (5 adım) + AI hızlandırma Gantt'ı, teknoloji yığını, 4 paket (başlangıç fiyatı), `#hesaplayici` **proje maliyeti hesaplayıcı** (tür, sayfa/modül, entegrasyon, AI özellikleri, aciliyet → TL aralık, süre, sprint, kalem dökümü, aylık işletme tahmini; WhatsApp `UI.wa` + mailto ile yapılandırmayı gönderir; mobilde yapışkan tahmin şeridi), rehber metni (özel yazılım mı hazır program mı + teklif kontrol tablosu), 9 soruluk SSS, final CTA "Ücretsiz 30 dk keşif görüşmesi". |
| `/yazilim/projeler/` | Vaka listesi (CollectionPage + ItemList), kart küçük resimleri CSS ile. |
| `/yazilim/projeler/crm-ve-yapay-zeka-servisi/` | Kurumsal CRM + ayrı AI servisi. |
| `/yazilim/projeler/sosyal-medya-ajan-paneli/` | "Merkez" yerel ajan + çok kanallı içerik paneli. |
| `/yazilim/projeler/ai-video-uretim-hatti/` | Senaryo → ses → zamanlama → görsel → Remotion → render hattı. |
| `/yazilim/projeler/dijital-davetiye-platformu/` | Statik davetiye platformu (gerçek şablonun özellikleri: açılış ekranı + müzik, geri sayım, galeri, Google/Apple harita). |
| `/yazilim/projeler/ucretsiz-arac-sitesi/` | Tarayıcı içi araçlar + bağımlılıksız derleyici + SEO denetimi. |
| `/yazilim/projeler/sms-api-servisi/` | Java 21 / Spring Boot 4 SMS API (gerçek uç noktalar, durum enum'u, Flyway sürümleri). |

Her vaka sayfası: hero + meta şeridi, büyük HTML/CSS ürün mockup'ı, problem/yaklaşım, satır içi SVG mimari diyagram (mobilde yatay kaydırma), 6 özellik, ikinci mockup, yığın, "bu proje neyi gösteriyor", dürüst sonuç, "Benzerini istiyorum" (WhatsApp hazır mesaj + mail + hesaplayıcı), diğer vakalar.

## Dosyalar
- `yazilim/style.css` — bölümün tüm stilleri (landing, vaka şablonu, mockup primitive'leri: `.win .ui .kpi .tbl .st .phone .arch` vb.). core.css'e dokunulmadı.
- `yazilim/yazilim.js` — demo + hesaplayıcı (yalnız landing yükler).
- `_plan/yazilim-kaynak/gen.mjs` + `cases/*.html` + `thumbs.html` — vaka sayfalarının üreticisi (statik çıktı yazar; sitede build adımı yok). Vaka metnini düzenlemek için: `cases/<slug>.html` düzenle → `node _plan/yazilim-kaynak/gen.mjs` → `node _scripts/build.mjs yazilim` (gen, header/footer işaretlerini boş yazar; build doldurur). Doğrudan `yazilim/projeler/**/index.html` düzenlemek de serbest, ama sonra gen çalıştırılırsa ezilir.
- `_plan/yazilim-research.md` — 2026 fiyat çıpaları, alıcı beklentileri, kaynaklar.

## SEO / şema
- Landing: Person, Service (provider Person, areaServed Türkiye), OfferCatalog (4 Offer, minPrice TRY, KDV hariç), BreadcrumbList, FAQPage (görünür metinle birebir, kontrol edildi).
- Vakalar: Article/CreativeWork + BreadcrumbList. Liste: CollectionPage + ItemList + BreadcrumbList.
- Tüm sayfalar: title ≤ 55, description 145-155, tek H1, canonical, OG/Twitter. `build.mjs yazilim`: eksik SEO yok, tekrarlanan başlık yok. Kırık link uyarıları yalnız henüz yazılmamış `/davetiye/`, `/egitim/...` bölümlerine.

## QA
- 8 sayfa × 1440/390 tam sayfa görüntü `_review/yazilim/*.png`; bölüm kesitleri `_review/yazilim/seg/`. Konsol hatası yok, yatay taşma yok. Açık tema da kontrol edildi (`light-*.png`).

## Dürüstlük notları / gerçeklik düzeltmeleri
- Görevde CRM "Java/Spring Boot" diye geçiyordu; repo gerçekte **Laravel 13 + Filament 5 + MySQL**. Sayfa gerçek yığını yazıyor. Spring Boot SMS API projesinde.
- AI servisi gerçekte "mesaj sınıflandırma" değil; CRM'den gelen analiz istekleri (rapor analizi, ilan tarama, ajan ağı önizlemesi) ve kapsamı aşamalı açılıyor → vaka sayfası böyle anlatıyor. Landing'deki sınıflandırma demosu "demo" olarak etiketli, CRM özelliği diye sunulmuyor.
- SMS API müşteri işi değil, "referans mimari / çekirdek, sağlayıcı mock" olarak anlatıldı.
- Uydurma müşteri, logo, yorum, metrik yok. Mockup'lardaki sayılar "temsili veri" diye altyazılı. Müşteri şirket adı geçmiyor ("bir B2B şirket").

## Bilinen eksikler
- OG görselleri (`/assets/og/yazilim.png`, `yazilim-projeler.png`, `yazilim-projeler-<slug>.png`) ana ajan üretecek.
- Fiyatlar (25k / 120k / 60k / 7,5k TL, hesaplayıcı katsayıları) piyasa taramasına göre benim önerim; Ömer onaylamalı. Ödeme planı (%30 peşin, ilk sprint sonunda çıkış hakkı), 30 gün ücretsiz düzeltme, 3 ay bakım taahhüdü de teklif kurgusu — onay gerekli. KDV/fatura durumu belirtilmedi.
- "Merkez" ve video hattının yığını (Node.js, yerel panel) genel tutuldu; gerçek teknoloji farklıysa `cases/` içinde düzeltilmeli.
- Ana menüde "Yazılım" linki zaten var; portfolyo ana sayfasından `/yazilim/projeler/`'e bağlantı verilirse iyi olur.

## Güncelleme — müşteri geri bildirimi (FEEDBACK-yazilim.md) uygulandı
- Hesaplayıcı paket fiyatlarının altına inmiyor (site 25k, panel 120k, CRM 90k, AI 60k, otomasyon 30k). Sprint = geliştirme sprinti ((hafta−1)/2); 4 modüllü panel her yerde 6-8 hafta · 3 sprint (kart, Gantt 1+6+1, hesaplayıcı). AI türünde kaydırıcı gizli, senaryo sayısı işaretlenen kutulardan. Aralık "25.000–40.000 TL" biçiminde.
- Demo kuralları yeniden yazıldı (teklif/ortak önce, Türkçe kelime sınırı, sıkı şikâyet kuralı, "Olumlu geri bildirim" kategorisi, ünlem önceliği yükseltmiyor, "Ton:"). Gerçekçi 10 mesajla test edildi.
- "En çok sorulan" → "Önerilen başlangıç". Diğer vakalar kartlarında büyük harf dönüşümü kaldırıldı (REMOTİON hatası).
- Araç sayısı "45'ten fazla"; mockup adresi /pdf-birlestirme/; terminal örneğinde gerçek slug'lar.
- Davetiye vakası: "Davetiye paketlerini gör" butonu, çifte uygun WhatsApp mesajı, LCV özellik kartı, "Dilek & Ömer" bağlantısı (LCV sınır cümlesi ana ajanın düzelttiği hâliyle duruyor).
- SSS: fatura, tek kişi riski; KVKK cevabına yurt dışı aktarım + NDA. Fiyat notuna "Faturalı çalışıyorum".
- Mobil: demo varsayılan kapalı (details), hero altında fiyat çıpası, WA balonu için sağ boşluk, 6 diyagramın dikey HTML sürümü.
- /yazilim/projeler/: B2B sırası, proje türü rozetleri, "hangi işte hangi vaka" tablosu, "vaka çalışmalarında ne yok" ve okuma rehberi (~600 kelime). Vaka CTA'sına /yazilim/ anahtar kelimeli bağlantı.
- Türkçe düzeltmeler, "Sağlayıcıdan bağımsız" kuralı, CRM kartı "90.000 TL'den", SMS'te Türkçe karakter/67 parça notu.
- ONAY GEREKİR: "Faturalı çalışıyorum" ve "Fatura kesiyor musunuz? → Evet" gerçek duruma göre doğrulanmalı.
- Yapılmadı: anasayfadaki "bir saatlik keşif görüşmesi" (madde 11) portfolyo bölümüne ait; datePublished/yıl (COULD 25).
