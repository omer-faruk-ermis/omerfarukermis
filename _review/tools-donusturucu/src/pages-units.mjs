/* Birim çevirici, hazır çift sayfaları, döviz çevirici, Romen rakamı */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const U = require("../../../assets/js/units.js");
const Roman = require("../../../assets/js/conv/roman.js");
const T = (cat, vals, a, b, o) => U.table(cat, vals, a, b, o);

const LANDINGS = [
  ["/birim-cevirici/", "Tüm birimler", "8 tür"],
  ["/cm-inc-cevirme/", "Cm ↔ inç", "uzunluk"],
  ["/kg-lb-cevirme/", "Kg ↔ pound", "ağırlık"],
  ["/mil-km-cevirme/", "Mil ↔ km", "uzunluk"],
  ["/fahrenheit-celsius-cevirme/", "°F ↔ °C", "sıcaklık"],
  ["/metrekare-donum-cevirme/", "m² ↔ dönüm", "alan"],
  ["/mb-gb-cevirme/", "MB ↔ GB", "veri"],
  ["/doviz-cevirici/", "Döviz çevirici", "canlı kur"],
];
const quickAside = (self) => `        <div class="panel">
          <h2 class="panel-title">Hazır çeviriciler</h2>
          <nav class="aside-links" aria-label="Hazır çeviriciler">
${LANDINGS.filter((l) => l[0] !== "/" + self + "/").map((l) => `            <a href="${l[0]}">${l[1]}<span>${l[2]}</span></a>`).join("\n")}
          </nav>
        </div>`;

function landing(o) {
  return {
    slug: o.slug, cat: "donusturucu", ctx: "hesap", crumb: o.crumb, app: o.app, title: o.title, desc: o.desc, h1: o.h1, lead: o.lead,
    scripts: ["/assets/js/units.js"],
    tool: `          <div id="uc"></div>
          <p class="uc-more"><a class="link-arrow" href="/birim-cevirici/">Başka birimler için birim çevirici</a></p>`,
    aside: quickAside(o.slug),
    prose: o.prose, faq: o.faq,
    js: `  var api = Units.mount(document.getElementById("uc"), { cat: "${o.cat}", from: "${o.from}", to: "${o.to}", value: ${o.value}, tabs: false, slug: "${o.slug}"${o.base ? ", base: " + o.base : ""} });`,
  };
}

const birim = {
  slug: "birim-cevirici", cat: "donusturucu", ctx: "hesap", crumb: "Birim çevirici", app: "Birim Çevirici",
  title: "Birim Çevirici – Uzunluk, Ağırlık, Sıcaklık, Alan Çevirme",
  desc: "Uzunluk, ağırlık, sıcaklık, alan, hacim, hız, veri ve zaman birimlerini anında çevirin. Dönüm, evlek, okka ve su bardağı gibi yerel ölçüler de var.",
  h1: "Birim çevirici",
  lead: "Sekiz ölçü türü, 90'a yakın birim. Bir kutuya yaz, diğeri anında dolsun; altta aynı değerin tüm birimlerdeki karşılığını gör.",
  scripts: ["/assets/js/units.js"],
  tool: `          <div id="uc"></div>`,
  aside: quickAside("birim-cevirici"),
  prose: `
          <h2>Birim çevirici nasıl kullanılır?</h2>
          <ol>
            <li>Üstteki sekmelerden ölçü türünü seç: uzunluk, ağırlık, sıcaklık, alan, hacim, hız, veri boyutu ya da zaman.</li>
            <li>Soldaki kutuya değeri yaz, yanındaki listeden birimini seç. Sağdaki kutu hedef birimdeki sonucu gösterir.</li>
            <li>Sağ kutuya yazarsan çeviri ters yönde çalışır. Ortadaki ok düğmesi iki birimi yer değiştirir.</li>
            <li>"Tüm birimlerde" listesindeki bir karta dokunursan o birim hedef olur.</li>
          </ol>
          <p>Ondalık için virgül de nokta da kullanabilirsin: <code>2,54</code> ve <code>2.54</code> aynı sayıdır. <code>1.500</code> gibi üç haneli gruplar binlik ayırıcı olarak okunur, yani bin beş yüz demektir.</p>

          <h2>Hangi birimler var?</h2>
          <table>
            <thead><tr><th>Tür</th><th>Birimler</th></tr></thead>
            <tbody>
              <tr><td>Uzunluk</td><td>nm, µm, mm, cm, dm, m, km, inç, ayak, yarda, mil, deniz mili</td></tr>
              <tr><td>Ağırlık</td><td>mg, g, kg, ton, ons, pound (libre), stone, karat, okka</td></tr>
              <tr><td>Sıcaklık</td><td>Celsius, Fahrenheit, Kelvin</td></tr>
              <tr><td>Alan</td><td>mm², cm², m², ar, evlek, dönüm, eski dönüm, hektar, km², inç², ayak², yarda², akre, mil²</td></tr>
              <tr><td>Hacim</td><td>mL, cL, L, m³, cm³, çay kaşığı, yemek kaşığı, su bardağı, sıvı ons, cup, pint, galon (ABD/İngiliz), varil</td></tr>
              <tr><td>Hız</td><td>m/s, km/sa, mph, knot, ft/s</td></tr>
              <tr><td>Veri</td><td>bit, bayt, KB, MB, GB, TB, PB, Kbit, Mbit, Gbit</td></tr>
              <tr><td>Zaman</td><td>ms, saniye, dakika, saat, gün, hafta, ay, yıl</td></tr>
            </tbody>
          </table>

          <h2>Türkiye'ye özgü ölçüler</h2>
          <p>Tapu ve tarla alım satımında hâlâ <b>dönüm</b> kullanılır. Bugünkü resmi karşılığı 1 dönüm = 1.000 m²'dir. Dönümün dörtte biri <b>evlek</b> (250 m²), onda biri <b>ar</b> (100 m²) eder. Bazı eski tapularda ve köy kayıtlarında geçen Osmanlı dönümü ise yaklaşık 919,3 m²'dir; listede "eski dönüm" olarak ayrıca bulunur. Ayrıntı ve tablo için <a href="/metrekare-donum-cevirme/">metrekare dönüm çevirme</a> sayfasına bak.</p>
          <p>Mutfak ölçülerinde su bardağı 200 mL, yemek kaşığı 15 mL, çay kaşığı 5 mL kabul edildi. Bu değerler tariflerde yaygın kullanılan ortalamalardır; evdeki bardak 180 ile 250 mL arasında değişebilir. Eski ağırlık birimi <b>okka</b> 1,2829 kg'dır.</p>

          <h2>Veri boyutunda 1024 mü 1000 mi?</h2>
          <p>Veri sekmesinde iki taban seçeneği var. Windows ve çoğu kullanıcı 1 GB = 1.024 MB hesabını bilir; disk üreticileri ve macOS ise 1 GB = 1.000 MB kullanır. 500 GB yazan bir diskin bilgisayarda yaklaşık 465 GB görünmesinin sebebi budur. İnternet hızındaki Mbit (megabit) her zaman 1000 tabanlıdır ve 8 bit 1 bayt eder: 100 Mbit/sn bağlantı saniyede en fazla 12,5 MB indirir. Daha fazlası için <a href="/mb-gb-cevirme/">MB GB çevirme</a> sayfası.</p>

          <h2>Sık kullanılan çeviriler</h2>
          <div class="cols-2">
          ${T("uzunluk", [1, 10, 100], "in", "cm")}
          ${T("agirlik", [1, 10, 100], "lb", "kg")}
          ${T("uzunluk", [1, 10, 100], "mi", "km")}
          ${T("sicaklik", [0, 37, 100], "c", "f")}
          </div>
          <p>Hesaplar tarayıcında yapılır; hiçbir değer sunucuya gönderilmez. Sonuçlar 10 anlamlı basamağa yuvarlanır, bu da günlük ve mühendislik kullanımı için fazlasıyla yeterlidir. Para birimi çevirmek istiyorsan <a href="/doviz-cevirici/">döviz çevirici</a>yi, yüzde hesapları için <a href="/yuzde-hesaplama/">yüzde hesaplama</a> aracını kullanabilirsin.</p>`,
  faq: [
    ["1 dönüm kaç metrekare?", "1 dönüm 1.000 metrekaredir. 1 dönüm aynı zamanda 4 evlek, 10 ar ve 0,1 hektar eder. Eski Osmanlı dönümü ise yaklaşık 919,3 metrekaredir."],
    ["1 inç kaç santimetre?", "1 inç tam olarak 2,54 santimetredir. Santimetreden inçe çevirmek için değeri 2,54'e bölün: 100 cm yaklaşık 39,37 inç eder."],
    ["Fahrenheit Celsius'a nasıl çevrilir?", "Fahrenheit değerinden 32 çıkarılır, sonuç 5/9 ile çarpılır. Örneğin 98,6 °F, (98,6 − 32) × 5/9 = 37 °C eder."],
    ["Birim çevirici internet olmadan çalışır mı?", "Sayfa bir kez açıldıktan sonra tüm hesaplar tarayıcında yapılır; değerler hiçbir sunucuya gönderilmez. Bağlantın kopsa da açık sekmede çevirmeye devam edebilirsin."],
  ],
  js: `  var q = new URLSearchParams(location.search), o = { slug: "birim-cevirici" };
  if (q.get("cat") && Units.CATS[q.get("cat")]) { o.cat = q.get("cat"); o.from = q.get("from"); o.to = q.get("to"); }
  if (q.get("v")) o.value = q.get("v");
  try { Units.mount(document.getElementById("uc"), o); } catch (e) { Units.mount(document.getElementById("uc"), { slug: "birim-cevirici" }); }`,
};

