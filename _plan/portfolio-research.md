# Ömer Faruk Ermiş — Portfolyo Tasarım Araştırması (Kasım 2026)

Hedef: statik tek sayfa HTML/CSS/vanilla JS (CDN kütüphaneleri serbest), birbirinden radikal biçimde farklı 15 tasarım yönü. Ortak dert: "AI slop" görünümünden kaçmak.

## Kaynaklar (doğrulandı, HTTP 200)

- Anthropic frontend-design skill (güncel metin): https://github.com/anthropics/skills/tree/main/skills/frontend-design (ham: https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Claude blog, "Improving frontend design through Skills": https://claude.com/blog/improving-frontend-design-through-skills
- Claude Code + frontend-design skill ile yeniden tasarlanmış portfolyo: https://mounaim.dev · repo https://github.com/saidMounaim/mounaim.dev · yazı https://dev.to/saidmounaim/redesigning-my-portfolio-with-claude-code-frontend-design-skill-1njc
- Ünlü örnekler: https://brittanychiang.com (repo https://github.com/bchiang7/v4), https://bruno-simon.com (repo https://github.com/brunosimon/folio-2025, https://github.com/brunosimon/folio-2019), https://www.lynnandtonic.com, https://rauno.me (+ https://rauno.me/craft), https://paco.me (repo https://github.com/pacocoursey/paco), https://emilkowal.ski, https://www.joshwcomeau.com, https://henryheffernan.com, https://os.ryo.lu (repo https://github.com/ryokun6/ryos), https://dustinbrett.com (repo https://github.com/DustinBrett/daedalOS), https://posthog.com, https://pudding.cool, https://ciechanow.ski, https://wattenberger.com, https://maggieappleton.com, https://antfu.me, https://jakub.kr, https://p5aholic.me, https://cydstumpel.nl, https://www.aristidebenoist.com, https://www.olivierlarose.com, https://www.yugop.com, https://poolsuite.net, https://www.teenage.engineering
- Galeriler: https://godly.website, https://www.awwwards.com/websites/portfolio/, https://hoverstat.es, https://www.minimal.gallery, https://onepagelove.com, https://brutalistwebsites.com, https://maxibestof.one, https://www.typewolf.com, https://fontsinuse.com
- Teknik: https://scroll-driven-animations.style (Bramus; scroll()/view() demoları), https://developer.chrome.com/docs/web-platform/view-transitions, https://lenis.darkroom.engineering, https://gsap.com/docs/v3/Plugins/SplitText/, https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos

### Anthropic frontend-design skill özeti (güncel sürüm)

