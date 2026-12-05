# Müşteri gözüyle inceleme: araclar-metin-zaman

Kapsam: 11 sayfanın hepsi yayında: kelime sayacı, karakter sayacı, büyük-küçük harf çevirme, sayıyı yazıya çevirme, şifre oluşturucu, kronometre, geri sayım, çark çevir, kura çekme, rastgele sayı üretici, yazı tura.
Yöntem: 390×844 ve 1440×900 ekran görüntüsü, DOM ölçümü (`audit-metin.json`), etkileşim testi (`m.cjs`, `hm.cjs`). Türkçe metin denendi; sayı-yazı kenar durumları, çark çevirme, kronometre başlat/durdur ve rastgele üretim çalıştırıldı. Konsolda hata yok, yatay taşma yok.

## Test sonuçları
| Araç | Girdi | Sonuç |
|---|---|---|
| Kelime sayacı | "Ankara'da yaşıyorum. Dr. Ahmet Bey 1.250,50 TL ödedi! Çalışma-hayat dengesi önemli mi?" + 2. paragraf | 15 kelime, 4 cümle, 2 paragraf ✓ ("Dr." cümleyi bölmedi, "1.250,50" tek kelime) |
| Büyük-küçük harf | "istanbul'da ılık bir akşam. IŞIK İZMİR" | BÜYÜK: İSTANBUL'DA ILIK… ✓, küçük: ışık izmir ✓, Başlık: İstanbul'da Ilık Bir Akşam ✓. Cümle düzeni "Işık izmir" (özel isim küçüldü) |
| Sayıyı yazıya | 0 / 1000 / 1001 / 12,5 / 2.000.000,05 / abc / 21 hane | sıfır, bin (bir bin değil ✓), bin bir, on iki lira elli kuruş, iki milyon lira beş kuruş ✓; hata mesajları anlaşılır ✓ |
| Şifre | varsayılan | 16 karakter, 104 bit, "Çok güçlü" ✓ |
| Kronometre | başlat, 1,5 sn, durdur | ✓ |
| Çark | Boşluk + dokunma | ~6 sn dönüş, "KAZANAN Mehmet · Şansı %16,7" penceresi ✓ |
| Rastgele / yazı tura | | ✓ |

Ağırlık: JS 25-45 KB, CSS 47 KB, harici kütüphane yok. Bölümün en hafif sayfaları bunlar. ✓

## Persona puanları