const cmInc = landing({
  slug: "cm-inc-cevirme", crumb: "Cm inç çevirme", app: "Cm İnç Çevirici", cat: "uzunluk", from: "in", to: "cm", value: 1,
  title: "Cm İnç Çevirme – İnç Kaç Cm? (Tablolu Hesaplama)",
  desc: "İnç cm ve cm inç çevirme aracı: 1 inç = 2,54 cm. Televizyon, telefon ekranı, jant ve pantolon bedeni için hazır tablo ve formül. Ücretsiz, anında sonuç.",
  h1: "Cm inç çevirme",
  lead: "1 inç = 2,54 cm. İnç yazarsan santimetreyi, santimetre yazarsan inçi anında görürsün; ekran, jant ve beden ölçüleri için tablo aşağıda.",
  prose: `
          <h2>İnç kaç cm?</h2>
          <p>1 inç tam olarak <b>2,54 santimetredir</b>. Bu değer 1959'dan beri uluslararası anlaşmayla sabittir, yani yuvarlama değil kesin karşılıktır. Formül iki yönde de basittir:</p>
          <ul>
            <li><b>İnçten cm'ye:</b> cm = inç × 2,54 → 55 inç × 2,54 = 139,7 cm</li>
            <li><b>Cm'den inçe:</b> inç = cm ÷ 2,54 → 30 cm ÷ 2,54 ≈ 11,81 inç</li>
          </ul>
          <p>İnç işareti olarak çift tırnak da kullanılır: <code>15"</code> on beş inç demektir. Kısaltması <code>in</code>'dir.</p>

          <h2>Televizyon ve telefon ekranında inç</h2>
          <p>Ekran boyutu köşegen uzunluğudur; genişlik değildir. 55 inç bir televizyonun köşeden köşeye ölçüsü yaklaşık 139,7 cm'dir. 16:9 oranlı bir ekranda genişlik köşegenin yaklaşık 0,87 katı, yükseklik 0,49 katıdır. Yani 55 inç TV'nin ekranı yaklaşık 121,8 cm genişliğinde ve 68,5 cm yüksekliğindedir; çerçeveyle birlikte birkaç santim daha ekle.</p>
          <div class="cols-2">
          ${T("uzunluk", [24, 32, 40, 43, 50, 55, 65, 75, 85], "in", "cm")}
          ${T("uzunluk", [5.5, 6.1, 6.7, 10, 13.3, 14, 15.6, 17, 27], "in", "cm")}
          </div>

          <h2>Jant, lastik ve pantolon bedeni</h2>
          <p>Araç jantı (16", 17", 18") ve bisiklet tekerleği (26", 27,5", 29") inçle anılır. 17 inç jant yaklaşık 43,2 cm çapındadır. Kot pantolonda W bel ölçüsünü, L ise iç bacak boyunu inç olarak verir: W32 L32 yaklaşık 81 cm bel ve 81 cm boy demektir. Beden alırken bel ölçünü mezurayla santim olarak alıp yukarıdaki kutuya yazman yeterli.</p>
          ${T("uzunluk", [26, 28, 30, 32, 34, 36, 38], "in", "cm")}

          <h2>Cm'den inçe hızlı tablo</h2>
          ${T("uzunluk", [1, 5, 10, 15, 20, 25, 30, 50, 100], "cm", "in")}
          <p>Ayak (feet) ve inç birlikte boy ölçüsünde kullanılır: 5 ft 9 in, 5 × 30,48 + 9 × 2,54 = 175,26 cm eder. Ayak, yarda ve diğer uzunluk birimleri için <a href="/birim-cevirici/">birim çevirici</a>yi kullanabilirsin.</p>`,
  faq: [
    ["1 inç kaç cm?", "1 inç tam olarak 2,54 santimetredir. Bu değer uluslararası anlaşmayla sabitlenmiştir, yuvarlanmış bir sayı değildir."],
    ["55 inç televizyon kaç cm?", "55 inç, köşegen olarak 139,7 cm eder. 16:9 oranlı ekranda bu yaklaşık 121,8 cm genişlik ve 68,5 cm yüksekliğe karşılık gelir."],
    ["Cm'yi inçe nasıl çeviririm?", "Santimetre değerini 2,54'e bölün. Örneğin 30 cm ÷ 2,54 ≈ 11,81 inç eder."],
  ],
});

const kgLb = landing({
  slug: "kg-lb-cevirme", crumb: "Kg lb çevirme", app: "Kg Pound Çevirici", cat: "agirlik", from: "lb", to: "kg", value: 1,
  title: "KG LB Çevirme – Pound Kaç Kg? (Libre Hesaplama)",
  desc: "Pound (lb, libre) kg ve kg pound çevirme: 1 lb = 0,45359237 kg. Spor salonu ağırlıkları, bagaj sınırı ve vücut ağırlığı için hazır tablo ve formül.",
  h1: "Kg lb çevirme",
  lead: "1 pound = 0,4536 kg, 1 kg = 2,2046 pound. Spor salonundaki plakalar, uçak bagajı ya da yurt dışından aldığın ürün için tek kutuda çevir.",
  prose: `
          <h2>1 pound kaç kg?</h2>
          <p>1 pound (lb) tam olarak <b>0,45359237 kilogramdır</b>. Ters yönde 1 kg yaklaşık <b>2,2046 pound</b> eder. Türkçede pound için "libre" de denir; kısaltması <code>lb</code> ya da çoğulu <code>lbs</code>'dir. Kısaltmanın kaynağı Latince <i>libra</i> kelimesidir.</p>
          <ul>
            <li><b>Pound'dan kg'a:</b> kg = lb × 0,45359237 → 150 lb ≈ 68,04 kg</li>
            <li><b>Kg'dan pound'a:</b> lb = kg ÷ 0,45359237 → 70 kg ≈ 154,32 lb</li>
          </ul>
          <p>Akılda kolay kalan kısa yol: pound değerini ikiye böl, sonucun %10'unu çıkar. 200 lb → 100 → 100 − 10 = 90 kg (gerçeği 90,72 kg). Hata payı %1'in altındadır.</p>

          <h2>Spor salonunda pound</h2>
          <p>Amerikan menşeli dambıl ve plakalar pound ile işaretlenir. 45 lb'lik olimpik plaka yaklaşık 20,4 kg'dır; bu yüzden "45'lik plaka" ile "20'lik plaka" neredeyse aynıdır. Antrenman kaydını kilogramla tutuyorsan aşağıdaki tablo işini görür.</p>
          <div class="cols-2">
          ${T("agirlik", [2.5, 5, 10, 25, 35, 45, 100, 135, 225], "lb", "kg")}
          ${T("agirlik", [1, 5, 10, 20, 50, 60, 70, 80, 100], "kg", "lb")}
          </div>

          <h2>Bagaj, kargo ve vücut ağırlığı</h2>
          <p>ABD ve İngiltere çıkışlı uçuşlarda bagaj sınırı genellikle 50 lb (22,7 kg) olarak yazılır; 23 kg sınırının pound karşılığıdır. Yurt dışı alışverişte ürün ağırlığı lb ile verildiyse kargo ücretini hesaplamadan önce kg'a çevirmek iyi olur. İngiltere'de vücut ağırlığı için <b>stone</b> da kullanılır: 1 stone = 14 lb = 6,35 kg. Ons (oz) ise poundun on altıda biridir, yani 28,35 gramdır.</p>
          ${T("agirlik", [1, 8, 16, 32], "oz", "g")}
          <p>Gram, ton, karat ve okka dahil diğer ağırlık birimleri için <a href="/birim-cevirici/">birim çevirici</a>ye, vücut ağırlığının boyuna göre değerlendirmesi için <a href="/vucut-kitle-indeksi-hesaplama/">vücut kitle indeksi hesaplama</a> aracına bakabilirsin.</p>`,
  faq: [
    ["1 pound kaç kg?", "1 pound (lb) tam olarak 0,45359237 kilogramdır, yuvarlanmış hâliyle 0,4536 kg. 1 kilogram ise yaklaşık 2,2046 pound eder."],
    ["lb ile lbs arasında fark var mı?", "Hayır. İkisi de pound demektir; lbs çoğul kullanımdır. 10 lb ve 10 lbs aynı ağırlığı, yaklaşık 4,54 kg'ı ifade eder."],
    ["45 lb plaka kaç kg?", "45 pound yaklaşık 20,41 kilogramdır. Bu yüzden 45 lb'lik olimpik plaka, 20 kg'lık metrik plakayla neredeyse aynı ağırlıktadır."],
  ],
});

