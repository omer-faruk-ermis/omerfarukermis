# DONE — Eğitim satış hunisi (/egitim/)

## Oluşturulan URL'ler
| URL | Ne | JSON-LD |
|---|---|---|
| `/egitim/` | Hub: konumlandırma, program haritası (içerik↔yazılım / temel↔sistem matrisi), 4 program + mentorluk listesi, 3 soruluk "hangi program bana uygun?" testi (program + paket önerir, WhatsApp mesajı hazırlar), 4 kural, karşılaştırma tablosu, eğitmen, ücretsiz kanallar, SSS, CTA | CollectionPage + ItemList, BreadcrumbList, FAQPage |
| `/egitim/youtube-kanal-buyutme/` | YouTube Kanal Büyütme Programı · 6 hafta · 3.900 / 7.400 / 15.900 TL (ilk dönem) | Course (+CourseInstance, 3 Offer TRY), BreadcrumbList, FAQPage |
| `/egitim/yapay-zeka-egitimi/` | Yapay Zekâ ile Verimlilik · 4 hafta · 2.900 / 5.900 / Ekip(5 kişi) 23.900 TL | aynı |
| `/egitim/ai-ile-yazilim-gelistirme/` | Claude Code ile Yazılım Geliştirme · 6 hafta · 4.400 / 9.900 / 19.900 TL · projeler: araç sitesi + Laravel/Filament/MySQL CRM | aynı |
| `/egitim/ai-icerik-otomasyonu/` | AI İçerik Üretim ve Otomasyon Sistemleri · 6 hafta · 4.400 / 9.400 / Kurulum dahil 27.900 TL | aynı |
| `/egitim/birebir-mentorluk/` | Birebir mentorluk · 60 dk 2.500 / 3 seans 6.500 / aylık 11.900 TL · 15 dk ön görüşme ücretsiz | Service (+3 Offer), BreadcrumbList, FAQPage |

House-ad `href`'leri (core.js `ADS`) bu slug'larla birebir eşleşiyor.

## Sayfa yapısı (4 kurs sayfası ortak)
Hero (somut çıktı vaadi, 4 rakamlı bilgi, WhatsApp + e-posta CTA) → "Şu an / X hafta sonra" tablosu → Kimin için / kimin için değil → Teslim listesi (somut proje) → Müfredat akordeonu (modül, ders sayısı, süre, ders listesi, modül çıktısı, "tümünü aç") → Bir hafta nasıl geçer + format (canlı, kayıt 12 ay, topluluk, ödev, katılım belgesi — "akredite değildir" notuyla) → Eğitmen (yalnız gerçek bilgiler) → 3 fiyat kademesi (ilk dönem + üstü çizili normal fiyat) → 14 gün koşulsuz iade bloğu → Ön kayıt formu (ad, e-posta/telefon, paket, seviye, hedef → WhatsApp ya da e-posta mesajı oluşturur, hiçbir yere kaydetmez) → Ücretsiz kanallar şeridi (YouTube @ermisfaruk, Instagram/Threads @labfaruk, TikTok @omerfarukermis) → 400+ kelimelik rehber bölümü (SEO) → SSS → Diğer programlar. Mobilde hero geçilince yapışkan CTA çubuğu (footer/form görünürken gizlenir, mobilde WhatsApp yüzen butonunu gizler).