| Persona | Puan | Kısa gerekçe |
|---|---|---|
| Öğrenci (ödev için kelime sayısı, sınıfta çark) | 8,5/10 | Metin alanı ilk ekranda, Türkçe sayım doğru, çark tam ekran ve paylaşım linkiyle sınıfa yansıtılabiliyor. Eksi: mobilde klavye açılınca sayaçlar görünmüyor. |
| Esnaf (çek/fatura için sayıyı yazıya) | 8/10 | Ayrı, bitişik ve büyük harf üç format tek ekranda, her birinin yanında Kopyala var. Lead "999 trilyon" diyor, gövde "999 katrilyon"; çek bitişik yazımı yarım birleşik. |
| Anne (doğum günü geri sayımı) | 7,5/10 | Zamanlayıcı büyük ve net. Hazır süreler (5 dk, 10 dk…) halkanın altında, kaydırmak gerekiyor. "Tarihe geri sayım" sekmesi bulunabiliyor. |
| SEO uzmanı | 7,5/10 | Prose 401-428 kelime, 4-5 SSS, title ve meta 142-155 ✓. Eksi: breadcrumb `/araclar/#metin` ve `#eglence` (hub'a değil). "Tarih & zaman" / "Zaman araçları" ve "Eğlence & karar" / "Eğlence ve karar araçları" adları tutarsız. |
| Türkçe editör | 8/10 | Bu bölümün dili en doğal olanı. Eksi: "kriptografik rastgele üreteç" gibi teknik jargon. Meta "siz", gövde "sen". |

**Bölüm puanı: 8/10**

## Düzeltmeler (etki sırasıyla)

1. **SHOULD: /kelime-sayaci/ ve /karakter-sayaci/ mobilde sayaç görünürlüğü** → Sayaçlar textarea'nın altında (kelime: ~740 px). Mobilde klavye açılınca görünür alan ~400 px'e iniyor, yazarken sayı hiç görünmüyor. Öğrenci "500 kelimeye ulaştım mı" diye sürekli klavyeyi kapatıyor. → Textarea'nın sağ alt köşesine sticky bir rozet koy: `<div class="count-peek">15 kelime · 111 karakter</div>` (`position:sticky; bottom:8px`). Karakter sayacında rozet seçili platform sınırını göstersin: `111 / 280`.
2. **SHOULD: /sayiyi-yaziya-cevirme/ lead** → "…fatura için büyük harf. 999 trilyona kadar." Gövde ve hata mesajı "999 katrilyon (18 basamak)" diyor. Meta da "trilyona kadar". → Lead: `…fatura için büyük harf. 999 katrilyona (18 basamak) kadar.` Meta'daki "trilyona kadar doğru" ifadesini `katrilyona kadar` yap.
3. **SHOULD: /sayiyi-yaziya-cevirme/ çek/senet bitişik yazımı** → "Yalnız ikimilyon lira beş kuruş", "Yalnız oniki lira elli kuruş". Uygulamada çek ve senette tutar araya ekleme yapılamasın diye **tamamen** bitişik yazılır. → Bitişik satırı `Yalnız İkimilyonTürkLirasıBeşKuruş` ya da `#ikimilyonlirabeşkuruş#` biçiminde ver. İkisini bir seçimle sun: "Çek (tamamen bitişik, # ile)" / "Senet (Yalnız … ile)". SSS'ye "Çeke tutar yazıyla nasıl yazılır?" sorusunu ekle.
4. **SHOULD: Breadcrumb ve kategori adları** → `Araçlar / Tarih & zaman` → `/araclar/#zaman`; `Eğlence & karar` → `/araclar/#eglence`. → `Araçlar › Zaman araçları` (`/zaman-araclari/`), `Araçlar › Eğlence araçları` (`/eglence-araclari/`), `Araçlar › Metin araçları` (`/metin-araclari/`). JSON-LD BreadcrumbList de 3 adımlı olsun.
5. **SHOULD: /geri-sayim/ hazır süreler** → 390 px'te halka 240 px, "Başlat" 769 px'te, saat/dakika/saniye alanları ve "1 dk… 1 sa" hazır süreleri ilk ekranın altında. Kullanıcı önce süreyi ayarlamak ister. → Hazır süre çiplerini (5 dk, 10 dk, 15 dk, 25 dk, 30 dk, 1 sa) halkanın hemen üstüne ya da altına yatay kaydırmalı tek satır olarak taşı. Halka mobilde 200 px olsun.
6. **SHOULD: Teknik jargon (çark, kura, rastgele, şifre lead'leri)** → "Kazanan tarayıcının kriptografik rastgele üreteciyle belirlenir", "Seçim kriptografik rastgelelikle yapılır". → `Kazananı tarayıcının güvenli rastgele sayı üreteci seçer; sonucu kimse önceden ayarlayamaz.` Teknik açıklama SSS'de kalsın.
7. **SHOULD: Hitap birliği** → Meta açıklamalar "siz" (yazı-tura: "Tek tıkla sanal parayı atın", sayıyı yazıya: "Türkçe yazıya çevirin"), gövde "sen". → Meta'yı da "sen" yap ve kalıbı somutlaştır: `Sanal parayı at: yazı mı tura mı? 1-10 para, seri ve istatistik, sesli 3D animasyon. Ücretsiz, kayıtsız.`
8. **COULD: /buyuk-kucuk-harf-cevirme/ "Cümle düzeni"** → Özel isimler küçülüyor ("Işık izmir"). → Mod açıklamasına `Özel isimler (İzmir, Ahmet) küçük harfe döner; kontrol et.` notunu ekle ya da metinde zaten büyük harfle başlayan ve cümle başında olmayan kelimeleri koruyan "Özel isimleri koru" onay kutusu koy.
9. **COULD: /cark-cevir/ sol yarıdaki etiketler** → Sol yarıdaki dilimlerde isimler baş aşağı okunuyor ("Elif", "Can"; `cark-cevir-390-top.png`). → 90°-270° arasındaki dilimlerde metni 180° çevirip sağa hizala; isim hep soldan sağa okunsun.
10. **COULD: /kelime-sayaci/ lead** → "Metin bilgisayarından çıkmaz." Mobil kullanıcıya uymuyor. → `Metin cihazından çıkmaz.`
11. **COULD: /yazi-tura/ title** → "Yazı Tura At – Online Para Atma" (31 karakter). Arama hacmi "yazı tura at" ve "yazı mı tura mı" sorgularında. → `Yazı Tura At – Online Para Atma (Yazı mı Tura mı?)` (50).
12. **COULD: /kronometre/ ve /geri-sayim/ ikon düğmeleri** → `#fs`, `soundBtn`, `fsBtn`, `shareBtn` 34-38 px, brief 44 px istiyor. → `min-height:44px; min-width:44px`.
13. **COULD: /sifre-olusturucu/ kırma süresi** → "Kırma süresi: 24.553 milyar yıl". Rakam etkileyici ama varsayımı belirsiz. → `Kırma süresi (saniyede 10 milyar deneme): 24.553 milyar yıl`.
14. **COULD: /kura-cekme/ Instagram çekilişi** → Yasal not yok. Türkiye'de ticari çekilişler Millî Piyango iznine tabi. → Instagram sekmesine tek satır ekle: `Ticari bir kampanyada ödüllü çekiliş yapıyorsan Millî Piyango İdaresi'nden izin alman gerekir; bu araç eğlence ve küçük topluluk çekilişleri içindir.`

## Cross-cutting
- Breadcrumb kategori hub'ına gitmiyor, kategori adları tutarsız (temel bölümüyle aynı düzeltme).
- Meta "siz", gövde "sen" (üç üreticide aynı sorun).
- 44 px dokunma hedefi: ikon düğmeleri (`.icon-btn`, `.btn--sm`) 34-38 px. core.css'te `@media (pointer:coarse){ .btn--sm, .icon-btn { min-height:44px } }`.