const milKm = landing({
  slug: "mil-km-cevirme", crumb: "Mil km çevirme", app: "Mil Km Çevirici", cat: "uzunluk", from: "mi", to: "km", value: 1,
  title: "Mil Km Çevirme – 1 Mil Kaç Km? (mph Tablosu)",
  desc: "Mil km ve km mil çevirme: 1 mil = 1,609344 km. Deniz mili, mph hız dönüşümü, maraton ve yol tabelaları için hazır tablo. Ücretsiz, anında, kayıt yok.",
  h1: "Mil km çevirme",
  lead: "1 kara mili = 1,609 km, 1 deniz mili = 1,852 km. Mesafeyi yaz, karşılığı anında çıksın; hız için mph tablosu aşağıda.",
  prose: `
          <h2>1 mil kaç km?</h2>
          <p>1 mil (kara mili, <i>statute mile</i>) tam olarak <b>1,609344 kilometredir</b>. 1 km ise yaklaşık 0,6214 mil eder. İngiltere ve ABD'de yol tabelaları, araç göstergeleri ve koşu mesafeleri mille verilir.</p>
          <ul>
            <li><b>Milden km'ye:</b> km = mil × 1,609344 → 26,2 mil ≈ 42,16 km (maraton)</li>
            <li><b>Km'den mile:</b> mil = km ÷ 1,609344 → 10 km ≈ 6,21 mil</li>
          </ul>
          <p>Kafadan hesap için mil değerini 1,6 ile çarp: 50 mil → 80 km (gerçeği 80,47 km).</p>
          <div class="cols-2">
          ${T("uzunluk", [1, 3.1, 5, 10, 13.1, 26.2, 50, 100, 500], "mi", "km")}
          ${T("uzunluk", [1, 5, 10, 21.0975, 42.195, 100, 250, 500, 1000], "km", "mi")}
          </div>

          <h2>Deniz mili farklıdır</h2>
          <p>Denizcilik ve havacılıkta kullanılan <b>deniz mili</b> (nautical mile) 1.852 metredir, yani kara milinden yaklaşık %15 daha uzundur. Gemi ve uçak hızı da deniz mili/saat, yani <b>knot</b> ile ölçülür: 1 knot = 1,852 km/sa. Bir haritada "12 deniz mili karasuları" ifadesi 22,2 km'ye karşılık gelir.</p>
          ${T("uzunluk", [1, 3, 6, 12, 200], "nmi", "km")}

          <h2>mph ile km/sa dönüşümü</h2>
          <p>Hızda da aynı katsayı geçerlidir: km/sa = mph × 1,609344. ABD'de otoyol sınırı genellikle 65-70 mph'dir; bu da 105-113 km/sa eder. Yurt dışında araç kiraladıysan gösterge mph olabilir, dikkat et.</p>
          ${T("hiz", [20, 30, 50, 60, 70, 80, 100], "mph", "kmh")}
          <p>Diğer uzunluk ve hız birimleri (ayak, yarda, knot, m/s) için <a href="/birim-cevirici/">birim çevirici</a>yi kullanabilirsin. İki şehir arasındaki yolculuk süresini hesaplamak istersen önce mesafeyi km'ye çevir, sonra ortalama hıza böl: 300 km'yi 90 km/sa ortalamayla yaklaşık 3 saat 20 dakikada gidersin.</p>`,
  faq: [
    ["1 mil kaç km?", "1 kara mili tam olarak 1,609344 kilometredir. 1 deniz mili ise 1,852 kilometredir."],
    ["Maraton kaç mil?", "Maraton 42,195 km'dir; bu yaklaşık 26,2 mil eder. Yarı maraton 21,0975 km, yani yaklaşık 13,1 mildir."],
    ["60 mph kaç km/sa?", "60 mil/saat yaklaşık 96,56 km/sa eder. Hesap için mph değerini 1,609344 ile çarpın."],
  ],
});

const fc = landing({
  slug: "fahrenheit-celsius-cevirme", crumb: "Fahrenheit Celsius çevirme", app: "Fahrenheit Celsius Çevirici", cat: "sicaklik", from: "f", to: "c", value: 100,
  title: "Fahrenheit Celsius Çevirme – °F Kaç °C? (Formül)",
  desc: "Fahrenheit Celsius ve Celsius Fahrenheit çevirme: °C = (°F − 32) × 5/9. Vücut ısısı, fırın derecesi ve hava durumu için hazır tablo, Kelvin karşılığıyla.",
  h1: "Fahrenheit Celsius çevirme",
  lead: "°C = (°F − 32) × 5/9. Amerikan tarifindeki fırın derecesini, hava durumunu ya da ateş ölçümünü yaz, santigrat karşılığını hemen gör.",
  prose: `
          <h2>Fahrenheit'tan Celsius'a formül</h2>
          <p>Fahrenheit ölçeğinde su 32 °F'de donar, 212 °F'de kaynar; Celsius'ta (santigrat) bu noktalar 0 °C ve 100 °C'dir. Aradaki 180 derecelik aralık 100 dereceye karşılık geldiği için katsayı 100/180 = 5/9'dur.</p>
          <ul>
            <li><b>°F → °C:</b> °C = (°F − 32) × 5/9 → (350 − 32) × 5/9 ≈ 176,7 °C</li>
            <li><b>°C → °F:</b> °F = °C × 9/5 + 32 → 37 × 1,8 + 32 = 98,6 °F</li>
            <li><b>Kelvin:</b> K = °C + 273,15. Mutlak sıfır 0 K = −273,15 °C = −459,67 °F</li>
          </ul>
          <p>Kafadan yaklaşık hesap: Fahrenheit'tan 30 çıkar, ikiye böl. 80 °F → 25 °C (gerçeği 26,7 °C). −40 derecede iki ölçek eşittir.</p>

          <h2>Fırın dereceleri</h2>
          <p>Amerikan ve İngiliz tariflerinde fırın sıcaklığı genellikle Fahrenheit verilir. Türkiye'deki fırınlar Celsius gösterir. Aşağıdaki tablo en sık görülen değerleri içerir; fanlı fırında 10-20 °C düşük ayarlaman önerilir.</p>
          ${T("sicaklik", [250, 300, 325, 350, 375, 400, 425, 450, 475], "f", "c")}

          <h2>Vücut ısısı ve hava durumu</h2>
          <p>Ateş ölçerken normal vücut ısısı 36,1-37,2 °C, yani 97-99 °F aralığıdır. 100,4 °F (38 °C) ve üstü ateş kabul edilir. ABD hava durumu sitelerinde 90 °F görmek sıcak, 32 °F ve altı ise don demektir.</p>
          <div class="cols-2">
          ${T("sicaklik", [96.8, 98.6, 99.5, 100.4, 101.3, 102.2, 104], "f", "c")}
          ${T("sicaklik", [-10, 0, 10, 20, 25, 30, 40], "c", "f")}
          </div>
          <p>Kelvin dahil tüm sıcaklık dönüşümleri ve diğer ölçü türleri için <a href="/birim-cevirici/">birim çevirici</a>yi kullanabilirsin. Tarifteki ölçüleri de çevirmen gerekirse cup, ons ve su bardağı hacim sekmesinde bulunur.</p>`,
  faq: [
    ["Fahrenheit Celsius'a nasıl çevrilir?", "Fahrenheit değerinden 32 çıkarılır ve sonuç 5/9 ile çarpılır. Örneğin 212 °F, (212 − 32) × 5/9 = 100 °C eder."],
    ["350 derece Fahrenheit kaç Celsius?", "350 °F yaklaşık 176,7 °C eder. Fırın ayarında genellikle 175-180 °C kullanılır."],
    ["98,6 °F ateş mi?", "Hayır. 98,6 °F tam olarak 37 °C'dir ve normal vücut ısısıdır. 100,4 °F (38 °C) ve üzeri ateş sayılır."],
  ],
});

