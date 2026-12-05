# Medya / cihaz testi araçları — anahtar kelime notları (2026-11)

Kısa araştırma (WebSearch + mevcut SERP bilgisi). Rakipler çoğunlukla yabancı SaaS'ların /tr/ sayfaları
(screenapp.io/tr, recorder.easeus.com/tr, poyo.ai/tr, voicechanger.live/tr, capcut tr) ve uygulama indirme siteleri
(tamindir, shiftdelete, webtekno). Türkçe, gerçekten tarayıcıda çalışan, kayıtsız ve tek sayfada araç sunan yerli site az.
Fırsat: "kurulumsuz + dosya cihazdan çıkmaz + Türkçe hata mesajları + mobil uyarıları".

| Slug | Ana anahtar kelime | Yan kelimeler | Title (≤60) |
|---|---|---|---|
| ekran-kaydi | ekran kaydı alma | online ekran kaydedici, bilgisayarda ekran kaydı, sesli ekran kaydı, chrome ekran kaydı | Ekran Kaydı Alma — Online Ekran Kaydedici (Ücretsiz) |
| ses-kaydedici | ses kaydedici | online ses kaydı, ses kaydı alma, mp3/wav ses kaydı | Ses Kaydedici — Online Ses Kaydı Al (Ücretsiz) |
| mikrofon-testi | mikrofon testi | mikrofon test, mikrofon çalışıyor mu, online mic test | Mikrofon Testi — Online Mikrofon Kontrolü (Ücretsiz) |
| kamera-testi | kamera testi | webcam test, kamera çalışıyor mu, kamera kontrol | Kamera Testi — Online Webcam Test (Ücretsiz) |
| klavye-testi | klavye testi | klavye tuş testi, klavye test online, ghosting testi | Klavye Testi — Online Klavye Tuş Testi (Türkçe Q) |
| yaziyi-sese-cevirme | yazıyı sese çevirme | metni seslendirme, türkçe seslendirme, text to speech türkçe | Yazıyı Sese Çevirme — Türkçe Metni Seslendir (Ücretsiz) |
| sesi-yaziya-cevirme | sesi yazıya çevirme | sesli yazma, konuşarak yazma, sesten yazıya | Sesi Yazıya Çevirme — Türkçe Sesli Yazma (Ücretsiz) |
| olu-piksel-testi | ölü piksel testi | ekran testi, monitör testi, sıkışmış piksel | Ölü Piksel Testi — Online Ekran ve Monitör Testi |
| ip-adresim | ip adresim ne | ip adresimi göster, ip öğrenme, ip adresi sorgulama | IP Adresim Ne? — IP Adresimi Göster (IPv4 + IPv6) |
| internet-hiz-testi | internet hız testi | hız testi, internet hızımı ölç, ping testi | İnternet Hız Testi — İndirme, Yükleme, Ping Ölç |

## Teknik uygulanabilirlik (curl ile doğrulandı, 2026-11-06)
- `https://api.ipify.org?format=json` → 200, `Access-Control-Allow-Origin: *` (IPv4)
- `https://api64.ipify.org?format=json` → 200, CORS * (IPv6 varsa onu döner)
- `https://ipwho.is/` → 200, CORS *, ülke/şehir/ISP/ASN (anahtarsız; ücretsiz kota var)
- `https://get.geojs.io/v1/ip/geo.json` → 200, CORS * (yedek konum/ISP)
- `https://ipapi.co/json/` → 429 rate-limit; KULLANMA
- Hız testi: `https://speed.cloudflare.com/__down?bytes=N` (CORS *, timing-allow-origin *) ve `POST /__up` (CORS preflight 204).
  Cloudflare'in açık kaynak `@cloudflare/speedtest` paketiyle aynı uç noktalar. Anahtar yok → internet-hiz-testi yapılabilir.

## Rakip/SSS notları
- Mikrofon/kamera: "başka uygulama kullanıyor mu, tarayıcı izni, doğru cihaz" en sık sorun (screenapp tr).
- Ölü piksel: önce ekranı temizle; parlak renkte siyah kalan = ölü, siyahta renkli kalan = sıkışmış (wavespeed, shiftdelete).
- Sesi yazıya: rakipler dosya yükleme + kota (Narakeet 10 dk, Transkriptor 30 dk/gün). Bizimki canlı dikte, Chrome/Edge.

Kaynaklar: screenapp.io/tr/features/test-mic, recorder.easeus.com/tr/online-screen-recorder.html,
shiftdelete.net/olu-piksel-nedir-testi-nasil-yapilir, tamindir.com/blog/olu-pixel-nedir_74996/,
narakeet.com/languages/ses-kaydini-yaziya-cevirme/, transkriptor.com/tr/turkce-transkripsiyon/
