# omerfarukermis.com

Statik site (GitHub Pages). Build adımı gerekmez: HTML dosyaları olduğu gibi yayınlanır. Yardımcı betikler yalnız bakım için.

## Bölümler
| Yol | Ne | Sayı |
|---|---|---|
| `/` | Portfolyo ana sayfa ("Lab Defteri" tasarımı) | 1 |
| `/portfolyo/ornekler/` | Ana sayfa için 15 farklı tasarım örneği + galeri (noindex) | 15 |
| `/yazilim/` | Özel yazılım / CRM / yapay zekâ hizmetleri, maliyet hesaplayıcı | 1 |
| `/yazilim/projeler/` | Vaka çalışmaları | 6 |
| `/davetiye/` | Dijital davetiye satış sayfası, paketler, canlı önizleme ve sipariş | 1 |
| `/davetiye/ornekler/` | Tam sayfa davetiye temaları (Dilek & Ömer orijinali dahil) | 15 |
| `/egitim/` | Eğitim satış sayfaları (YouTube, yapay zekâ, Claude Code, otomasyon, mentorluk) | 6 |
| `/rehber/` | SEO rehber yazıları (araçlara ve tekliflere trafik taşır) | 35 |
| `/araclar/` + 9 kategori sayfası | Ücretsiz araç merkezi (portfolyo menüsünde yok) | 10 |
| `/<arac-adi>/` | Araçlar kökte: `/jpg-to-pdf/`, `/pdf-to-word/`, `/kdv-hesaplama/`, `/ekran-kaydi/` ... | 82 |

Toplam 177 sayfa, 160'ı sitemap'te.

## Bakım komutları
```bash
node _scripts/serve.mjs            # yerel önizleme  http://localhost:4610
node _scripts/build.mjs            # header/footer bas, araç listeleri, breadcrumb, sitemap, SEO denetimi
node _scripts/build.mjs <klasör>   # yalnız o klasör (sitemap yazmaz)
node _scripts/hubs.mjs             # araç kategori sayfalarını yeniden üret (sonra build)
node _scripts/og.cjs [--force]     # paylaşım görselleri (playwright-core + Chrome)
node _scripts/qa-crawl.cjs         # tüm sayfaları 390/1440'ta aç: konsol hatası, taşma, SEO uzunlukları
```
Yayına göndermeden önce her zaman **argümansız** `node _scripts/build.mjs` çalıştır.

### Sayfa üreticileri (HTML'i elle düzenleme, kaynağı düzenle)
| Bölüm | Kaynak | Komut |
|---|---|---|
| Eğitim | `_scripts/egitim-gen/` | `node _scripts/egitim-gen/<dosya>.mjs` → build |
| Rehber | `_scripts/rehber-gen/articles/*.mjs` | `node _scripts/rehber-gen/build.mjs` → build |
| Yazılım vakaları | `_plan/yazilim-kaynak/` | `node _plan/yazilim-kaynak/gen.mjs` → build |
| Hesaplama araçları | `_review/tools-hesap/src/` | `node _review/tools-hesap/src/gen.mjs` → build |
| PDF/görsel araçları | `_review/tools-pdf-gorsel/gen/` | (gen betiği) → build |
| Metin/zaman araçları | `_review/tools-metin-zaman/src/` | `node _review/tools-metin-zaman/gen.mjs` → build |
| Çevirici/geliştirici | `_review/tools-donusturucu/src/` | `node _review/tools-donusturucu/src/gen.mjs` → build |
Medya araçları ve davetiye örnekleri doğrudan `index.html` + `app.js` / `davetiye/assets/demo.js` üzerinden düzenlenir.

### Tek yerden değişenler
- **Header/footer:** `_partials/*.html`
- **2026 vergi/SGK/asgari ücret parametreleri:** `assets/js/tr-params-2026.js` (kira TÜFE oranlarına her ayın 3'ünde yeni satır)
- **Kendi reklamların:** `assets/js/core.js` → `ADS` dizisi. Sayfada `<div data-ad="card|banner" data-ad-context="pdf|gorsel|hesap|saglik|metin|zaman|video|gelistirici|genel">`. Araç işini bitirince (indirme vb.) oturumda bir kez "✓ Dosyan hazır" reklam kartı çıkar.
- **Araç → rehber bağlantıları, eşanlamlı arama kelimeleri, kategori adları:** `_scripts/build.mjs` (`GUIDES`, `KEYS`, `CATS`, `HUBS`)

## Yayın sonrası (gelir için)
1. **Google Search Console:** `https://www.omerfarukermis.com/` mülkünü doğrula → `sitemap.xml` gönder. İlk hafta öne çıkan 20 URL için "Dizine eklenmesini iste".
2. **GA4:** `assets/js/site-config.js` → `ga4: "G-..."`. Hazır olaylar: `generate_lead` (WhatsApp/e-posta), `house_ad_click`, `house_ad_view`, `tool_use`, `file_download`, `davetiye_preview_edit`.
3. **AdSense:** trafik oturunca başvur, onaydan sonra `site-config.js` → `adsenseClient`, `adsenseSlots`, `houseAdShare` (kendi reklam oranı). Kökte `ads.txt` iste.
4. **Sosyal bio linkleri:** Instagram/TikTok → `/davetiye/` ve `/egitim/`, YouTube açıklamaları → ilgili `/rehber/` yazısı.

## Senin onaylaman gerekenler (ajanların önerisi, gerçek durumla eşleştir)
- Fiyatlar: davetiye 990 / 1.790 / 2.990 ₺ (toplu 790 / 690 ₺); yazılım başlangıç 25.000 / 120.000 / 90.000 / 60.000 / 30.000 ₺, bakım 7.500 ₺/ay; eğitimler 2.900–19.900 ₺, mentorluk 2.500 ₺/saat.
- "Faturalı çalışıyorum" ifadesi (yazılım ve eğitim SSS'leri). Fatura kesmiyorsan değiştir.
- Eğitimlerin "İlk dönem Ocak 2027" hedef tarihi, "14 gün iade", davetiyede "önce taslak sonra ödeme".
- Gerçek fotoğraf/video: eğitmen fotoğrafı (`_scripts/egitim-gen/lib.mjs` → `PHOTO`), portfolyo 13/15 için portre.
- Hukuki/finansal içerik (kıdem, kira, işsizlik rehberleri ve araçları) için bir muhasebeci/hukukçu göz atmalı; kira TÜFE oranları TÜİK'ten teyit.
- `arka-plan-silme` aracı `@imgly/background-removal` (AGPL-3.0) kullanıyor; site kodu açık olduğu için uyumlu, kapalı/ticari başka projede kullanma.

## Dizin notları
- `_plan/` araştırma notları ve ajan raporları (`DONE-*.md`), `_review/` test betikleri ve ekran görüntüleri (görseller .gitignore'da).
- **Bilerek `.nojekyll` yok:** GitHub Pages'in Jekyll'ı `_` ile başlayan klasörleri (`_plan`, `_review`, `_scripts`, `_partials`) yayına koymaz. Yayında kalması gereken bir klasöre `_` ile başlayan ad verme (portfolyo önizlemeleri bu yüzden `thumbs/`). Repo herkese açık olduğu için bu klasörlere gizli müşteri bilgisi yazma.
- Eski ana sayfa (marka sistemi sürümü) yedeği: `_plan/home-brand-backup.html`.