const donum = landing({
  slug: "metrekare-donum-cevirme", crumb: "Metrekare dönüm çevirme", app: "Metrekare Dönüm Çevirici", cat: "alan", from: "donum", to: "m2", value: 1,
  title: "Dönüm Metrekare Çevirme – 1 Dönüm Kaç m²?",
  desc: "Dönüm metrekare çevirme: 1 dönüm = 1.000 m², 1 evlek = 250 m², 1 ar = 100 m², 1 hektar = 10 dönüm. Tapu ve tarla alanı için hazır tablo ve hesaplama.",
  h1: "Metrekare dönüm çevirme",
  lead: "1 dönüm = 1.000 m² = 4 evlek = 10 ar. Tapudaki metrekareyi yaz, kaç dönüm ettiğini gör; hektar ve eski dönüm karşılığı da listede.",
  prose: `
          <h2>1 dönüm kaç metrekare?</h2>
          <p>Türkiye'de bugün kullanılan dönüm <b>1.000 metrekaredir</b>. Bu, kenarları yaklaşık 31,6 metre olan bir kareye denk gelir. Tapuda alan her zaman metrekare olarak yazılır; dönüm ise alım satım konuşmalarında ve ilanlarda kullanılan pratik birimdir.</p>
          <table>
            <thead><tr><th>Birim</th><th>Metrekare</th><th>Dönüm</th></tr></thead>
            <tbody>
              <tr><td>1 ar</td><td>100 m²</td><td>0,1 dönüm</td></tr>
              <tr><td>1 evlek</td><td>250 m²</td><td>0,25 dönüm</td></tr>
              <tr><td>1 dönüm</td><td>1.000 m²</td><td>1 dönüm</td></tr>
              <tr><td>1 hektar</td><td>10.000 m²</td><td>10 dönüm</td></tr>
              <tr><td>1 km²</td><td>1.000.000 m²</td><td>1.000 dönüm</td></tr>
              <tr><td>1 akre (acre)</td><td>4.046,86 m²</td><td>≈ 4,05 dönüm</td></tr>
            </tbody>
          </table>

          <h2>Metrekareden dönüme hızlı tablo</h2>
          <p>Metrekareyi dönüme çevirmek için 1.000'e böl: 3.750 m² = 3,75 dönüm, yani 3 dönüm 3 evlek. Ondalık kısmı evleğe çevirmek için 0,25'e böl.</p>
          <div class="cols-2">
          ${T("alan", [250, 500, 750, 1000, 1500, 2500, 5000, 7500, 10000], "m2", "donum")}
          ${T("alan", [0.5, 1, 2, 3, 5, 10, 20, 50, 100], "donum", "m2")}
          </div>

          <h2>Eski dönüm ve bölgesel farklar</h2>
          <p>1.000 m²'lik dönüm, 1930'lardaki ölçü reformuyla benimsenen "yeni dönüm"dür. Osmanlı döneminde dönüm 40 × 40 arşın olarak tanımlanırdı ve yaklaşık <b>919,3 m²</b> ederdi. Eski tapu kayıtlarında, miras paylaşımında ya da bazı köylerde bu değerle konuşulduğunu görebilirsin. Çeviricideki "eski dönüm" seçeneği bu hesabı yapar. Bazı yörelerde "büyük dönüm" gibi yerel tanımlar da vardır; resmi işlemlerde her zaman tapudaki metrekare esas alınır.</p>

          <h2>Tarla alırken alan hesabı</h2>
          <p>İlanda "5 dönüm tarla" yazıyorsa alanın 5.000 m² olması gerekir. Tapu Kadastro'nun Parsel Sorgu uygulamasında ada-parsel numarasıyla gerçek yüzölçümünü görebilirsin. Dönüm başı fiyat verildiyse toplam fiyatı bulmak için alanı dönüme çevirip fiyatla çarp; tapu masraflarını da hesaba katmak için <a href="/tapu-harci-hesaplama/">tapu harcı hesaplama</a> aracına bak.</p>
          <p>Hektar, akre ve metrik olmayan diğer alan birimleri için <a href="/birim-cevirici/">birim çevirici</a>nin alan sekmesini kullanabilirsin.</p>`,
  faq: [
    ["1 dönüm kaç metrekare?", "1 dönüm 1.000 metrekaredir. Eski Osmanlı dönümü ise yaklaşık 919,3 metrekaredir; resmi işlemlerde tapudaki metrekare esas alınır."],
    ["1 evlek kaç metrekare?", "1 evlek 250 metrekaredir, yani dönümün dörtte biri. 4 evlek 1 dönüm eder."],
    ["1 hektar kaç dönüm?", "1 hektar 10.000 metrekaredir ve 10 dönüme eşittir. 1 dönüm ise 0,1 hektardır."],
    ["Metrekareyi dönüme nasıl çeviririm?", "Metrekare değerini 1.000'e bölün. Örneğin 3.750 m² = 3,75 dönüm, yani 3 dönüm 3 evlek eder."],
  ],
});

const mbgb = landing({
  slug: "mb-gb-cevirme", crumb: "MB GB çevirme", app: "MB GB Çevirici", cat: "veri", from: "gb", to: "mb", value: 1,
  title: "MB GB Çevirme – 1 GB Kaç MB? (1024 ve 1000)",
  desc: "MB GB, KB MB ve GB TB çevirme: 1 GB = 1024 MB (Windows) ya da 1000 MB (üretici). Disk neden eksik görünür, internet hızı Mbit ve MB farkı, hazır tablo.",
  h1: "MB GB çevirme",
  lead: "1 GB = 1.024 MB mi, 1.000 MB mı? İkisi de doğru; hangi tabanın kullanıldığını seç, KB, MB, GB, TB ve bit karşılıklarını birlikte gör.",
  prose: `
          <h2>1 GB kaç MB?</h2>
          <p>Bilgisayar belleği ikili sistemle çalıştığı için geleneksel olarak 1 KB = 1.024 bayt, 1 MB = 1.024 KB, 1 GB = <b>1.024 MB</b> kabul edilir. Windows dosya boyutlarını bu şekilde gösterir. Disk ve USB bellek üreticileri ise SI önekleriyle hesaplar: 1 GB = <b>1.000 MB</b> = 1.000.000.000 bayt. Standartta ikili birimlerin adı KiB, MiB, GiB'dir; günlük kullanımda pek tutmadı.</p>
          <p>Çeviricideki "1024 (Windows)" ve "1000 (SI, üretici)" düğmeleri bu iki yaklaşım arasında geçiş yapar.</p>
          <table>
            <thead><tr><th>Dönüşüm</th><th>1024 tabanı</th><th>1000 tabanı</th></tr></thead>
            <tbody>
              <tr><td>1 KB</td><td>1.024 bayt</td><td>1.000 bayt</td></tr>
              <tr><td>1 MB</td><td>1.024 KB</td><td>1.000 KB</td></tr>
              <tr><td>1 GB</td><td>1.024 MB</td><td>1.000 MB</td></tr>
              <tr><td>1 TB</td><td>1.024 GB</td><td>1.000 GB</td></tr>
            </tbody>
          </table>

          <h2>500 GB disk neden 465 GB görünüyor?</h2>
          <p>Üretici 500 GB derken 500 × 1.000³ = 500.000.000.000 bayt kastediyor. Windows bunu 1.024³'e bölerek gösterdiği için 465,66 GB çıkar. Disk eksik değildir, sadece iki farklı hesap kullanılmıştır. Aşağıdaki tablo kutudaki rakamın bilgisayarda kaç görüneceğini verir.</p>
          <table>
            <thead><tr><th>Kutudaki boyut</th><th>Windows'ta görünen</th></tr></thead>
            <tbody>
${[64, 128, 256, 500, 512, 1000, 2000, 4000].map((g) => `              <tr><td>${U.fmt(g)} GB</td><td>${U.fmt(Math.round(U.convert("veri", g * 1e9, "b", "gb") * 100) / 100)} GB</td></tr>`).join("\n")}
            </tbody>
          </table>

          <h2>İnternet hızı: Mbit ile MB farkı</h2>
          <p>İnternet paketleri <b>megabit</b> (Mbps) ile satılır, indirme programları ise <b>megabayt</b> (MB/sn) gösterir. 1 bayt 8 bittir; bu yüzden 100 Mbps bağlantıda en iyi ihtimalle saniyede 12,5 MB indirirsin. 4 GB'lık bir dosya teorik olarak yaklaşık 5,5 dakikada iner; pratikte birkaç dakika daha ekle.</p>
          ${T("veri", [16, 35, 50, 100, 200, 500, 1000], "mbit", "mb", { base: 1000 })}

          <h2>Kotada ve telefonda MB GB</h2>
          <p>Mobil operatörler kotayı genellikle 1 GB = 1.024 MB üzerinden düşer. 10 GB'lık pakette yaklaşık 10.240 MB kullanım hakkın vardır. Ortalama bir video HD kalitede saatte 1-3 GB harcar; müzik akışı saatte 50-150 MB arasındadır. Daha küçük ve büyük birimler (bit, PB) ve diğer ölçü türleri için <a href="/birim-cevirici/">birim çevirici</a>ye bakabilirsin.</p>`,
  faq: [
    ["1 GB kaç MB?", "Windows ve operatörlerin kullandığı ikili hesapta 1 GB = 1.024 MB'tır. Disk üreticilerinin kullandığı SI hesabında ise 1 GB = 1.000 MB'tır."],
    ["1 TB kaç GB?", "İkili hesapta 1 TB = 1.024 GB, üretici hesabında 1.000 GB'tır. 1 TB'lık bir disk Windows'ta yaklaşık 931 GB görünür."],
    ["100 Mbps internet saniyede kaç MB indirir?", "1 bayt 8 bit olduğu için 100 Mbps bağlantı saniyede en fazla 12,5 MB indirir. Gerçek hız ağ yoğunluğuna göre biraz daha düşük olur."],
  ],
});