Skill, modele "her müşteriye ayrı kimlik veren bir stüdyonun tasarım lideri" rolü veriyor ve şunları söylüyor:
- **Konudan başla:** Tasarım kararlarını konunun sektöründen, malzemesinden, yerel dilinden türet. Hero, o dünyanın en karakteristik şeyi olsun: başlık, görsel, animasyon, canlı demo ya da etkileşim. "Büyük sayı + küçük etiket + istatistik + gradyan vurgu" kalıbından kaçın.
- **Tipografi kişiliği taşır:** Bir ya da iki aile kullan; iki aile olacaksa belirgin biçimde farklı olsunlar. Bringhurst'e dayalı net bir ölçek kur. Satır 80 karakterin altında kalsın. Serif gövde biraz daha uzun satıra ve satır aralığına izin verir.
- **Tipografik "tell"ler:** Başlıkta tek kelimeyi vurgulamak (italik, kalın ya da renkli), ALL-CAPS etiketler, içeriğin üstüne gereksiz etiket koymak.
- **Yapısal öğeler (çizgi, çerçeve, numara, eyebrow) bilgi taşımalı.** 01/02/03 numaraları yalnızca gerçek bir sıra varsa kullanılsın.
- **Hareket:** Kullanıcı tetiklemeyen hareket az olsun. Dağınık efektler yerine tek bir orkestre an (sayfa açılışı ya da reveal) seçilsin. Her bölüme fade+slide-up ve her karta hover yasak. Kullanıcı eylemine yanıt veren ve neyin değiştiğini gösteren hareket serbest.
- **Bilinen 5 AI kümesi (brief istemedikçe kaçın):**
  1. Sıcak krem zemin (#F4F1EA civarı) + kontrastı yüksek serif display + terracotta vurgu (#D97757).
  2. Siyaha yakın zemin + tek asit yeşili ya da vermilyon vurgu.
  3. Kıl çizgili, köşesi sıfır, sık sütunlu gazete düzeni.
  4. SaaS kart kiti: aynı yuvarlak kartlar, her yerde tek radius, rgba(0,0,0,.1) gölge, süs amaçlı gradyan.
  5. Şablon süsleri: her başlığın üstünde ALL-CAPS eyebrow, "A · B · C" meta dizileri, "KELİME — parça" etiketleri, siyah yerine #0B0B0B/#111, küçük veri etiketleri için monospace, link ve butonlara eklenen "→".
- **Brief bir görsel yön belirtiyorsa ona harfiyen uy, bu kümelerden biri olsa bile.** Açık bırakılan eksenleri bu varsayılanlara harcama.
- **Süreç:** Önce kompakt bir token planı yaz (4-6 hex renk, fontlar ve rolleri, tek cümlelik layout fikri + ASCII wireframe, ilkeler). Planı brief'e karşı gözden geçir, jenerik kalan kısmı düzelt, sonra kodla. CSS özgüllük savaşlarına dikkat et.
- **Ölçülülük:** Cesareti tek bir yerde harca. Kalite tabanı: mobil uyum, görünür klavye odağı, reduced-motion, erişilebilir kontrast. Ekran görüntüsüyle kendini eleştir. Chanel kuralı: çıkmadan önce bir aksesuarı çıkar.
- **Yazı:** Kullanıcının diliyle yaz, aktif çatı kullan, CTA tam olarak ne olacağını söylesin ("Gönder" değil, "WhatsApp'tan yaz").

Claude blog yazısının ek notları:
- Kaçınılacak fontlar: Inter, Roboto, Open Sans, Lato, Arial, sistem fontları. Space Grotesk yasaklansa bile tekrar tekrar varsayılana dönüyor.
- Önerilen fontlar: JetBrains Mono, Fira Code, Playfair Display, Crimson Pro, IBM Plex, Source Sans 3, Bricolage Grotesque, Newsreader.
- Kontrast eşleşmeler kur (display + mono, serif + geometrik sans). Ağırlıklar uçlarda olsun (100/200 karşısında 800/900), boyut sıçramaları 3 katın üstünde olsun.
- Dengeli ama ürkek palet yerine baskın renk + keskin vurgu kullan. IDE temalarından ve kültürel estetiklerden ilham al. Beyaz üstüne mor gradyan kullanma.
- Düz renk zemin yerine atmosfer kur: katmanlı gradyan, geometrik desen, bağlama uygun doku.

> **Marka uyarısı:** Ömer'in mevcut marka kiti (grafit #15171C + kâğıt #F4F1EA + lab yeşili #9BE564, Space Grotesk/Inter) skill'in **1. ve 2. AI kümesine birebir** düşüyor. Skill'de #F4F1EA kodu açıkça adıyla geçiyor. Ayrıca Inter ve Space Grotesk "varsayılan" listesinde. Brief bunu açıkça isterse kullanılabilir (yön 1). Ama bu renkler "seçim" olarak *görünmeli*: yeşil zemin parıltısı değil, işlevsel bir fosforlu kalem olmalı. Kâğıt gerçek bir defter dokusu taşımalı. İdeali: Inter yerine gövdede başka bir font (ör. IBM Plex Sans ya da Hanken Grotesk).

---

## A) Anti-slop kuralları (kontrol listesi)

1. **Önce token planı.** Kod yazmadan 4-6 hex renk, 1-2 font ve rolleri, tek cümlelik layout fikri ve ASCII wireframe çıkar. Plan "benzer bir sitenin varsayılanı" gibi okunuyorsa revize et.
2. **Hero = Ömer'in dünyasının en karakteristik şeyi.** Ortalanmış başlık + iki buton + gradyan blob olmasın. Bunun yerine çalışan bir terminal, bir gazete manşeti, bir video, bir masaüstü ya da konuşan bir prompt olsun.
3. **Mor/indigo gradyan, mesh blob ve "aurora" arka plan kullanma.** Atmosfer gerekiyorsa konuya bağlı doku kullan: kareli defter, halftone, CRT scanline, blueprint ızgarası, film grain.
4. **Inter/Roboto/Open Sans/Lato/Arial'i varsayılan yapma.** Space Grotesk'i yalnızca marka gereği ve bilinçli kullan. Her yönün kendi fontu olsun. Hepsi Türkçe glifleri (ğ ü ş ı ö ç İ) desteklemeli. Aşağıdaki tüm fontlar Google Fonts latin-ext ile kontrol edildi.
5. **En fazla 2 aile, net kontrast.** Ağırlıklar uçlarda olsun (200 karşısında 800+), display/gövde boyut oranı 3 katın üstünde olsun.
6. **3 eşit kart + emoji ikon ızgarası kullanma.** Hizmetler liste, tablo, menü, komut, sticker, gazete ilanı ya da pencere olsun. Kart gerekiyorsa boyutlar, radius ve içerik türü farklı olsun.
7. **Glassmorphism'i dekor olarak kullanma.** Cam yalnızca derinlik anlatan tek bir malzemede kullanılsın (yön 14).
8. **Tek bir başlık kelimesini renk/italik ile vurgulama** ("Yapay zekâ ile *geleceği* inşa ediyorum" kalıbı).
9. **Her başlığın üstüne ALL-CAPS eyebrow, "A · B · C" meta dizisi, "→" ekli buton metni koyma.** Bunlar bir yönün dilinin gerçek parçasıysa kullanılabilir (terminal, gazete).
10. **01/02/03 numaralarını yalnızca gerçek sıralarda kullan:** süreç adımları, zaman çizelgesi, sayfa numarası.
11. **Hareket bütçesi tek bir orkestre an.** Açılış sekansı ya da imza etkileşim seç. Her bölüme fade-up, her karta hover-lift yasak. Kullanıcı eylemine yanıt veren mikro-etkileşim serbest.
12. **`prefers-reduced-motion`'a saygı göster.** WebGL ya da ağır animasyon için statik yedek kur. Klavye odağı görünür olsun (`:focus-visible` yöne özel stillensin). Kontrast WCAG AA'yı geçsin. 360px genişlikte yatay scroll olmasın.
13. **Gerçek içerik, gerçek dil.** Lorem ipsum ya da "Innovative solutions" yazma. Türkçe, aktif ve somut yaz. CTA'lar ne olacağını söylesin: "WhatsApp'tan yaz", "Davetiyeleri gör", "E-postayı kopyala".
14. **Siyah, siyahtır.** #0B0B0B/#111 gibi "tinted near-black" refleksinden kaçın. Ya gerçek #000 kullan ya da bilinçli bir renkli koyu ton seç (lacivert, yeşil-gri, bordo).
15. **Tek radius, tek gölge refleksinden kaçın.** rgba(0,0,0,.1) gölge yasak. Radius sistemi yöne göre seçilsin: 0 (İsviçre/brütal), 2px (gazete), pencere chrome'u (retro OS), büyük kıvrım (spatial).
16. **Bir yerde cesur ol, gerisinde sus.** Her varyantın "unutulmaz tek öğesi" var (aşağıda). Diğer her şey sakin kalsın. Bitirmeden önce bir süsü çıkar.
17. **Modern platformu kullan.** CSS `animation-timeline: view()/scroll()`, View Transitions API, değişken font eksenleri (`font-variation-settings`), `:has()`, container queries, `text-wrap: balance/pretty`. Hepsi az JS ile özgün his verir. Desteklenmeyen tarayıcıda içerik statik görünsün.
18. **Türkçe tipografi detayları.** `lang="tr"` kullan (`text-transform: uppercase` "i"yi "İ" yapsın). Değişken fontta tüm ağırlıklarda ı/İ'yi test et. Tırnak olarak „…" değil "…" kullan. Ondalık virgül, bin ayırıcı nokta: 15 yıl, 1.200 video.
19. **Ekran görüntüsüyle eleştir.** Her varyantı 1440 ve 390 genişlikte screenshot al ve şunu sor: "Bu sayfa başka bir yazılımcının sitesi olabilir mi?" Cevap evetse kimlik eksik demektir.
20. **CDN'de tam sürüm kullan** (aşağıdaki sürümler HTTP 200 ile doğrulandı):
   - `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js` (+ `ScrollTrigger.min.js`, `SplitText.min.js`; 3.13 ile tüm eklentiler ücretsiz)
   - `https://cdn.jsdelivr.net/npm/lenis@1.3.4/dist/lenis.min.js`
   - `https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js` (importmap ile)
   - `https://cdn.jsdelivr.net/npm/matter-js@0.20.0/build/matter.min.js`
   - `https://cdn.jsdelivr.net/npm/98.css@0.1.21/dist/98.css` · `https://cdn.jsdelivr.net/npm/xp.css@0.2.6/dist/XP.css` · `https://unpkg.com/7.css@0.17.0/dist/7.css`
   - `https://cdn.jsdelivr.net/npm/splitting@1.1.0/dist/splitting.min.js`
   - `https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js`
   - `https://cdn.jsdelivr.net/npm/rough-notation@0.5.1/lib/rough-notation.iife.js`
   - `https://cdn.jsdelivr.net/npm/motion@11.11.17/dist/motion.js`
   - `https://cdn.jsdelivr.net/npm/@xterm/xterm@5.5.0/lib/xterm.js` (gerekirse; vanilla terminal genelde yeterli)

---

## B) 15 tasarım yönü

> Font notu: Listedeki her font için Google Fonts CSS2 API'sinde `latin-ext` alt kümesinin bulunduğu doğrulandı (ğ ş ı İ bu bloktadır). Piksel ve display fontlarında (Doto, Micro 5, Jersey 10, Pixelify Sans, Silkscreen, VT323) yine de "ığüşöçİ" glif testini tarayıcıda yap. **UnifrakturMaguntia ve Gochi Hand'de latin-ext yok, kullanma.**

---

### 1. LAB DEFTERİ — "Deney kayıtları" (marka yönü)

**Konsept:** Site, Ömer'in yapay zekâ laboratuvarının defteri. Her hizmet, proje ve video bir "deney kaydı": hipotez, düzenek, sonuç.

**Referanslar:** https://maggieappleton.com/garden (dijital bahçe ve not dili), https://rauno.me/craft (deney/craft listesi), https://ciechanow.ski (anlatırken çalışan demo)

**Font:** Space Grotesk (başlık, 300 ve 700) + JetBrains Mono (deney kodu, prompt, ölçüm). Gövdede Inter yerine **IBM Plex Sans** öner. Marka Inter'de ısrar ederse yalnız gövdede kullan.

**Renk:**
- `--graphite #15171C` (zemin)
- `--paper #F4F1EA` (defter sayfası)
- `--lab #9BE564` (yalnız fosforlu kalem / "çalışıyor" durumu)
- `--amber #FFB547` (el yazısı not / uyarı)
- `--ink #2A2D35` (kâğıt üstü metin)
- `--grid rgba(21,23,28,.08)` (kareli çizgi)

**Layout:**
1. Grafit zemin üstüne hafif eğik, kareli bir defter sayfası. Hero satırı mürekkeple "yazılıyor": "Yazılımcıyım. Yapay zekâyla iş yapmanın pratik tarafını anlatıyorum."
2. "Düzenek" bölümünde hizmetler bir malzeme listesi olarak duruyor, her satırda durum ışığı var (Özel yazılım/CRM, AI entegrasyon, web, /davetiye, /egitim, araçlar).
3. Deney kayıtları: projeler `DENEY-014 · CRM + AI` gibi dosya kartları; tıklayınca açılıyor (`<details>`).
4. Saha notları: son videolar ve gönderiler, kenar boşluğu notuyla.
5. Ölçümler: içerik istatistikleri elle çizilmiş bir grafik gibi.
6. İletişim: "Bir deney önerin" formu yerine doğrudan WhatsApp ve e-posta.

**İmza etkileşimler:**
- **Fosforlu kalem:** rough-notation@0.5.1 `highlight`. Görünüme girdiğinde yalnız bir anahtar ifadeyi yeşille çizer (sayfa başına en fazla 3).
- **Canlı prompt hücresi:** Jupyter benzeri hücre. "Çalıştır" denince Ömer'in gerçek bir prompt örneği ve kısaltılmış çıktısı akıyor (typewriter, vanilla JS ile `requestAnimationFrame`). Kullanıcı tetikliyor, otomatik değil.
- **Kareli kâğıt:** `background: repeating-linear-gradient` + SVG `feTurbulence` grain (opacity .06).
- Defter sayfası scroll ile `animation-timeline: view()` üzerinden hafif düzleşiyor (rotate -1.5deg'den 0'a).

**Unutulmaz olan:** Kâğıt-grafit gerçek bir nesne gibi durur; marka renkleri ilk kez "fosforlu kalem" ve "LED" olarak bir anlam kazanır.

**Kaçın:** Yeşil glow/neon gölge, siyah zemin + yeşil başlıklar (2. AI kümesi), her yere mono küçük etiket.

---

### 2. MANŞET — Türk gazetesi tek sayı

**Konsept:** "ERMİŞ" adlı tek sayılık bir gazete. Manşet hero cümlesi, hizmetler küçük ilan, videolar "yazı dizisi".

**Referanslar:** https://brutalistwebsites.com (gazete-brütal örnekleri), https://www.craigmod.com (yayıncı tavrı), https://www.robinrendle.com (editoryal tipografi)

**Font:** **Old Standard TT** (logo ve başlık, 700) + **Newsreader** (gövde, opsz ekseni; manşette 72, gövdede 12) + manşet gerekirse **Anton**. Turkish OK.

**Renk:**
- `--newsprint #E8E6E1` (gri gazete kâğıdı; kreme kaymasın)
- `--ink #000000`
- `--red #D0021B` (logo şeridi ve "SON DAKİKA")
- `--halftone #9A9A9A`

**Layout:**
1. Künye: tarih "6 Kasım 2026, Ankara", sayı no, fiyat "Ücretsiz".
2. Dev manşet + spot cümle + halftone portre.
3. 5 sütunlu ızgarada alt manşetler: projeler haber olarak ("Ankara'lı yazılımcı CRM'e yapay zekâ ekledi").
4. Kupürlü "Küçük İlanlar" köşesinde hizmetler, davetiye ve eğitim ilanları.
5. "Yazı Dizisi": YouTube videoları.
6. Bulmaca köşesinde ücretsiz araçlar.
7. Son sayfa: "Okur Hattı" ile iletişim.

**İmza etkileşimler:**
- **Halftone portre:** Canvas'ta fotoğrafı nokta ızgarasına çevir; fare yakınında noktalar büyüsün (vanilla canvas).
- **"Son dakika" bandı:** Kırmızı şerit; CSS `@keyframes` marquee ile son video başlıkları akıyor. Hover'da duruyor.
- **Mürekkep basımı açılış:** Tek orkestre an. Sayfa önce gri "baskı provası", sonra mürekkep katmanları sırayla oturuyor (clip-path + mix-blend-mode: multiply, 900ms).
- Kâğıt katlama çizgisi `linear-gradient` ile ortada.

**Unutulmaz olan:** Türk gazete geleneği (logo şeridi, sürmanşet, "küçük ilanlar") kişisel siteye ironik ama sıcak bir dil getirir.

**Kaçın:** Skill'in 3. kümesi (her yere kıl çizgi, sıfır radius, sık sütun). Izgarayı bir hikâyeye bağla, mobilde tek sütuna düzgün çök. Gerçek bir gazete markasını taklit etme.

---

### 3. TERMİNAL — `omer@ankara:~$`

**Konsept:** Ziyaretçi Ömer'in terminaline bağlanır. Komutlar gerçekten çalışır ve "operatör yazılımcı" fikri birebir oynanır.

**Referanslar:** https://github.com/vikas2171/my-portfolio (vanilla CLI), https://github.com/Sigmakib2/CmdFolio (`gui` komutuyla normal görünüme geçiş), https://os.ryo.lu (AI'lı terminal fikri)

**Font:** **Martian Mono** (değişken genişlik; başlık bannerı 800 wdth 112, metin 400) + istenirse ASCII banner için **Kode Mono**.

**Renk (Gruvbox Dark esintisi, gerçek bir IDE teması):**
- `--bg #1D2021`
- `--fg #EBDBB2`
- `--yellow #FABD2F`
- `--aqua #8EC07C`
- `--red #FB4934`
- `--dim #928374`

**Layout:**
1. Tam ekran terminal, üstte `tmux` tarzı durum çubuğu (saat Ankara, `main` branch, "online").
2. Açılışta MOTD ve hero satırı.
3. Komutlar:
   - `hizmetler`: tablo çıktısı
   - `projeler --detay crm`
   - `davetiye` ve `egitim`: yeni sekmede /davetiye ve /egitim açar
   - `araclar`
   - `istatistik`: ASCII bar chart
   - `iletisim --whatsapp`: wa.me linkini açar
   - `claude "bana site yap"`: easter egg
   - `gui`: aynı içeriği düz HTML belge olarak gösterir (erişilebilirlik + SEO)
4. Altta tıklanabilir komut çipleri (mobil için klavyesiz kullanım).

**İmza etkileşimler:**
- **Gerçek komut satırı:** `<input>` + geçmiş (↑/↓), Tab tamamlama, `help`, `clear`. Vanilla JS, ~200 satır.
- **Ajan modu:** `ajan "web sitesi yap"` komutu, Claude Code benzeri adım adım tool-call log'u canlandırır (Read, Edit, Bash satırları). Ömer'in işini gösteren tek orkestre an.
- Çıktılar `<pre>` değil semantik HTML (tablo/liste) içinde ama mono stilde, ekran okuyucu dostu.
- CRT efektini çok hafif tut (scanline opacity .04) ya da hiç kullanma; reduced-motion'da imleç yanıp sönmesin.

**Unutulmaz olan:** "Yapay zekâyı yöneten yazılımcı" iddiası okunmaz, deneyimlenir.

**Kaçın:** Matrix yeşili, hacker kafatası, her şeyi yazı makinesi animasyonuyla yavaşlatmak (çıktı anında gelsin, yalnız ilk MOTD yazılsın). JS kapalıysa içerik görünmez kalmasın.

---

### 4. İSVİÇRE — Uluslararası Tipografik Stil posteri

**Konsept:** Site 1960'ların Zürih posteri gibi davranır: asimetrik 12 kolon ızgara, büyük grotesk, kırmızı-siyah-beyaz.

**Referanslar:** https://www.swissted.com (Swiss poster dili), https://www.swiss-typefaces.com, https://vercel.com/design (çağdaş ızgara disiplini)

**Font:** **Schibsted Grotesk** tek aile (900 dev başlık, 400 gövde). Alternatif: **Host Grotesk**.

**Renk:**
- `--white #FFFFFF`
- `--black #000000`
- `--red #E30613`
- `--grey #D6D6D6` (ızgara çizgileri, yalnız overlay'de)

**Layout:**
1. Hero ekranın sol 7 kolonuna yaslı, hero cümlesi 3 satıra kırılmış. Sağ alt köşede tek kırmızı daire, sayfanın tek geometrik öğesi.
2. Hizmetler tipografik tablo: kolon 1-3 başlık, 5-11 açıklama, 12 link.
3. Projeler poster dizisi: her biri tam ekran, farklı ızgara kompozisyonu.
4. İstatistikler: dev rakamlar (bilgi taşıdığı için sayı burada meşru), sola yaslı.
5. İletişim: dev e-posta adresi, tıklayınca kopyalanır.

**İmza etkileşimler:**
- **"G" tuşu ızgara overlay:** 12 kolon kırmızı ızgara görünür. Tasarımın disiplinini gösteren nerd detayı (CSS grid + `body.show-grid`).
- **Scroll ile kolon kayması:** Başlık satırları `animation-timeline: view()` ile farklı hızlarda yatay oturuyor, poster "diziliyor".
- **View Transitions:** Proje posterinden detaya geçişte başlık aynı öğe olarak büyüyor (`view-transition-name`).

**Unutulmaz olan:** Tek kırmızı daire ve aşırı disiplinli boşluk; sessizlikle güven verir.

**Kaçın:** Helvetica taklidini Inter ile yapmak, ortalı düzen, gölge ve radius.

---

### 5. BRÜTAL — Ham HTML, büyük cesaret

**Konsept:** "Yapay zekâ kodu yazar ama karar benim" tavrı. Çıplak HTML iskeleti, kalın çerçeveler, dev linkler, sert ofset gölgeler.

**Referanslar:** https://brutalistwebsites.com, https://mmm.page (sticker/drag kültürü), https://www.yugop.com (deneysel etkileşim)

**Font:** **Archivo** değişken (wdth 62–125; başlıklar 900 wdth 125, ara başlık 62 sıkışık) + **Space Mono** (yalnız kod parçaları).

**Renk:**
- `--white #FFFFFF`
- `--black #000000`
- `--yellow #FFE600`
- `--blue #0038FF` (klasik link mavisi, ziyaret edilmiş link mor #551A8B)

**Layout:**
1. Sayfanın tamamını kaplayan sarı blok, hero cümlesi devasa ve satırlar taşacak kadar büyük (`clip` ile kesik).
2. Hizmetler: her biri tam genişlik, 4px siyah çerçeveli satır. Hover'da arka plan siyaha döner.
3. Projeler: farklı boyda, kasten hizasız kutular.
4. "Sürükle beni" sticker yığını: platformlar ve istatistikler.
5. Footer: devasa WhatsApp butonu.

**İmza etkileşimler:**
- **Basılan butonlar:** `box-shadow: 6px 6px 0 #000`; `:active` anında `translate(6px,6px)` ve gölge 0.
- **Fizikli sticker'lar:** matter-js@0.20.0 ile YouTube/Instagram/TikTok/"15 yıl" sticker'ları sayfa altına düşer ve sürüklenir. reduced-motion'da statik.
- **İmleç metni:** İmleç yanında "tıkla", "kopyala", "aç" gibi bağlamsal metin.

**Unutulmaz olan:** Sözde "kötü" tasarımın kendinden emin hali; hiç kimse onu şablon sanmaz.

**Kaçın:** Okunabilirliği öldürmek (gövde 18px+, kontrast tam). Rastgele çok renk kullanma, 3 renkte kal.

---

### 6. MASAÜSTÜ 98 — "Başlat" menülü retro OS

**Konsept:** Site bir Windows 98 masaüstü. Simgeler: `Hizmetler.exe`, `Projeler` klasörü, `Davetiye.htm`, `Eğitim` CD'si, `Hakkımda.txt` (Not Defteri), `Kanal.wmv` (Media Player'da YouTube).

**Referanslar:** https://os.ryo.lu (github.com/ryokun6/ryos), https://dustinbrett.com (github.com/DustinBrett/daedalOS), https://poolsuite.net, https://posthog.com (OS metaforu, ticari site)

**Font:** Gövde **Pixelify Sans** (400/600), pencere başlığı **Silkscreen**, Not Defteri içeriği **VT323**. 98.css'in kendi piksel fontu Türkçe karakterleri garanti etmediği için `font-family`'yi ez.

**Renk:**
- `--teal #008080` (masaüstü)
- `--silver #C0C0C0`
- `--navy #000080` (aktif pencere başlığı)
- `--white #FFFFFF`
- `--black #000000`

**Layout:**
1. Açılış: kısa BIOS ekranı ("ERMİŞ BIOS v15.0, Bellek testi: 15 yıl içerik OK") → masaüstü.
2. Masaüstü simgeleri ve görev çubuğu: Başlat, saat, sistem tepsisinde WhatsApp simgesi.
3. Varsayılan açık pencere: Not Defteri'nde hero cümlesi + kısa bio.
4. Diğer pencereler: Gezgin'de proje dosyaları, Media Player'da son video, "Denetim Masası"nda hizmetler, "Ağ Bağlantıları"nda iletişim.
5. Mobil: tam ekran "uygulama" listesi (pencere yok, Windows CE tarzı).

**İmza etkileşimler:**
- 98.css@0.1.21 + sürüklenebilir pencereler (pointer events, z-index yığını), çift tık ile açma, simge seçme lasso'su.
- **BIOS → boot** tek orkestre an (≈2.5 sn, "Esc ile atla").
- **Easter egg:** `C:\>` komut istemi penceresi (yön 3'ün mini hali), Mayın Tarlası "AI çözsün" butonu, 404'te BSOD.
- Alternatif temalar: xp.css@0.2.6 / 7.css@0.17.0 ile "Görünüm" penceresinden tema değiştirme.

**Unutulmaz olan:** 15 yıllık içerik üreticisinin nostaljisi + oyun hissi; TikTok kitlesi bunu paylaşır.

**Kaçın:** Ağır sahte gecikmeler, mobilde pencere sürükletmek, her şeyi gizlemek (ilk ekranda hero okunmalı).

---

### 7. MODÜL — Teenage Engineering tarzı bento kontrol paneli

**Konsept:** Bento grid'i bir donanım cihazı gibi düşün. Her hücre bir modül: LCD ekran, düğme, fader, hoparlör ızgarası. Aynı kartlar değil, farklı malzemeler.

**Referanslar:** https://www.teenage.engineering (ürün panelleri ve dili), https://cosmos.so, https://jakub.kr (hassas mikro-etkileşim)

**Font:** **Doto** (dot-matrix LCD rakam ve metin) + **Instrument Sans** (etiketler, gövde).

**Renk:**
- `--alu #D9D9D6` (alüminyum gövde)
- `--black #000000`
- `--orange #FF4F00` (tek aktif düğme)
- `--lcd #C7D1B5` (LCD zemin)
- `--lcd-ink #2B3326`

**Layout:**
1. Masa üstünde duran tek bir "cihaz" (max 1200px, perspektifsiz, hafif gölgeli plaka).
2. Büyük LCD modülünde hero cümlesi kayan nokta-matris metin.
3. Fader modülleri: hizmetler, sürgüyle seçilir; seçili hizmet LCD'de açıklanır.
4. Kaset/disk modülü: son YouTube videosu (thumbnail + oynat düğmesi).
5. Sayaç modülü: içerik istatistikleri (7 segment).
6. Ankara saati modülü.
7. Turuncu "ARA" düğmesi: WhatsApp.
8. Altta ücretsiz araçlar için küçük "kartuş"lar.

**İmza etkileşimler:**
- **Fiziksel düğmeler:** `:active` ile 2px batma + Web Audio API ile 20ms "klik" sesi (varsayılan kapalı, hoparlör ikonuyla açılır).
- **Fader → içerik:** `<input type="range">` özel stil; değer değiştikçe LCD metni değişir (kullanıcı tetiklemeli hareket).
- Container queries ile modüller kendi boyutuna göre düzen değiştirir. Mobilde cihaz dikey "cep modeli"ne döner.

**Unutulmaz olan:** Bento klişesinin "ürün tasarımı" seviyesine çıkmış hali; dokunsal ve oyuncak gibi.

**Kaçın:** Eşit karolar, her karoda aynı radius ve gölge (4. AI kümesi), glass karolar.

---

### 8. GECE ATÖLYESİ — three.js ile Ankara'da bir masa

**Konsept:** Gece, Ankara silüeti önünde Ömer'in çalışma masası (low-poly 3D). Monitör kodu, kamera içeriği, küçük sunucu kulesi CRM'i, robot kol AI'yı temsil eder; tıklanan nesne bölümü açar.

**Referanslar:** https://henryheffernan.com (monitöre zoom), https://bruno-simon.com (github.com/brunosimon/folio-2025), https://threejs-journey.com

**Font:** **Unbounded** (başlık 700) + **Geist Mono** (HUD bilgileri, yalnız 3D üstü etiketlerde).

**Renk:**
- `--night #0B1A33` (gece mavisi, near-black değil)
- `--sodium #FF9E3D` (sokak lambası ışığı)
- `--screen #9FD7FF` (monitör ışığı)
- `--paper #F2F2F2` (panel metni)

**Layout:**
1. Tam ekran canvas. Hero cümlesi masa lambasının ışık halkasında 2D overlay olarak.
2. Scroll ile kamera yolculuğu: Monitör (yazılım/CRM) → robot kol (AI entegrasyon) → tarayıcı penceresi (web) → zarf (davetiye) → tahta (eğitim) → alet çantası (araçlar).
3. Her durakta yarı saydam olmayan, düz HTML panel.
4. Son durak: telefon nesnesi, WhatsApp.
5. "3D'yi kapat" butonu tam HTML sürümü verir.

**İmza etkileşimler:**
- three@0.170.0 (importmap) + GLTF masa sahnesi (Blender'da ≤1.5MB, Draco). GSAP 3.13 ScrollTrigger ile kamera `position/lookAt` keyframe'leri.
- **Lamba:** İmleç, masa lambasının yönünü hafifçe çeviriyor (raycaster değil, basit pointer → rotation lerp).
- Monitör ekranında gerçek DOM yerine canvas texture ile akan kod. Tıklayınca kamera ekrana dalıyor ve HTML projeler listesi açılıyor.
- Düşük GPU, reduced-motion ya da `navigator.connection.saveData` durumunda önceden render edilmiş poster görsel.

**Unutulmaz olan:** "Ankara'da gece çalışan yazılımcı" hikâyesi tek bir sahnede.

**Kaçın:** Uzay/küre/parçacık bulutu kliş, 10 MB üstü sahne, metni 3D içinde okunmaz yapmak.

---

### 9. KİNETİK — Harfler çalışır

**Konsept:** Tipografi tek kahraman. "YAZILIMCIYIM." kelimesi değişken font eksenleriyle nefes alır; scroll kelimeleri söker ve hizmet adlarına dönüştürür.

**Referanslar:** https://www.aristidebenoist.com, https://cydstumpel.nl, https://www.olivierlarose.com (scroll-driven type tutorial'ları), https://gsap.com/docs/v3/Plugins/SplitText/

**Font:** **Bricolage Grotesque** (opsz 12–96, wdth 75–100, wght 200–800; tek aile her şey). Alternatif: **Big Shoulders Display** (sıkışık dev başlık).

**Renk:**
- `--cobalt #1F3BFF` (tam ekran zemin)
- `--white #FFFFFF`
- `--signal #FF5C39` (tek bir anda kullanılan vurgu: imleç)
- `--black #000000` (koyu bölüm)

**Layout:**
1. Hero: ekran genişliğinde "YAZILIMCIYIM." Altında küçük cümle "Yapay zekâyla iş yapmanın pratik tarafını anlatıyorum."
2. Pin'lenmiş bölüm: scroll'da harfler dağılıp "CRM", "AI", "WEB", "DAVETİYE", "EĞİTİM", "ARAÇ" kelimelerine yeniden toplanıyor; her kelimede açıklama paragrafı.
3. Projeler: dev proje adları liste, hover'da kelimenin genişlik ekseni açılıyor ve küçük önizleme beliriyor.
4. İstatistikler: sayılar tipografik "ağırlık" olarak gösteriliyor (wght = değer).
5. İletişim: "YAZ." kelimesi, tıklanınca WhatsApp.

**İmza etkileşimler:**
- **İmleç → eksen:** İmlece mesafeye göre her harfin `font-variation-settings: "wght" x, "wdth" y` değeri değişir (Splitting.js 1.1.0 veya SplitText; rAF ile lerp).
- **Söküp yeniden kurma:** GSAP 3.13 SplitText + ScrollTrigger `scrub` ile harf FLIP'i. Tek orkestre an.
- CSS `animation-timeline: scroll()` ile marquee hızının scroll hızına bağlanması.
- `lang="tr"` ile `uppercase` kullan, İ/I doğru gelsin.

**Unutulmaz olan:** Türkçe kelimelerin (ğ/ş/İ dahil) fiziksel nesne gibi oynaması; video kurgucunun motion grafik refleksi.

**Kaçın:** Her paragrafı harf harf animasyonlamak, okunmayı geciktirmek, 4+ renk.

---

### 10. LİSTE — Rauno/Paco tarzı sessiz minimal

**Konsept:** 560px tek sütun, küçük punto, yalnız metin ve liste. Lüks olan sessizlik ve detay; sürprizler etkileşimde saklı.

**Referanslar:** https://rauno.me, https://paco.me (github.com/pacocoursey/paco), https://emilkowal.ski, https://leerob.com, https://antfu.me

**Font:** **Geist** (400/500, 15px gövde) + **Newsreader** italik (yalnız alıntı ve kısa notlar; vurgu değil ses farkı).

**Renk:**
- light: `--bg #FCFCFB`, `--fg #1A1A19`, `--muted #8A8A85`, `--line #EAEAE6`
- dark: `--bg #161615`, `--fg #EDEDEA`
- vurgu rengi yok

**Layout:**
1. İsim + tek cümle hero. Altında 3 satır bio.
2. "Ne yapıyorum": 6 satırlık liste (hizmet adı solda, tek cümle açıklama sağda).
3. "Seçili işler": yıl / ad / tür satırları.
4. "Yazılar ve videolar": son 5 içerik.
5. "Ölçüler": tek satırda istatistikler.
6. İletişim: "E-postayı kopyala" ve "WhatsApp'tan yaz" metin linkleri.

**İmza etkileşimler:**
- **⌘K / Ctrl+K komut menüsü:** Tüm bölümler, linkler ve kopyalama eylemleri (`<dialog>` + fuzzy filtre).
- **Hover önizleme:** Proje satırında imleci takip eden küçük görsel (`transform` + lerp). Dokunmatikte satır genişler.
- **View Transitions API:** Proje detayına geçişte başlık yerinde kalıp sayfa değişir (same-document `document.startViewTransition`).
- Kopyalama: tıklanınca link metni "Kopyalandı" olur (Rauno'nun Email davranışı).

**Unutulmaz olan:** Hiçbir şey bağırmaz; kalite her piksel aralığında hissedilir. Kurumsal müşteriye güven verir.

**Kaçın:** Boşluğu "eksik" hissettirmek. Mikro tipografi (tracking, optik hizalama, `text-wrap: pretty`) kusursuz olmalı. Inter'e kayma.

---

### 11. VAKA DOSYASI — Pudding tarzı scrollytelling

**Konsept:** Her proje bir hikâye: "Bir mobilya firması müşteri takibini Excel'de yapıyordu…" Scroll ilerledikçe yandaki sticky diyagram kurulur: veri akışı, CRM, AI katmanı.

**Referanslar:** https://pudding.cool, https://wattenberger.com, https://ciechanow.ski, https://nan.fyi

**Font:** **Literata** (gövde 19px, 1.6 satır aralığı) + **Familjen Grotesk** (diyagram etiketleri ve ara başlık 700).

**Renk:**
- `--paper #F3F5F7` (soğuk kâğıt)
- `--ink #14213D`
- `--teal #0F8B8D` (veri akışı)
- `--mustard #E9B44C` (AI katmanı)
- `--rose #C8553D` (sorun ve sürtünme)

**Layout:**
1. Hero: cümle + "3 vaka, 3 dakika" okuma vaadi.
2. Vaka 1, Özel CRM: sol metin adımları, sağda sticky SVG.
3. Vaka 2, AI entegrasyon: aynı kalıp.
4. Vaka 3, Web/Davetiye: aynı kalıp.
5. Ara bölüm: diğer hizmetler kısa liste (/egitim, araçlar).
6. "Nasıl çalışıyorum" 4 adımlı süreç (burada numara meşru).
7. İletişim: "Sizin vakanız ne?" ile WhatsApp.

**İmza etkileşimler:**
- **Sticky graphic + steps:** IntersectionObserver ile `data-step` değişimi. SVG düğümler `stroke-dashoffset` ile çizilir, veri noktaları `offset-path` üzerinde akar.
- **Önce/sonra sayaçları:** "Teklif hazırlama: 2 saat → 10 dk"; adım geldiğinde sayı yuvarlanır (gerçek veriyle).
- CSS `animation-timeline: view()` ile adım kartlarının opaklık geçişi (JS'siz yedek).
- Bölüm ilerleme çubuğu (scroll-timeline).

**Unutulmaz olan:** Hizmet satmak yerine çözümü öğretir; "pratik tarafını anlatıyorum" cümlesinin ta kendisi.

**Kaçın:** Uydurma metrik (müşteri onaylı veri yoksa nitel ifade), tek diyagramı her vakada tekrarlamak.

---

### 12. YAYIN — YouTube/içerik üreticisi stüdyosu

**Konsept:** Site bir canlı yayın stüdyosu. Hero, Ömer'in kendi video reel'i; bölümler "kanal"; istatistikler alt bant (lower-third).

**Referanslar:** https://mkbhd.com (içerik üreticisi kimliği), https://aliabdaal.com (creator + hizmet dengesi), https://www.nts.live (yayın akışı arayüzü)

**Font:** **Anton** (alt bant ve dev başlık) + **Onest** (gövde 400/600). Türkçe OK.

**Renk:**
- `--black #000000`
- `--white #FFFFFF`
- `--rec #FF2D2D` (REC ışığı, YouTube kırmızısından farklı ton)
- `--chroma #00B140` (chroma key yeşili, yalnız geçiş efekti)
- `--grey #2E2E2E`

**Layout:**
1. Hero: tam ekran sessiz otomatik oynayan 8-10 sn reel (`<video muted playsinline loop>`, poster görsel). Sol altta alt bant: "ÖMER FARUK ERMİŞ · Yazılımcı · Ankara" (burada bant yayın dilinin parçası). Sağ üstte REC + timecode.
2. "Yayın akışı" tablosu: hizmetler TV programı gibi saatlerle.
3. Kanal duvarı: YouTube, Instagram, TikTok, Threads (platform başına son içerik).
4. "Stüdyo arkası": nasıl çalışıyor, ekipman, AI iş akışı.
5. Projeler: "Yazılım bölümleri".
6. İletişim: "Canlı bağlantı: WhatsApp".

**İmza etkileşimler:**
- **Kanal değiştirme:** 1-6 tuşları ya da kumanda arayüzü bölümler arasında atlar. Geçişte 150ms canvas TV paraziti + kanal numarası OSD.
- **Timecode scroll:** Sağ üstte `00:03:41:12` sayfa scroll yüzdesine bağlı (scroll() timeline + JS).
- **Alt bant girişi:** Bölüm başlıkları yayın grafiği gibi wipe ile girer (clip-path). Tek tip hareket dili, her yerde tutarlı.
- YouTube embed'leri `lite-youtube` mantığıyla (tıklanınca iframe), performans için.

**Unutulmaz olan:** 15 yıllık içerik üreticisi kimliğini yazılımcılığın önüne değil yanına koyar; izleyicinin tanıdığı dünyadan girer.

**Kaçın:** YouTube arayüzünü birebir taklit etmek (marka ihlali + sıradan), otomatik sesli video.

---

### 13. ŞEKER — Açık pastel, oyuncu

**Konsept:** Sıcak, şakacı, çizimli bir dünya. Hizmetler sticker, istatistikler kurabiye kavanozu, imleç küçük bir robot el. Josh Comeau'nun "whimsy" ilkesi.

**Referanslar:** https://www.joshwcomeau.com, https://pablostanley.com, https://www.lynnandtonic.com (her sürüm yeni konsept)

**Font:** **Bricolage Grotesque** (başlık 800, opsz 96) + **Shantell Sans** (el yazısı notlar ve gövde vurgusu yerine "ses"; Turkish OK).

**Renk:**
- `--lilac #E9E3FF` (zemin)
- `--mint #C9F2DF`
- `--butter #FFE89A`
- `--tomato #FF6A4D` (aksiyon)
- `--ink #23201F`

**Layout:**
1. Hero: el çizimi Ömer avatarı (SVG) + cümle. Avatarın gözleri imleci takip eder.
2. Hizmetler: 6 farklı şekilli sticker (bilet = /egitim, zarf = /davetiye, dişli = CRM, beyin = AI, tarayıcı = web, alet = araçlar), farklı açılarla dağınık.
3. Projeler: polaroid fotoğraflar, el yazısı not.
4. İstatistikler: kavanozdaki "15 yıl" bilyeleri (fizik).
5. İletişim: dev domates rengi "WhatsApp'tan yaz".

**İmza etkileşimler:**
- **Göz takibi avatar:** SVG `<circle>` pupiller, `atan2` ile sınırlı hareket.
- **Bilye kavanozu:** matter-js@0.20.0; kavanoz görünüme girince platform bilyeleri düşer, sallanır.
- **Konfeti:** canvas-confetti@1.9.3 yalnız e-posta kopyalanınca ve WhatsApp tıklanınca (ödül anı). reduced-motion'da kapalı.
- Sticker hover: CSS spring hissi (`linear()` easing fonksiyonu ile overshoot).

**Unutulmaz olan:** Yazılımcı sitelerinin soğukluğuna karşı insani sıcaklık; davetiye müşterileri (düğün/nişan) için de çekici.

**Kaçın:** Krem + terracotta (1. AI kümesi), emoji ikonlar, çocuksu ve kurumsal güveni bozan aşırılık (proje bölümü ciddi kalsın).

---

### 14. UZAMSAL — visionOS esintili derinlik

**Konsept:** Ankara alacakaranlık manzarası önünde havada süzülen pencereler. Cam tek bir malzeme olarak gerçekten derinlik anlatır; fare/jiroskop parallax'ı mekânı hissettirir.

**Referanslar:** https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos, https://www.apple.com/apple-vision-pro/, https://www.thebrowser.company

**Font:** **Instrument Sans** (değişken wdth/wght; başlık 600, gövde 400) + **Instrument Serif** (yalnız hero cümlesinin ilk kelimesi değil, tüm hero; serif-sans gerilimi).

**Renk:**
- `--sky-top #2B3A67`
- `--sky-bottom #E8A87C` (alacakaranlık; tek doğal gradyan, manzaranın kendisi)
- `--glass rgba(255,255,255,.14)`
- `--glass-edge rgba(255,255,255,.35)`
- `--text #FFFFFF`
- `--deep #10162B`

**Layout:**
1. Tam ekran manzara fotoğrafı (Ankara siluetini Ömer çeker; yoksa illüstrasyon). Ortada tek ana pencere: hero cümlesi + kısa bio.
2. Alt "ornament" bar: Hizmetler / İşler / Kanal / İletişim.
3. Seçilen sekme yeni bir pencere olarak öne süzülür, öncekiler z ekseninde geri iter.
4. Projeler: yatay dizilmiş pencereler, ortadaki büyük.
5. İletişim: küçük "sistem bildirimi" penceresi.

**İmza etkileşimler:**
- **Gerçek derinlik:** `perspective: 1200px` + pencerelerde `translateZ`. Pointer/`deviceorientation` ile ±4deg parallax (lerp).
- **Gaze vurgusu:** Pencere üzerinde imleç konumunda yumuşak ışık (radial-gradient, CSS custom property `--mx/--my`). visionOS hover efektinin karşılığı.
- **View Transitions:** Ornament'tan pencere açılışında FLIP benzeri büyüme.
- `backdrop-filter: blur(30px) saturate(1.4)` yalnız pencerelerde. Desteklenmeyen tarayıcıda düz `--deep` zemin.

**Unutulmaz olan:** Glassmorphism'in neden var olduğunu (mekân ve katman) gösteren nadir, doğru kullanım.

**Kaçın:** Her karta cam, mor-mavi gradyan blob, okunurluk kaybı (cam üstü metin kontrastı AA olmalı, gerekirse cam koyulaşsın).

---

### 15. KAPAK — Editoryal dergi sayısı

**Konsept:** Site bir derginin kapağı ve içi. Kapak hikâyesi "Yapay zekâyla çalışmanın pratik tarafı", içerik sayfaları "İçindekiler"den açılıyor. Fotoğraf ağırlıklı, büyük serif.

**Referanslar:** https://www.craigmod.com, https://maggieappleton.com, https://p5aholic.me (editoryal-deneysel), https://www.typewolf.com (eşleşme referansı)

**Font:** **Fraunces** (değişken; kapak başlığında opsz 144 wght 900 + "SOFT" 100 "WONK" 1; gövdede opsz 14) + **Schibsted Grotesk** (künye, altyazı, menü).

**Renk:**
- `--white #FFFFFF` (kuşe kâğıt; krem değil)
- `--oxblood #5E1224` (logo ve başlık)
- `--sage #A8B5A0` (bölüm zeminleri)
- `--ink #1B1B1B` (yalnız gövde metni; başlıklar oxblood)
- `--photo-shadow #00000033`

**Layout:**
1. Kapak: tam yükseklikte Ömer portresi (gerçek fotoğraf şart), dergi logosu "ERMİŞ" portrenin arkasından geçiyor (z-index maske), kapak satırları köşelerde.
2. İçindekiler: sayfa numaralı liste (numaralar sayfa no olduğu için meşru).
3. Kapak konusu: hero cümlesinin uzun versiyonu, drop cap, pull quote.
4. "Hizmet rehberi": dergi içi rehber sayfası düzeni, iki kolon.
5. "Portfolyo": büyük fotoğraf + kısa metin sayfaları.
6. "Rakamlarla": istatistik sayfası.
7. Arka kapak: iletişim, "Abonelik" yerine WhatsApp.

**İmza etkileşimler:**
- **Logonun portre arkasından geçmesi:** Portrenin dekupe PNG katmanı logonun üstünde. Scroll'da logo hafif yükselir (`animation-timeline: scroll()`); derinlik illüzyonu tek orkestre an.
- **Sayfa çevirme:** İçindekiler'den bölüme View Transitions ile kayma ("sayfa çevirme" yönlü `::view-transition-old/new`).
- **Drop cap ve `initial-letter: 3`** (destek yoksa float yedeği). Pull quote'larda Fraunces WONK ekseni.

**Unutulmaz olan:** Kişisel markayı "dergiye kapak olmuş" seviyesinde sunar; YouTube kimliğiyle uyumlu ve medya ciddiyeti taşır.

**Kaçın:** Krem + terracotta + serif (1. AI kümesi; o yüzden beyaz + bordo + adaçayı), stok fotoğraf, her yerde italik vurgu.

---

### Yedek fikir: BLUEPRINT (mühendislik çizimi)

Mavi blueprint kâğıdı (`#0E3B6E` zemin, `#DCEBFF` çizgi, `#FFD23F` revizyon bulutu), **Chivo** + **Chivo Mono**. Site bir CRM sistem mimarisi çizimi: ölçü çizgileri, bileşen kutuları, revizyon tablosu. SVG çizgileri `animation-timeline: view()` ile çizilir. 11 numaralı yönle birleştirilebilir ya da onun yerine kullanılabilir.

### Farklılık matrisi (hızlı kontrol)

| # | Kod adı | Zemin | Ana font | Hareket motoru | Kitle hissi |
|---|---|---|---|---|---|
| 1 | Lab Defteri | grafit + kâğıt | Space Grotesk | rough-notation, view() | marka/teknik |
| 2 | Manşet | gazete grisi | Old Standard TT | canvas halftone | ironik/yerel |
| 3 | Terminal | Gruvbox | Martian Mono | vanilla CLI | geliştirici |
| 4 | İsviçre | beyaz | Schibsted Grotesk | view(), VT | kurumsal |
| 5 | Brütal | sarı/beyaz | Archivo wdth | matter-js | cesur |
| 6 | Masaüstü 98 | teal | Pixelify Sans | 98.css, drag | nostalji/viral |
| 7 | Modül | alüminyum | Doto + Instrument Sans | range/Web Audio | ürün tasarımı |
| 8 | Gece Atölyesi | gece mavisi | Unbounded | three.js + GSAP | wow |
| 9 | Kinetik | kobalt | Bricolage Grotesque | SplitText, eksen | motion |
| 10 | Liste | kırık beyaz | Geist | ⌘K, VT | sade/premium |
| 11 | Vaka Dosyası | soğuk kâğıt | Literata | IO + SVG | danışmanlık |
| 12 | Yayın | siyah | Anton + Onest | video, OSD | creator |
| 13 | Şeker | lila pastel | Bricolage + Shantell | matter-js, konfeti | sıcak/davetiye |
| 14 | Uzamsal | alacakaranlık | Instrument Sans/Serif | 3D CSS parallax | futuristik |
| 15 | Kapak | beyaz + bordo | Fraunces | scroll(), VT | medya/editoryal |

---

## C) Her varyantta olması gereken içerik

1. **Hero:** "Yazılımcıyım. Yapay zekâyla iş yapmanın pratik tarafını anlatıyorum." İsim: Ömer Faruk Ermiş, Ankara. Alt satır önerisi: "CRM ve yapay zekâ servisleri geliştiriyorum; kodu yapay zekâya yazdırıp yönetiyorum." ("operatör yazılımcı" fikri; kelime tercihi Ömer'e sorulsun).
2. **Hizmetler (6):**
   - Özel yazılım / CRM: işletmeye özel müşteri, teklif ve satış takibi
   - AI entegrasyon: mevcut sisteme yapay zekâ asistanı, otomasyon, doküman ve mesaj işleme
   - Web siteleri: hızlı, özgün kurumsal ve kişisel siteler
   - Dijital davetiye: düğün, nişan, etkinlik → **/davetiye**
   - Eğitimler: yapay zekâyla pratik çalışma eğitimleri → **/egitim**
   - Ücretsiz araçlar: tarayıcıda çalışan küçük araçlar (liste Ömer'den alınacak)
3. **Seçili projeler (3-5; Ömer onaylayacak):** Konelsis CRM (crm-backend + ai-service), SMS API (Java/Spring), dijital davetiye platformu, ücretsiz araçlar, varsa müşteri web siteleri. Her biri için sorun, çözüm, teknoloji ve sonuç (gerçek veri yoksa nitel). Görsel olarak ekran görüntüsü ya da kısa video.
4. **İçerik üretimi:**
   - 15 yıl içerik üretimi
   - YouTube **@ermisfaruk** (https://www.youtube.com/@ermisfaruk)
   - Instagram / Threads **@labfaruk** (https://www.instagram.com/labfaruk, https://www.threads.net/@labfaruk)
   - TikTok **@omerfarukermis** (https://www.tiktok.com/@omerfarukermis)
   - Takipçi/izlenme sayıları **Ömer'den gerçek rakamla** alınmalı, uydurma sayı yok. Son 3 video embed (tıklayınca yüklenen).
5. **Nasıl çalışıyorum (opsiyonel, 4 adım):** Dinle → Taslak/prototip (AI ile hızlı) → Geliştir ve test et → Teslim ve destek.
6. **İletişim:**
   - WhatsApp: https://wa.me/905535846263 (hazır mesaj: `?text=Merhaba%20%C3%96mer%2C%20...`)
   - E-posta: omerfarukermis171@gmail.com ("kopyala" + `mailto:`)
   - Sosyal linkler
7. **Teknik zorunluluklar:**
   - `lang="tr"`, meta açıklama, Open Graph görseli (her varyantın kendi OG'si)
   - favicon, JSON-LD `Person`
   - `prefers-reduced-motion`, `prefers-color-scheme` (yöne uygunsa)
   - Lighthouse ≥ 90, font `display=swap` + preconnect
   - JS kapalıyken içerik okunur kalmalı
