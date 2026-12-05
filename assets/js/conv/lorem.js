/* Lorem ipsum + Türkçe dolgu metin üretici. Tohumlu rastgelelik (testte tekrar üretilebilir). Node'da da çalışır. */
(function (g, f) { var m = f(); if (typeof module === "object" && module.exports) module.exports = m; else g.Lorem = m; })(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var CLASSIC = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
  var LATIN = ("lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum " +
    "curabitur pretium tincidunt lacus nulla gravida orci a odio nullam varius turpis et commodo pharetra est eros bibendum elit nec luctus magna felis sollicitudin mauris integer in mauris eu nibh euismod gravida duis ac tellus et risus vulputate vehicula donec lobortis risus a elit etiam tempor ut ullamcorper ligula eu tempor congue eros est euismod turpis id tincidunt sapien risus a quam maecenas fermentum consequat mi donec fermentum pellentesque malesuada nulla a mi duis sapien sem aliquet nec commodo eget consequat quis neque aliquam faucibus elit ut dictum aliquet felis nisl adipiscing sapien sed malesuada diam lacus eget erat cras mollis scelerisque nunc nullam arcu aliquam consequat").split(" ");
  /* Anlamlı, nötr Türkçe cümleler: tasarım taslaklarında gerçek dilin uzunluk ve harf dağılımını gösterir */
  var TR = [
    "Sabah erkenden çıkan otobüs, şehrin dar sokaklarından geçerek limana ulaştı.",
    "Pazar yerinde domatesin kilosu dünkü fiyatın biraz altındaydı.",
    "Kütüphanenin üst katındaki masalar sınav haftasında hiç boş kalmaz.",
    "Yeni açılan fırın, mahallenin en çok konuşulan yeri oldu.",
    "Çay demlenirken pencereden yağmurun dinmesini izledik.",
    "Toplantı notları öğleden sonra ekip ile paylaşılacak.",
    "Bu hafta sonu sahil yolunda bisiklet turu düzenleniyor.",
    "Eski bir defterin arasından otuz yıllık bir fotoğraf çıktı.",
    "Sipariş ettiğin ürün yarın öğlene kadar kargoya verilecek.",
    "Kış gelmeden önce kalorifer peteklerinin havasını almak gerekiyor.",
    "Mutfaktaki dolabın menteşesi yine gevşemiş.",
    "Öğretmen, ödevlerin cuma gününe kadar teslim edilmesini istedi.",
    "Ankara'da akşam saatlerinde hava beklenenden daha soğuk oldu.",
    "Proje planı üç aşamaya bölündü ve her aşamanın sorumlusu belirlendi.",
    "Bahçedeki limon ağacı bu yıl ilk kez meyve verdi.",
    "Sınav sonuçları önümüzdeki salı günü açıklanacak.",
    "Kahvaltıda peynir, zeytin, domates ve sıcak simit vardı.",
    "Haritaya göre köye varmak için iki saat daha yürümemiz gerekiyor.",
    "Yeni telefonun pili bir günü rahatlıkla çıkarıyor.",
    "Belediye, parktaki oyun alanını baştan aşağı yeniledi.",
    "Raporun son sayfasında kullanılan kaynakların listesi yer alıyor.",
    "Akşam yemeğinden sonra herkes balkonda toplandı.",
    "Kitabın ikinci baskısında birkaç yazım hatası düzeltilmiş.",
    "Tren, yolculuğun yarısında kısa bir mola verdi.",
    "Fiyat listesi her ayın ilk günü güncelleniyor.",
    "Komşumuz, emekli olduktan sonra marangozluğa başladı.",
    "Kampanya yalnızca bu ayın sonuna kadar geçerli.",
    "Dağın eteklerindeki köylerde hâlâ taş evler bulunuyor.",
    "Hafta içi müşteri hizmetlerine sabah dokuzdan itibaren ulaşabilirsiniz.",
    "Çocuklar okul bahçesinde top oynarken zil çaldı.",
    "Sunumun ilk bölümü pazar araştırmasının sonuçlarını özetliyor.",
    "Kuru fasulyeyi bir gece önceden ıslatmak pişirme süresini kısaltır.",
    "Yeni mağaza, şehir merkezine yürüme mesafesinde açıldı.",
    "Uçağın kalkışı sis nedeniyle yarım saat ertelendi.",
    "Bu bölümde ürünün teknik özellikleri ayrıntılı olarak anlatılıyor.",
    "Annemin el yazısıyla tuttuğu tarif defteri hâlâ mutfakta duruyor.",
    "Sonbaharda ormandaki yaprakların rengi her gün biraz daha değişiyor.",
    "Başvuru formunu doldurduktan sonra onay e-postası gönderilir.",
    "Müze, pazartesi günleri ziyarete kapalıdır.",
    "Arkadaşım geçen yaz tek başına Karadeniz turuna çıktı.",
    "Ekibimiz, gelen her öneriyi tek tek değerlendiriyor.",
    "Karpuzun en tatlısı temmuz sonunda gelir derler.",
    "Gece boyunca yağan kar yolları beyaza bürüdü.",
    "Bu sayfadaki görseller yalnızca örnek amaçlıdır.",
    "Hesap özetini her ay e-posta ile almak için ayarlardan izin verin.",
    "Eski çarşıdaki bakırcı dükkânı üç kuşaktır aynı ailede.",
    "Tarlada çalışanlar öğle sıcağında ağaç gölgesinde dinlendi.",
    "Kullanım kılavuzunu kaybedenler dijital sürümü web sitesinden indirebilir.",
    "İskelede bekleyen martılar vapurun gelişini kolluyordu.",
    "Hafta sonu yapılacak bakım çalışması nedeniyle hizmet kısa süre aksayabilir."
  ];

  function rng(seed) {
    var s = seed == null ? Math.floor(Math.random() * 2147483646) + 1 : (seed % 2147483646) + 1;
    return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; };
  }
  var cap = function (w) { return w.charAt(0).toLocaleUpperCase("tr") + w.slice(1); };

  /* Latince cümle: 6-14 kelime, araya ara sıra virgül */
  function latinSentence(r) {
    var n = 6 + Math.floor(r() * 9), w = [];
    for (var i = 0; i < n; i++) w.push(LATIN[Math.floor(r() * LATIN.length)]);
    if (n > 8 && r() < 0.6) w[3 + Math.floor(r() * (n - 6))] += ",";
    return cap(w.join(" ")) + ".";
  }
  function trSentence(r, used) {
    if (used.length >= TR.length) used.length = 0;
    var i; do { i = Math.floor(r() * TR.length); } while (used.indexOf(i) > -1);
    used.push(i); return TR[i];
  }

  /* o: {type:"latin"|"tr", unit:"p"|"s"|"w", count, classic:true, seed, html:false} */
  function generate(o) {
    o = o || {};
    var r = rng(o.seed), count = Math.max(1, Math.min(o.count || 3, 500)), unit = o.unit || "p", tr = o.type === "tr", used = [];
    var sentence = function () { return tr ? trSentence(r, used) : latinSentence(r); };
    var first = true;
    var next = function () {
      if (first && !tr && o.classic !== false) { first = false; return CLASSIC; }
      first = false; return sentence();
    };
    if (unit === "w") {
      var words = [];
      while (words.length < count) words = words.concat(next().replace(/[.,]/g, "").split(" "));
      words = words.slice(0, count);
      var t = words.join(" ");
      if (!tr && o.classic !== false) t = t.replace(/^lorem/i, "Lorem");
      return o.html ? "<p>" + t + "</p>" : t;
    }
    if (unit === "s") {
      var ss = []; for (var i = 0; i < count; i++) ss.push(next());
      return o.html ? "<p>" + ss.join(" ") + "</p>" : ss.join(" ");
    }
    var ps = [];
    for (var p = 0; p < count; p++) {
      var len = 3 + Math.floor(r() * 4), s = [];
      for (var q = 0; q < len; q++) s.push(next());
      ps.push(s.join(" "));
    }
    return o.html ? ps.map(function (x) { return "<p>" + x + "</p>"; }).join("\n") : ps.join("\n\n");
  }
  function count(t) {
    var w = (String(t).replace(/<[^>]+>/g, " ").match(/[^\s]+/g) || []).length;
    return { words: w, chars: String(t).length };
  }
  return { generate: generate, count: count, CLASSIC: CLASSIC, TR: TR };
});