/* ------------------------- döviz ------------------------- */
const doviz = {
  slug: "doviz-cevirici", cat: "donusturucu", ctx: "hesap", crumb: "Döviz çevirici", app: "Döviz Çevirici",
  title: "Döviz Çevirici – Dolar, Euro, Sterlin TL Hesaplama",
  desc: "Güncel kurla döviz çevirici: dolar, euro, sterlin, frank, riyal ve 30'dan fazla para birimini TL'ye çevirin. ECB referans kuru, çevrimdışı son kur.",
  h1: "Döviz çevirici",
  lead: "Tutarı yaz, para birimlerini seç. Kurlar Avrupa Merkez Bankası'nın günlük referans kurudur ve son alınan kur cihazında saklanır, internet yokken de çalışır.",
  tool: `          <div class="dv" id="fx">
            <div class="field">
              <label for="fxAmt">Tutar</label>
              <input class="input input--lg fx-amount" id="fxAmt" inputmode="decimal" autocomplete="off" value="100">
            </div>
            <div class="uc-pair">
              <div class="uc-side"><label class="label" for="fxFrom">Çevrilecek</label><select class="select" id="fxFrom"></select></div>
              <button type="button" class="uc-swap" id="fxSwap" aria-label="Para birimlerini yer değiştir" title="Yer değiştir"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 4v16M7 4 3 8M7 4l4 4M17 20V4m0 16-4-4m4 4 4-4"/></svg></button>
              <div class="uc-side"><label class="label" for="fxTo">Hedef</label><select class="select" id="fxTo"></select></div>
            </div>
            <div class="fx-quick" role="group" aria-label="Hazır tutarlar"><button type="button" data-amt="1">1</button><button type="button" data-amt="100">100</button><button type="button" data-amt="500">500</button><button type="button" data-amt="1000">1.000</button><button type="button" data-amt="10000">10.000</button></div>
            <div class="fx-result" aria-live="polite">
              <span class="result-label" id="fxLabel">Sonuç</span>
              <span class="result-value" id="fxOut">—</span>
              <p class="fx-rate" id="fxRate"></p>
            </div>
            <div class="row between">
              <div class="fx-status" id="fxStatus"><span><i class="fx-dot is-old"></i>Kurlar yükleniyor…</span></div>
              <div class="row"><button type="button" class="btn btn--ghost btn--sm" id="fxCopy">Sonucu kopyala</button><button type="button" class="btn btn--ghost btn--sm" id="fxReload">Kurları yenile</button></div>
            </div>
            <p class="cv-note">Gösterilen kur, bankalar arası piyasaya yakın <b>referans (orta) kurdur</b>. Banka ve döviz bürolarının alış-satış kuru bundan farklıdır; gerçek işlemde makas ve komisyon eklenir.</p>
          </div>
          <div class="hc-section" style="margin-top:22px;display:grid;gap:12px">
            <h2 style="font-size:var(--fs-xl);margin:0">Güncel kurlar (TL karşılığı)</h2>
            <div class="hc-table-wrap" role="region" tabindex="0" aria-label="Döviz kurları tablosu"><table class="hc-table fx-table" id="fxTable"><thead><tr><th scope="col">Para birimi</th><th scope="col">1 birim</th><th scope="col">100 TL</th></tr></thead><tbody></tbody></table></div>
            <p class="cv-note" id="fxSrc"></p>
          </div>`,
  css: ["/assets/css/hesap-tools.css"],
  aside: `        <div class="panel">
          <h2 class="panel-title">Hızlı çiftler</h2>
          <div class="aside-links" id="fxPairs">
            <a href="?from=USD&amp;to=TRY" data-pair="USD-TRY">Dolar → TL<span>USD</span></a>
            <a href="?from=EUR&amp;to=TRY" data-pair="EUR-TRY">Euro → TL<span>EUR</span></a>
            <a href="?from=GBP&amp;to=TRY" data-pair="GBP-TRY">Sterlin → TL<span>GBP</span></a>
            <a href="?from=EUR&amp;to=USD" data-pair="EUR-USD">Euro → Dolar<span>EUR/USD</span></a>
            <a href="?from=SAR&amp;to=TRY" data-pair="SAR-TRY">Riyal → TL<span>SAR</span></a>
            <a href="?from=TRY&amp;to=USD" data-pair="TRY-USD">TL → Dolar<span>TRY</span></a>
          </div>
        </div>`,
  prose: `
          <h2>Döviz çevirici nasıl kullanılır?</h2>
          <ol>
            <li>Çevirmek istediğin tutarı yaz. 1.250,50 gibi Türkçe yazım da, 1250.50 da olur.</li>
            <li>"Çevrilecek" listesinden elindeki para birimini, "Hedef" listesinden karşılığını görmek istediğini seç.</li>
            <li>Sonuç kutusu tutarın karşılığını ve birim kuru gösterir. Ortadaki ok düğmesi yönü değiştirir.</li>
            <li>Alttaki tablodan bir satıra dokunursan o para birimi TL'ye çevrilecek şekilde seçilir.</li>
          </ol>

          <h2>Kurlar nereden geliyor?</h2>
          <p>Ana kaynak, Avrupa Merkez Bankası'nın (ECB) her iş günü Orta Avrupa saatiyle 16:00 civarında yayımladığı <b>referans kurlarıdır</b>. Bu veri <a href="https://frankfurter.dev" target="_blank" rel="noopener">Frankfurter</a> üzerinden alınır. ECB listesinde olmayan Suudi riyali, BAE dirhemi, Rus rublesi, Azerbaycan manatı, Kuveyt dinarı, Katar riyali ve Gürcü larisi için <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">ExchangeRate-API</a> kullanılır. Hafta sonu ve tatillerde ECB yeni kur yayımlamadığı için son iş gününün kuru görünür.</p>
          <p>Kurlar alındığı anda tarayıcının yerel deposuna kaydedilir. Bir sonraki ziyarette internet yoksa ya da kaynaklar yanıt vermezse son kaydedilen kurla hesaplamaya devam edersin; durum satırı kurun hangi tarihe ait olduğunu söyler.</p>

          <h2>Referans kur ile banka kuru farkı</h2>
          <p>Burada gördüğün kur alış ve satışın ortasına yakın teorik bir değerdir. Banka sana dolar satarken bu kurun üstünde, senden dolar alırken altında fiyat verir. Aradaki farka <b>makas</b> denir ve genellikle %0,5 ile %3 arasındadır; döviz bürolarında daha dar, havalimanlarında çok daha geniş olabilir. Örneğin referans kur 50,00 TL iken banka satış kuru 50,90 TL olabilir. 1.000 dolarlık bir alımda bu 900 TL fark eder.</p>
          <p>Resmi işlemlerde, faturada ve vergi beyanında Türkiye Cumhuriyet Merkez Bankası'nın ilan ettiği döviz alış kuru esas alınır. Bu araç bilgi ve tahmin amaçlıdır.</p>

          <h2>Dövizi TL'ye çevirme formülü</h2>
          <p>Hesap basit bir çarpmadır: <b>TL karşılığı = döviz tutarı × kur</b>. Tersi için böl: <b>döviz karşılığı = TL tutarı ÷ kur</b>. İki yabancı para arasında çeviri yaparken (ör. euro → dolar) önce ikisinin TL kuru bulunur, sonra oranlanır: 1 EUR = EUR/TRY ÷ USD/TRY dolar. Araç bunu senin yerine yapar.</p>
          <p>Yurt dışı alışverişte kart ekstresine yansıyacak tutar için bankanın kartlı işlem kurunu ve varsa yurt dışı işlem komisyonunu ekle. Maaş ya da fiyatın yüzde değişimini hesaplamak istersen <a href="/yuzde-hesaplama/">yüzde hesaplama</a>, KDV için <a href="/kdv-hesaplama/">KDV hesaplama</a> aracına bakabilirsin. Ölçü birimleri içinse <a href="/birim-cevirici/">birim çevirici</a> var.</p>`,
  faq: [
    ["Döviz çeviricideki kur güncel mi?", "Kurlar Avrupa Merkez Bankası'nın her iş günü yayımladığı referans kurlarıdır. Sayfa her açıldığında yeniden alınır; hafta sonu ve tatillerde son iş gününün kuru gösterilir."],
    ["Bu kurla bankadan döviz alabilir miyim?", "Hayır, gösterilen kur referans (orta) kurdur. Bankalar satışta bunun üstünde, alışta altında fiyat verir; aradaki makas genellikle yüzde 0,5 ile 3 arasındadır."],
    ["İnternet yokken döviz çevirici çalışır mı?", "Kurlar daha önce bir kez alındıysa evet. Son alınan kurlar tarayıcında saklanır ve bağlantı yokken bu kurlarla hesap yapılır; kurun tarihi ekranda yazar."],
    ["Riyal kaç TL nasıl hesaplanır?", "Çevrilecek para birimi olarak SAR (Suudi riyali), hedef olarak TRY seçin ve tutarı yazın. Riyal kuru ECB listesinde olmadığı için ExchangeRate-API'den alınır."],
  ],
  js: `  var $ = function (s) { return document.querySelector(s); };
  var EXTRA = ["SAR", "AED", "RUB", "AZN", "KWD", "QAR", "GEL"];
  var ORDER = ["TRY", "USD", "EUR", "GBP", "CHF", "JPY", "SAR", "AED", "RUB", "AZN", "CAD", "AUD", "CNY", "KWD", "QAR", "GEL", "SEK", "NOK", "DKK", "PLN", "RON", "HUF", "CZK", "BGN", "ILS", "INR", "KRW", "BRL", "MXN", "ZAR", "HKD", "SGD", "NZD", "THB", "IDR", "MYR", "PHP", "ISK"];
  var TABLE = ["USD", "EUR", "GBP", "CHF", "JPY", "SAR", "AED", "RUB", "AZN", "CAD", "AUD", "CNY", "KWD", "QAR", "SEK", "NOK", "DKK", "PLN"];
  var NAMES = { TRY: "Türk lirası", USD: "ABD doları", EUR: "Euro", GBP: "İngiliz sterlini", CHF: "İsviçre frangı", JPY: "Japon yeni", SAR: "Suudi riyali", AED: "BAE dirhemi", RUB: "Rus rublesi", AZN: "Azerbaycan manatı", CAD: "Kanada doları", AUD: "Avustralya doları", CNY: "Çin yuanı", KWD: "Kuveyt dinarı", QAR: "Katar riyali", GEL: "Gürcü larisi", SEK: "İsveç kronu", NOK: "Norveç kronu", DKK: "Danimarka kronu", PLN: "Polonya zlotisi", RON: "Rumen leyi", HUF: "Macar forinti", CZK: "Çek korunası", BGN: "Bulgar levası", ILS: "İsrail şekeli", INR: "Hindistan rupisi", KRW: "Güney Kore wonu", BRL: "Brezilya reali", MXN: "Meksika pesosu", ZAR: "Güney Afrika randı", HKD: "Hong Kong doları", SGD: "Singapur doları", NZD: "Yeni Zelanda doları", THB: "Tayland bahtı", IDR: "Endonezya rupisi", MYR: "Malezya ringgiti", PHP: "Filipin pesosu", ISK: "İzlanda kronu" };
  var KEY = "fx-cache-v1", data = null, used = false;
  var amt = $("#fxAmt"), from = $("#fxFrom"), to = $("#fxTo");
  var q = new URLSearchParams(location.search);
  function num(v) {
    var s = String(v || "").replace(/[\\s\\u00a0]/g, ""); if (!s) return NaN;
    if (s.indexOf(",") > -1) s = s.replace(/\\./g, "").replace(",", "."); else if (/^\\d{1,3}(\\.\\d{3})+$/.test(s)) s = s.replace(/\\./g, "");
    return /^\\d*\\.?\\d+$/.test(s) ? parseFloat(s) : NaN;
  }
  function f(n, d) { if (!isFinite(n)) return "—"; if (d == null) d = Math.abs(n) >= 100 ? 2 : Math.abs(n) >= 1 ? 4 : 6; return new Intl.NumberFormat("tr-TR", { minimumFractionDigits: Math.min(2, d), maximumFractionDigits: d }).format(n); }
  function opts(sel, val) {
    var list = ORDER.filter(function (c) { return !data || data.rates[c]; });
    sel.innerHTML = list.map(function (c) { return '<option value="' + c + '">' + c + " — " + (NAMES[c] || c) + "</option>"; }).join("");
    if (list.indexOf(val) > -1) sel.value = val;
  }
  function rate(a, b) { return data.rates[b] / data.rates[a]; } /* 1 a = ? b  (rates: 1 TRY = x) */
  function calc() {
    if (!data) return;
    var v = num(amt.value), a = from.value, b = to.value;
    if (amt.value.trim() !== "" && !isFinite(v)) amt.setAttribute("aria-invalid", "true"); else amt.removeAttribute("aria-invalid");
    var r = rate(a, b);
    $("#fxLabel").textContent = (isFinite(v) ? f(v, 2) : "—") + " " + a + " =";
    $("#fxOut").innerHTML = isFinite(v) ? f(v * r, 2) + " <small>" + b + "</small>" : "—";
    $("#fxRate").textContent = "1 " + a + " = " + f(r) + " " + b + "  ·  1 " + b + " = " + f(1 / r) + " " + a;
    try { history.replaceState(null, "", "?from=" + a + "&to=" + b + (isFinite(v) ? "&tutar=" + String(v).replace(".", ",") : "")); } catch (e) {}
    if (!used && isFinite(v) && window.UI) { used = true; setTimeout(function () { UI.track("tool_use", { tool: "doviz-cevirici" }); }, 1200); }
  }
  function table() {
    var tb = $("#fxTable tbody");
    tb.innerHTML = TABLE.filter(function (c) { return data.rates[c]; }).map(function (c) {
      var unit = c === "JPY" || c === "HUF" ? 100 : 1, tl = unit / data.rates[c];
      return '<tr data-cur="' + c + '"><th scope="row"><span class="fx-code">' + c + '</span><span class="fx-name">' + (NAMES[c] || c) + (data.extra && data.extra.indexOf(c) > -1 ? " *" : "") + "</span></th><td>" + (unit > 1 ? unit + " " + c + " = " : "") + f(tl, 4) + " TL</td><td>" + f(100 * data.rates[c], 2) + " " + c + "</td></tr>";
    }).join("");
  }
  function fdate(iso) { var p = String(iso).slice(0, 10).split("-"); return p.length === 3 ? new Date(+p[0], p[1] - 1, +p[2]).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : iso; }
  function status(kind, extraText) {
    var cls = kind === "live" ? "" : kind === "cache" ? " is-old" : " is-err";
    var t = kind === "live" ? "Güncel kur" : kind === "cache" ? "Çevrimdışı: kayıtlı kur" : "Kur alınamadı";
    var when = data ? " · " + fdate(data.date) + " tarihli · alındı " + new Date(data.fetched).toLocaleString("tr-TR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";
    $("#fxStatus").innerHTML = '<span><i class="fx-dot' + cls + '"></i>' + t + when + "</span>" + (extraText ? "<span>" + extraText + "</span>" : "");
    if (data) $("#fxSrc").innerHTML = (data.source === "ecb" ? "Kaynak: Avrupa Merkez Bankası referans kurları (frankfurter.dev)." + (data.extra && data.extra.length ? " * işaretli kurlar: <a href=\\"https://www.exchangerate-api.com\\" target=\\"_blank\\" rel=\\"noopener\\">Rates by Exchange Rate API</a>." : "") : "Kaynak: <a href=\\"https://www.exchangerate-api.com\\" target=\\"_blank\\" rel=\\"noopener\\">Rates by Exchange Rate API</a> (ECB kaynağına ulaşılamadı).") + " Kurlar bilgi amaçlıdır.";
  }
  function apply(d, kind) {
    var a = from.value || q.get("from") || "USD", b = to.value || q.get("to") || "TRY";
    data = d; opts(from, a); opts(to, b);
    if (from.value === to.value) to.value = from.value === "TRY" ? "USD" : "TRY";
    table(); calc(); status(kind);
  }
  function getJSON(u) { return fetch(u, { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function load() {
    $("#fxReload").disabled = true;
    Promise.allSettled([getJSON("https://api.frankfurter.dev/v1/latest?base=TRY"), getJSON("https://open.er-api.com/v6/latest/TRY")]).then(function (res) {
      var a = res[0].status === "fulfilled" && res[0].value && res[0].value.rates ? res[0].value : null;
      var b = res[1].status === "fulfilled" && res[1].value && res[1].value.result === "success" ? res[1].value : null;
      var d = null;
      if (a) {
        d = { source: "ecb", date: a.date, rates: Object.assign({ TRY: 1 }, a.rates), extra: [], fetched: Date.now() };
        if (b) EXTRA.forEach(function (c) { if (b.rates[c] && !d.rates[c]) { d.rates[c] = b.rates[c]; d.extra.push(c); } });
      } else if (b) {
        d = { source: "er", date: new Date(b.time_last_update_unix * 1000).toISOString().slice(0, 10), rates: Object.assign({}, b.rates, { TRY: 1 }), extra: [], fetched: Date.now() };
      }
      $("#fxReload").disabled = false;
      if (d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} apply(d, "live"); return; }
      var c = cached();
      if (c) apply(c, "cache");
      else { status("err", "İnternet bağlantını kontrol edip tekrar dene."); $("#fxOut").textContent = "—"; }
    });
  }
  function cached() { try { var c = JSON.parse(localStorage.getItem(KEY) || "null"); return c && c.rates ? c : null; } catch (e) { return null; } }

  opts(from, q.get("from") || "USD"); opts(to, q.get("to") || "TRY");
  if (q.get("tutar")) amt.value = q.get("tutar");
  var c0 = cached(); if (c0) apply(c0, "cache");
  load();
  amt.addEventListener("input", calc);
  from.addEventListener("change", calc); to.addEventListener("change", calc);
  $("#fxSwap").addEventListener("click", function () { var x = from.value; from.value = to.value; to.value = x; calc(); });
  $("#fxReload").addEventListener("click", load);
  $("#fxCopy").addEventListener("click", function () { if (data) UI.copy($("#fxLabel").textContent + " " + $("#fxOut").textContent + " (" + $("#fxRate").textContent.split("·")[0].trim() + ", " + fdate(data.date) + ")"); });
  document.querySelector(".fx-quick").addEventListener("click", function (e) { var b = e.target.closest("[data-amt]"); if (b) { amt.value = b.textContent; calc(); } });
  $("#fxTable").addEventListener("click", function (e) { var r = e.target.closest("[data-cur]"); if (!r) return; from.value = r.dataset.cur; to.value = "TRY"; calc(); amt.focus(); });
  $("#fxPairs").addEventListener("click", function (e) { var a = e.target.closest("[data-pair]"); if (!a || !data) return; e.preventDefault(); var p = a.dataset.pair.split("-"); from.value = p[0]; to.value = p[1]; calc(); });`,
};