## Görsel motifler (hepsi labfaruk sistemi içinde, sayfa başına tek vurgu rengi `--pg`)
- YouTube: kırmızı. Oynatıcı maketi ("1 MİLYON vs 50 — aynı kanal"), bölümlü ilerleme çubuğu animasyonu, retention eğrisi (örnek olduğu yazılı), sayfa üstünde scroll'a bağlı kırmızı ilerleme çubuğu (CSS scroll-timeline), bölüm numaraları video zaman damgası gibi (▶ 02:15 · Müfredat).
- Yapay zekâ: gök mavisi. "Prompt anatomisi" kartı (rol/bağlam/görev/format/sınır etiketleri sırayla parlar), ChatGPT/Claude/Gemini sekmeleri, örnek yanıt grafiği.
- Claude Code: lab yeşili. Terminal; komutlar bir kez yazılarak oynar, son durumda kalır (reduced-motion'da statik). Başlıkta yanıp sönen imleç, bölüm numaraları `~/program $ cat sorun.md`.
- Otomasyon: kehribar. SVG boru hattı (6 istasyon + insan onayı kapısı + analiz→fikir dönüşü), akan kesikli çizgi ve hat üzerinde hareket eden noktalar; mobilde dikey sürüm.
- Mentorluk: kâğıt. Bantlı, çizgili "seans notu" kâğıdı + "15 dk ön görüşme ücretsiz" damgası.
- Hub: yeşil. Programları konumlandıran 2 eksenli harita, önerilen sıra kesikli çizgilerle.

## Dürüstlük kuralları (BRIEF)
Sahte yorum, öğrenci sayısı, puan, "son X kontenjan" YOK. Her eğitmen bölümünde açıkça "ilk dönem, henüz mezun yok, uydurmak yerine boş bıraktım" notu. Kullanılan gerçek bilgiler: 15 yıl içerik, 2012'de sıfır takipçiyle 12 bin izlenme, 1 milyon / 50 izlenen videolar, tek çekim, şirket içi CRM (Laravel + Filament + MySQL) ve yapay zekâ servisi, kendi AI video hattı, bu sitenin AI ile yapılması. "İlk dönem" fiyatı gerekçeli (program ilk kez açılıyor), tarih uydurulmadı ("ön kayıtla belirlenir, en az 2 hafta önce duyurulur"). Canlı grup "en fazla 20 kişi" teklif özelliği olarak yazıldı. İade: ödemeden sonra 14 gün koşulsuz (yasal cayma hakkının üstüne ek söz olarak).

## Dosyalar
- `egitim/egitim.css` — bölüm ortak stilleri (core.css'e dokunulmadı)
- `egitim/egitim.js` — yapışkan CTA, ön kayıt formu → WhatsApp/e-posta, müfredat tümünü aç, program testi
- `egitim/*/index.html` — statik sayfalar (sayfaya özel stil `<style>` içinde)
- `_scripts/egitim-gen/*.mjs` — sayfaları üreten kaynak (tutarlılık için). Düzenleme ya doğrudan HTML'de ya da burada yapılır: `node _scripts/egitim-gen/yt.mjs` (hepsi için yt/ai/cc/oto/mn/hub) sonra **mutlaka** `node _scripts/build.mjs egitim` (header/footer'ı doldurur). Not: üreteç HTML'i sıfırdan yazar, HTML'de elle yapılan değişiklikleri ezer.
- `_plan/egitim-research.md` — araştırma notları (fiyat aralıkları, sayfa yapısı, cayma hakkı)
- `_review/egitim/` — 1440 ve 390 ekran görüntüleri, açık tema ve test görüntüleri

## QA
- 6 sayfa × 1440/390 ekran görüntüsü alındı, incelendi, düzeltildi, yeniden çekildi. Konsol hatası yok, yatay taşma yok.
- Etkileşim testi (Playwright): test sonucu + WhatsApp mesajı doğru; form doğrulaması (ad, e-posta/telefon) ve WhatsApp mesajı doğru; fiyat kartından formdaki paketi seçme çalışıyor; "tümünü aç" çalışıyor. Açık tema kontrol edildi.
- `node _scripts/build.mjs egitim`: eksik SEO alanı yok; title ≤ 60, description 149-153; tek h1; FAQ JSON-LD metni sayfada birebir görünüyor. Tek kırık link uyarısı header/footer partial'larındaki `/davetiye/` ve `/davetiye/ornekler/` (davetiye bölümü henüz yok, başka ajanın işi).

## Bilinen eksikler / ana ajana notlar
- OG görselleri yok: `/assets/og/egitim.png`, `egitim-youtube.png`, `egitim-yapay-zeka.png`, `egitim-claude-code.png`, `egitim-otomasyon.png`, `egitim-mentorluk.png` (1200×630) üretilmeli.
- Gerçek eğitmen fotoğrafı yok; yerine "ÖF." monogram kartı var. Ömer'in gerçek bir fotoğrafı eklenirse `.inst-mono` alanına konmalı.
- Ödeme altyapısı yok (bilinçli: satış WhatsApp görüşmesinde kapanıyor). İleride iyzico/Shopier linki eklenirse fiyat kartlarına ikinci buton olarak konabilir.
- Fiyatlar, dönem saatleri (Salı/Çarşamba/Perşembe 20:30), "ikinci programa %15 indirim", "kayıt paketinden canlıya geçişte ödenen düşülür" gibi teklif detayları kurgu; Ömer onaylamalı/değiştirmeli.
- Eğitim sayfalarında house-ad slotu bilinçli olarak yok (satış sayfasında dikkat dağıtmasın).
- GA4 olayları: `generate_lead` (whatsapp / email / whatsapp_form / email_form), `quiz_complete` — `SITE.ga4` doldurulunca çalışır.

## Güncelleme — müşteri geri bildirimi (`_review/musteri/FEEDBACK-egitim.md`, MUST + SHOULD)
- Üstü çizili "Normal fiyat" kaldırıldı → "İkinci dönemden itibaren X TL" (çizgisiz). JSON-LD Offer'larda zaten yalnız gerçek fiyat var.
- "Hepsinde canlı ders" düzeltildi: hub metni, kartlar, karşılaştırma tablosu, "Diğer programlar" ve yapışkan çubuk artık "kayıt / canlı" iki fiyatı gösteriyor. Hero bilgi şeridi: "Kayıt paketi 35 ders · 3.900 TL" / "Canlı dönem +6 canlı ders · 7.400 TL". Müfredat özeti "6 canlı ders (canlı dönemde)".
- Claude Code: vaat küçültüldü ("araç sitesi + giriş yapılan küçük CRM (müşteri + teklif ekranı)", "kod bilmiyorsan zorlayıcı ama mümkün", haftada 6-8 saat). Etiket "temel bilgisayar becerisi yeter". Yeni "Ek maliyetler" kutusu: Claude Pro aylık 20 USD (yıllıkta ~17), Max 100 USD'den (Kasım 2026, web'den doğrulandı); alan adı ~400-800 TL/yıl; GitHub Pages ücretsiz; VPS ~150-400 TL/ay. SSS'ye "Windows mu Mac mi" eklendi.
- Otomasyon: "Ek maliyetler" kutusu ve SSS'de aylık ~20-65 USD aralığı.
- Fatura: tüm programlarda, hub'da ve mentorlukta "kişisel ya da şirket adına fatura kesilir; havale/EFT ya da kredi kartı" (şirket adı uydurulmadı).
- Başlangıç: "İlk dönem hedefi Ocak 2027" (hero notu, form adımı, hub SSS + "İlk dönem ne zaman başlıyor?" SSS'si). **Ömer onaylamalı.**
- "1 milyon" iddiası linksiz olduğu için yuvarlandı: "bir videom milyonu geçti, bir başkası 50'de kaldı". "Bir şekilde" ifadeleri çıkarıldı.
- Ön kayıt formunda varsayılan paket "Henüz karar vermedim".
- Mobilde yapışkan çubuk olan sayfalarda WhatsApp balonu tamamen gizli (`body:has(.sticky-cta)`).
- Büyük harf kazaları: dosya yolu etiketleri `text-transform:none`; "online" → "çevrim içi".
- Hub haritası: ok uçları ve "1 · temel / 2 · sistem" etiketleri, daha açık alt yazı. Karşılaştırma tablosuna Ekip paketi satırı.
- H1'lerin başına anahtar kelime satırı (`.kicker`): "YouTube kanal büyütme eğitimi", "Yapay zekâ eğitimi", "Claude Code eğitimi", "AI içerik otomasyonu eğitimi", "Birebir mentorluk".
- Eğitmen fotoğrafı: `lib.mjs` içinde `PHOTO` sabiti hazır; gerçek fotoğraf olmadığı için monogram kaldı (açık iş). Tanıtım videosu da yok.