/* ------------------------- Romen ------------------------- */
const romanRows = (list) => `<table><thead><tr><th>Sayı</th><th>Romen</th><th>Sayı</th><th>Romen</th></tr></thead><tbody>${list.reduce((acc, n, i) => { if (i % 2 === 0) acc.push([n]); else acc[acc.length - 1].push(n); return acc; }, []).map((r) => `<tr>${r.map((n) => `<td>${U.fmt(n)}</td><td><b>${Roman.toRoman(n)}</b></td>`).join("")}</tr>`).join("")}</tbody></table>`;
const romen = {
  slug: "romen-rakami-cevirme", cat: "donusturucu", ctx: "hesap", crumb: "Romen rakamı çevirme", app: "Romen Rakamı Çevirici",
  title: "Romen Rakamı Çevirme – Sayıyı Romen Rakamına Çevir",
  desc: "Sayıyı Romen rakamına, Romen rakamını sayıya çevirin (1-3999). Hatalı yazımı düzeltir, basamak basamak açıklar; dövme için tarihi Romen rakamıyla yazar.",
  h1: "Romen rakamı çevirme",
  lead: "Sayı yaz, Romen rakamını gör; Romen rakamı yaz, sayıya çevrilsin. Yanlış yazımı (IIII, IC gibi) yakalar ve doğrusunu söyler.",
  tool: `          <div class="dv">
            <div class="uc-pair">
              <div class="field"><label for="rNum">Sayı (1-3999)</label><input class="input input--lg" id="rNum" inputmode="numeric" autocomplete="off" value="2026"></div>
              <span class="uc-swap" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 4v16M7 4 3 8M7 4l4 4M17 20V4m0 16-4-4m4 4 4-4"/></svg></span>
              <div class="field"><label for="rRom">Romen rakamı</label><input class="input input--lg" id="rRom" autocomplete="off" autocapitalize="characters" spellcheck="false" style="text-transform:uppercase"></div>
            </div>
            <p class="dv-msg" id="rMsg" aria-live="polite"></p>
            <div><span class="label">Basamak basamak</span><div class="cv-steps" id="rSteps" style="margin-top:8px"></div></div>
            <div class="row"><button type="button" class="btn btn--ghost btn--sm" id="rCopy">Romen rakamını kopyala</button><button type="button" class="btn btn--ghost btn--sm" id="rYear">Bu yıl</button></div>
          </div>
          <div class="hc-section" style="margin-top:22px;display:grid;gap:12px">
            <h2 style="font-size:var(--fs-xl);margin:0">Tarihi Romen rakamına çevir</h2>
            <div class="dv-opts">
              <div class="field"><label for="rDate">Tarih</label><input class="input" type="date" id="rDate" value="2026-11-06"></div>
              <div class="field"><label for="rSep">Ayraç</label><select class="select" id="rSep"><option value=".">Nokta ( . )</option><option value=" • ">Orta nokta ( • )</option><option value=" - ">Tire ( - )</option><option value=" / ">Eğik çizgi ( / )</option><option value=" ">Boşluk</option></select></div>
              <div class="field"><label for="rOrder">Sıra</label><select class="select" id="rOrder"><option value="dmy">Gün.Ay.Yıl</option><option value="mdy">Ay.Gün.Yıl (ABD)</option><option value="ymd">Yıl.Ay.Gün</option></select></div>
            </div>
            <div class="result"><span class="result-label">Romen rakamıyla tarih</span><div class="cv-big" id="rDateOut" style="font-size:clamp(1.4rem,1rem + 2vw,2.2rem)"></div></div>
            <div class="row"><button type="button" class="btn btn--ghost btn--sm" id="rDateCopy">Tarihi kopyala</button></div>
          </div>`,
  css: ["/assets/css/hesap-tools.css"],
  scripts: ["/assets/js/conv/roman.js"],
  aside: `        <div class="panel">
          <h2 class="panel-title">7 sembol</h2>
          <table class="hc-table" style="min-width:0"><tbody>
            <tr><th scope="row">I</th><td>1</td></tr><tr><th scope="row">V</th><td>5</td></tr><tr><th scope="row">X</th><td>10</td></tr><tr><th scope="row">L</th><td>50</td></tr><tr><th scope="row">C</th><td>100</td></tr><tr><th scope="row">D</th><td>500</td></tr><tr><th scope="row">M</th><td>1.000</td></tr>
          </tbody></table>
        </div>`,
  prose: `
          <h2>Romen rakamları nasıl okunur?</h2>
          <p>Romen rakamlarında yedi sembol vardır: <b>I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1.000</b>. Semboller büyükten küçüğe yazılır ve değerleri toplanır: VIII = 5 + 1 + 1 + 1 = 8, MDCLX = 1.000 + 500 + 100 + 50 + 10 = 1.660.</p>
          <p>Küçük bir sembol büyük olanın <b>soluna</b> yazılırsa çıkarılır. Bu kural yalnız altı çiftte kullanılır:</p>
          <ul>
            <li>IV = 4, IX = 9</li>
            <li>XL = 40, XC = 90</li>
            <li>CD = 400, CM = 900</li>
          </ul>
          <p>Aynı sembol en fazla üç kez yan yana gelir (III = 3, XXX = 30). V, L ve D hiç tekrarlanmaz. Bu yüzden 4 "IIII" değil "IV", 99 "IC" değil "XCIX" yazılır. Araç standart dışı bir yazım gördüğünde değerini yine hesaplar ama doğru biçimini önerir. Saat kadranlarında geleneksel olarak IIII görebilirsin; bu bir istisna olarak kabul edilir.</p>

          <h2>Sayıyı Romen rakamına çevirme</h2>
          <p>Sayıyı basamaklarına ayır ve her basamağı ayrı yaz. 1987 için: 1.000 = M, 900 = CM, 80 = LXXX, 7 = VII. Yan yana koyunca <b>MCMLXXXVII</b> olur. Araçtaki "Basamak basamak" satırı bu ayrımı her sayı için gösterir.</p>
          ${romanRows([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 19, 20, 40, 50, 90, 100, 400, 500, 900, 1000])}

          <h2>Yıllar ve tarihler</h2>
          <p>Kitap baskı yılları, film sonu jeneriği, bina kitabeleri ve dövmelerde yıl Romen rakamıyla yazılır. Sık arananlar: 2000 = MM, 2024 = MMXXIV, 2025 = MMXXV, 2026 = <b>MMXXVI</b>. Doğum ya da evlilik tarihini dövme yaptıracaksan alttaki tarih çeviricisi gün, ay ve yılı ayrı ayrı çevirip seçtiğin ayraçla birleştirir: 6 Kasım 2026 → VI.XI.MMXXVI.</p>
          ${romanRows([1923, 1953, 1980, 1990, 1999, 2000, 2010, 2020, 2023, 2024, 2025, 2026])}

          <h2>Neden 3999'dan büyük sayı yok?</h2>
          <p>M en fazla üç kez yazıldığında 3.000'e ulaşılır ve 3.999 = MMMCMXCIX en büyük standart Romen sayısıdır. Daha büyük değerler için tarihte sembolün üstüne çizgi çekilerek bin katı ifade edilirdi (V̄ = 5.000) ama bu gösterim standart değildir. Sıfır ve negatif sayılar da Romen rakamlarında yoktur.</p>
          <p>Türkçede yüzyıllar (XXI. yüzyıl), padişah ve kral sıra adları (II. Mehmed), kitap bölümleri ve sınıf düzeyleri (IX. sınıf) Romen rakamıyla yazılır. Sıra bildirdiği için sonuna nokta konur. Sayıları yazıya dökmek için <a href="/sayiyi-yaziya-cevirme/">sayıyı yazıya çevirme</a> aracını kullanabilirsin.</p>`,
  faq: [
    ["2026 Romen rakamıyla nasıl yazılır?", "2026 Romen rakamıyla MMXXVI olarak yazılır: MM = 2000, XX = 20, VI = 6."],
    ["4 neden IIII değil de IV yazılır?", "Standart kurala göre aynı sembol en fazla üç kez yan yana gelir. 4, 5'ten 1 çıkarılarak IV şeklinde yazılır. Bazı saat kadranlarındaki IIII geleneksel bir istisnadır."],
    ["Romen rakamlarıyla yazılabilecek en büyük sayı kaçtır?", "Standart Romen rakamlarıyla yazılabilecek en büyük sayı 3999'dur ve MMMCMXCIX şeklinde yazılır. Sıfır ve negatif sayıların Romen rakamı karşılığı yoktur."],
    ["Tarih Romen rakamıyla nasıl yazılır?", "Gün, ay ve yıl ayrı ayrı çevrilip nokta ya da başka bir ayraçla birleştirilir. Örneğin 6 Kasım 2026, VI.XI.MMXXVI olarak yazılır."],
  ],
  js: `  var $ = function (s) { return document.querySelector(s); };
  var num = $("#rNum"), rom = $("#rRom"), msg = $("#rMsg"), steps = $("#rSteps"), used = false;
  function say(text, kind) { msg.className = "dv-msg" + (kind ? " dv-msg--" + kind : ""); msg.textContent = text; }
  function showSteps(n) { steps.innerHTML = n ? Roman.parts(n).map(function (p) { return "<span>" + p[0] + "<small>" + p[1].toLocaleString("tr-TR") + "</small></span>"; }).join("") : ""; }
  function track() { if (!used && window.UI) { used = true; setTimeout(function () { UI.track("tool_use", { tool: "romen-rakami-cevirme" }); }, 1200); } }
  function fromNum() {
    var s = num.value.trim().replace(/\\./g, "");
    if (!s) { rom.value = ""; showSteps(0); say("Bir sayı ya da Romen rakamı yaz."); return; }
    if (!/^\\d+$/.test(s)) { rom.value = ""; showSteps(0); num.setAttribute("aria-invalid", "true"); say("Yalnız tam sayı girilebilir (ör. 1987).", "err"); return; }
    num.removeAttribute("aria-invalid");
    try { var r = Roman.toRoman(+s); rom.value = r; showSteps(+s); say((+s).toLocaleString("tr-TR") + " = " + r, "ok"); track(); }
    catch (e) { rom.value = ""; showSteps(0); num.setAttribute("aria-invalid", "true"); say(e.message, "err"); }
  }
  function fromRom() {
    var s = rom.value.trim();
    if (!s) { num.value = ""; showSteps(0); say("Bir sayı ya da Romen rakamı yaz."); return; }
    try {
      var r = Roman.fromRoman(s);
      rom.removeAttribute("aria-invalid");
      if (r.value > 3999 || r.value < 1) { num.value = r.value; showSteps(0); say("Değer " + r.value + "; standart Romen rakamları 1-3999 arasıdır.", "err"); return; }
      num.value = r.value; showSteps(r.value); track();
      if (r.strict) say(s.toUpperCase() + " = " + r.value.toLocaleString("tr-TR"), "ok");
      else say(s.toUpperCase() + " standart yazım değil. Değeri " + r.value + " sayılır, doğru yazımı: " + r.canonical, "err");
    } catch (e) { num.value = ""; showSteps(0); rom.setAttribute("aria-invalid", "true"); say(e.message, "err"); }
  }
  function dateOut() {
    var v = $("#rDate").value, out = $("#rDateOut");
    if (!v) { out.textContent = "—"; return; }
    var p = v.split("-").map(Number), y = p[0], m = p[1], d = p[2], o = $("#rOrder").value, sep = $("#rSep").value;
    try {
      var parts = o === "mdy" ? [m, d, y] : o === "ymd" ? [y, m, d] : [d, m, y];
      out.textContent = parts.map(Roman.toRoman).join(sep);
    } catch (e) { out.textContent = "Yıl 1-3999 arasında olmalı"; }
  }
  num.addEventListener("input", fromNum);
  rom.addEventListener("input", fromRom);
  ["#rDate", "#rSep", "#rOrder"].forEach(function (s) { $(s).addEventListener("input", dateOut); $(s).addEventListener("change", dateOut); });
  $("#rCopy").addEventListener("click", function () { if (rom.value) UI.copy(rom.value.toUpperCase()); });
  $("#rDateCopy").addEventListener("click", function () { UI.copy($("#rDateOut").textContent); });
  $("#rYear").addEventListener("click", function () { num.value = new Date().getFullYear(); fromNum(); });
  var t = new Date(); $("#rDate").value = t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2);
  var q = new URLSearchParams(location.search);
  if (q.get("r")) { rom.value = q.get("r"); fromRom(); } else { if (q.get("n")) num.value = q.get("n"); fromNum(); }
  dateOut();`,
};

/* ek bölümler (400+ kelime hedefi) */
cmInc.prose += `
          <h2>Ölçerken nelere dikkat etmeli?</h2>
          <p>Cetvelin bir yüzü santim, diğer yüzü inç gösteriyorsa inç tarafındaki küçük çizgiler genellikle 1/8 ya da 1/16 inçtir. 3/8 inç gibi kesirli değerleri ondalığa çevirip (3 ÷ 8 = 0,375) kutuya yazabilirsin; sonuç 0,9525 cm olur. Vida, matkap ucu ve boru çapı gibi hırdavat ölçülerinde de bu kesirler sık geçer. 1/2 inç su borusu adını iç çapından alır, dış çapı yaklaşık 21 mm'dir; bu yüzden boru ve rakor alırken ölçüyü ürün kataloğundan da kontrol et.</p>`;
kgLb.prose += `
          <h2>Mutfakta ve etikette pound</h2>
          <p>Amerikan tariflerinde un, şeker ve et miktarı pound ya da ons ile verilir. 1 lb kıyma yaklaşık 454 gramdır, yani yarım kilodan biraz azdır. Yarım pound (½ lb) 227 gram, çeyrek pound hamburger köftesi yaklaşık 113 gramdır. Ambalajda "Net Wt 12 oz (340 g)" gibi iki birim birlikte yazar; yalnız ons yazıyorsa 28,35 ile çarpıp grama çevirebilirsin. Sıvı ons (fl oz) ise hacim birimidir ve ağırlıkla karıştırılmamalıdır; onun için birim çeviricinin hacim sekmesine bak.</p>`;
milKm.prose += `
          <h2>Koşu ve bisiklette mil</h2>
          <p>Koşu uygulamaları ve yarış takvimleri sık sık mille çalışır. 5K koşusu 3,1 mil, 10K koşusu 6,2 mildir. Tempo da dakika/mil olarak verilebilir: 8:00 dk/mil tempo yaklaşık 4:58 dk/km eder. Dakika/mil temposunu dakika/km'ye çevirmek için 1,609'a böl; tersi için çarp. Bisiklet bilgisayarı ya da akıllı saat yanlış birimde kaldıysa ayarlardan metrik sisteme geçmek en kolayıdır. Araç kiralarken de kilometre sınırının mil olarak yazılıp yazılmadığına bak: 100 mil günlük sınır yaklaşık 161 km eder.</p>`;
fc.prose += `
          <h2>Neden iki farklı ölçek var?</h2>
          <p>Fahrenheit ölçeğini 1724'te Daniel Gabriel Fahrenheit, Celsius ölçeğini 1742'de Anders Celsius tanımladı. Dünyanın neredeyse tamamı Celsius kullanırken ABD, Bahamalar, Belize ve birkaç küçük ülke günlük hayatta Fahrenheit'ı sürdürüyor. Bilimde ise mutlak sıfırdan başlayan Kelvin kullanılır; Kelvin'de derece işareti yoktur, 300 K diye yazılır. Fahrenheit'ta bir derecelik fark Celsius'takinin 5/9'u kadar olduğu için ABD hava durumu tahminleri daha "ince" görünür: 70 °F ile 75 °F arasındaki fark yalnız 2,8 °C'dir. Termometre, fırın ve klima ayarlarında hangi ölçeğin seçili olduğunu kontrol etmek, yanlış ayarın önüne geçer.</p>`;
donum.prose += `
          <h2>Dekar ve dönüm aynı mı?</h2>
          <p>Evet. Tarım istatistiklerinde ve resmi belgelerde dönüm yerine <b>dekar</b> (da) yazılır; 1 dekar = 1.000 m² = 1 dönümdür. TÜİK verimi "kg/dekar" olarak verir: dekar başına 400 kg buğday, dönüm başına 400 kg demektir. Hibe ve destek ödemeleri de dekar üzerinden hesaplanır. İmar planlarında ise alanlar genellikle metrekare ya da hektarla gösterilir; 2,5 hektarlık bir parsel 25 dönüm eder.</p>`;
mbgb.prose += `
          <h2>Fotoğraf ve video ne kadar yer kaplar?</h2>
          <p>Telefonla çekilen bir fotoğraf 2-5 MB, 4K bir dakikalık video 300-400 MB tutar. 128 GB'lık telefon belleğine kabaca 25.000 fotoğraf ya da 5-6 saat 4K video sığar; sistem dosyaları ve uygulamalar bu alanın 15-25 GB'ını baştan kullanır. E-posta eklerinde sınır genellikle 20-25 MB'tır; daha büyük dosyalar için bulut bağlantısı gerekir.</p>`;
doviz.prose += `
          <h2>Kurlar ne sıklıkla değişir?</h2>
          <p>Döviz piyasası hafta içi 24 saat açıktır ve fiyatlar her saniye değişir. Referans kur ise günde bir kez belirlenen sabit bir fotoğraftır; gün içindeki dalgalanmayı göstermez. Anlık işlem için bankanın mobil uygulamasındaki canlı kura bakmak gerekir.</p>`;

fc.prose += `
          <p>Not: Celsius ile santigrat aynı ölçektir; "derece santigrat" eski adıdır.</p>`;
donum.prose += `
          <p>Hesaplar tarayıcında yapılır ve tapu, emlak ya da kadastro kaydı yerine geçmez.</p>`;
mbgb.prose += `
          <p>Bu çevirici tamamen tarayıcında çalışır; yazdığın değerler hiçbir yere gönderilmez.</p>`;

export default [doviz, birim, cmInc, kgLb, milKm, fc, donum, mbgb, romen];
