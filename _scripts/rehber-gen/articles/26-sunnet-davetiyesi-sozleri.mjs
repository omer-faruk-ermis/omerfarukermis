import { cta, ad, note, steps, table, sozler } from "../lib.mjs";

const geleneksel = [
  { tag: "geleneksel", t: "Oğlumuz Yusuf Ali'nin sünnet düğününde sizleri de aramızda görmekten mutluluk duyarız.\n29 Ağustos 2027 Pazar, 14.00" },
  { tag: "geleneksel", t: "Küçük şehzademiz erkekliğe ilk adımını atıyor.\nBu mutlu günümüzü sizinle paylaşmak isteriz." },
  { tag: "geleneksel", t: "Sünnet sofrası kuruldu, davul zurna hazır.\nYusuf Ali'nin bu güzel gününde eksik olan bir tek sizsiniz." },
  { tag: "geleneksel", t: "Atalarımızdan kalan güzel bir geleneği, oğlumuzun sünnetini sevdiklerimizle birlikte kutlamak istiyoruz.\nTeşriflerinizi bekleriz." },
  { tag: "geleneksel", t: "Pelerini giyildi, şapkası takıldı, bir tek alkışınız eksik.\nOğlumuzun sünnet düğününe davetlisiniz." },
  { tag: "dini", t: "Peygamber Efendimizin sünnetini yerine getireceğimiz bu hayırlı günde, dualarınızla aramızda olmanızı rica ederiz.\nMevlid-i Şerif ve yemek ikram edilecektir." },
  { tag: "dini", t: "Rabbimizin bize emanet ettiği oğlumuzun sünnet merasimine, Mevlid-i Şerif ile başlayacağız.\nDualarınızı ve teşrifinizi bekleriz." },
  { tag: "dini", t: "Bir sünnet yerine getirilecek, bir dua edilecek, bir sofra kurulacak.\nHayır dualarınızla gelmenizi bekleriz." },
  { tag: "aile adına", t: "Torunumuz Yusuf Ali'nin sünnet düğününde, bizim sevincimize ortak olmanızı isteriz.\nDedesi ve ninesi" },
];

const cocuk = [
  { tag: "çocuk ağzından", t: "Ben büyüdüm!\nSünnet düğünüme seni de bekliyorum. Gelirken neşeni getir, gerisini ben hallederim.\nYusuf Ali" },
  { tag: "çocuk ağzından", t: "Bu pazar benim günüm!\nPelerinimi giydim, şapkamı taktım. Sen de gel, beraber oynayalım." },
  { tag: "çocuk ağzından", t: "Annem pasta yaptırdı, babam palyaço çağırdı, ben de seni çağırıyorum.\nSünnet düğünüme gelir misin?" },
  { tag: "çocuk ağzından", t: "Kahraman olmak kolay değil, ama ben hazırım!\nKahramanlar gününe davetlisin." },
  { tag: "çocuk ağzından", t: "Benim için kocaman bir gün.\nSen gelirsen daha da kocaman olur." },
  { tag: "eğlenceli", t: "Atlıkarınca kuruldu, pamuk şeker hazır, sihirbaz yolda.\nYusuf Ali'nin sünnet şenliğine bütün çocuklar davetli!" },
  { tag: "eğlenceli", t: "Davul çalacak, halay çekilecek, küçük bey kral gibi ağırlanacak.\nSiz de gelin, eğlence yarım kalmasın." },
  { tag: "eğlenceli", t: "Bugün sünnet, yarın futbol maçı!\nŞampiyonumuzu birlikte alkışlayalım." },
];

const modern = [
  { tag: "modern", t: "Yusuf Ali 7 yaşında ve büyük bir güne hazırlanıyor.\nSünnet kutlamasında seni de görmek isteriz.\n29.08.2027 · 14.00 · Meram Çınaraltı" },
  { tag: "modern", t: "Küçük bir bey, büyük bir kutlama.\nSünnet düğünümüze davetlisiniz." },
  { tag: "modern", t: "Mevlid, yemek, oyun ve müzik.\nOğlumuzun sünnet gününü bir bahçe şenliğinde kutluyoruz. Program ve konum davetiyede." },
  { tag: "modern", t: "Bazı günler fotoğraf albümünün ilk sayfasına girer.\nOğlumuzun sünnet günü onlardan biri olacak, sizi de o karede isteriz." },
  { tag: "kısa", t: "Sünnet düğünümüze davetlisiniz.\nYusuf Ali · 29 Ağustos Pazar · 14.00" },
  { tag: "kısa", t: "Maşallah, büyüdü!\nYusuf Ali'nin sünnet düğününde görüşmek dileğiyle." },
  { tag: "kısa", t: "Bir sünnet, bir şölen, bir ömür hatıra.\nSizi de bekliyoruz." },
  { tag: "iki kardeş", t: "Kardeşler Ömer ve Ali birlikte sünnet oluyor.\nİki kat sevincimizi sizinle paylaşmak isteriz." },
];

const whatsapp = [
  { tag: "whatsapp", t: "Merhaba, oğlumuz Yusuf Ali'nin sünnet düğünü 29 Ağustos Pazar günü 14.00'te. Sizi de aramızda görmek isteriz.\nProgram, konum ve katılım formu burada: [davetiye linki]" },
  { tag: "whatsapp", t: "Sevgili teyzeciğim, Yusuf Ali'nin sünnetine seni mutlaka bekliyoruz. Gelip gelemeyeceğini linkteki formdan bildirebilirsin, yol tarifi de orada: [davetiye linki]" },
  { tag: "whatsapp", t: "Komşularımız, pazar günü bahçede küçük bir sünnet kutlamamız var. Çocuklarınızla birlikte bekleriz.\nDetaylar: [davetiye linki]" },
  { tag: "hatırlatma", t: "Yarın Yusuf Ali'nin sünnet düğünü!\nMevlid 14.00'te başlıyor, konum için linke dokunman yeterli: [davetiye linki]" },
  { tag: "iş yeri", t: "Değerli çalışma arkadaşlarım, oğlumun sünnet düğününe sizleri de davet etmek isterim. Tarih, saat ve adres bilgisi davetiyede: [davetiye linki]" },
  { tag: "teşekkür", t: "Oğlumuzun sünnet düğününe katılarak, dualarınız ve hediyelerinizle sevincimizi paylaştığınız için çok teşekkür ederiz.\nYusuf Ali ve ailesi" },
];

export default {
  order: 26,
  featured: 7,
  slug: "sunnet-davetiyesi-sozleri",
  cat: "davetiye",
  keyword: "sünnet davetiyesi sözleri",
  secondary: ["sünnet davetiyesi yazıları", "sünnet düğünü davet mesajı", "kısa sünnet davetiyesi sözleri", "dini sünnet davetiyesi sözleri", "çocuk ağzından sünnet davetiyesi", "sünnet daveti whatsapp mesajı"],
  title: "Sünnet Davetiyesi Sözleri: 31 Kısa, Dini ve Eğlenceli Örnek",
  desc: "Sünnet davetiyesi sözleri: geleneksel, dini, çocuk ağzından, modern ve WhatsApp mesajı olarak 31 özgün örnek. Kopyala, ismi değiştir, gönder.",
  h1: "Sünnet davetiyesi sözleri: 31 kısa, dini ve eğlenceli örnek",
  crumb: "Sünnet davetiyesi sözleri",
  cardText: "Geleneksel, dini, çocuk ağzından ve WhatsApp mesajı: 31 özgün söz, tek dokunuşla kopyala.",
  lead: "Sünnet davetiyesinde iki şey aynı anda söylenir: ailenin sevinci ve hayırlı bir geleneğin yerine getirilmesi. Aşağıdaki metinleri bu yazı için ben yazdım; isimleri ve tarihi değiştirip kullanabilirsin. Her metnin yanında Kopyala düğmesi var.",
  short: `<p>Sünnet davetiyesine kısa bir davet sözü, çocuğun adı, tarih ve saat, mekân ve harita bilgisi, varsa program (mevlid, yemek, eğlence) ve davet eden ailenin adı yazılır. Dini bir ton için \"Peygamber Efendimizin sünnetini yerine getireceğimiz bu hayırlı günde\", eğlenceli bir ton için çocuk ağzından \"Sünnet düğünüme seni de bekliyorum\" gibi bir giriş seçebilirsin. Aşağıda 31 hazır örnek var.</p>`,
  body: `
<h2 id="ne-yazilir">Sünnet davetiyesine ne yazılır?</h2>
${table(["Bilgi", "Örnek", "Not"], [
  ["Davet sözü", "1-3 cümle", "Aşağıdaki örneklerden seç"],
  ["Çocuğun adı", "Yusuf Ali", "İki kardeş birlikte oluyorsa ikisinin adı"],
  ["Tarih ve saat", "29 Ağustos 2027 Pazar, 14.00", "Gün adını mutlaka yaz"],
  ["Program", "14.00 Mevlid · 15.00 Yemek · 16.30 Çocuk şenliği", "Misafir ne zaman gelmesi gerektiğini bilir"],
  ["Mekân", "Salon, kır bahçesi ya da ev adresi", "Harita linki ekle"],
  ["Davet eden", "Anne-baba adı ya da aile soyadı", "\"Hatice &amp; Mustafa Demirci\" gibi"],
  ["Katılım bildirimi", "Son tarih ve telefon ya da form", "Yemekli düğünde kişi sayısı önemli"],
])}
<p>Davetiyeyi kimin ağzından yazacağına baştan karar ver: aile adına mı, çocuğun ağzından mı? İkisini karıştırmak metni dağıtır. Çocuk ağzından yazılan metinler küçük yaştaki misafirler ve yakın akrabalar için sevimli durur; daha resmî bir misafir listesi için aile adına yazılan geleneksel metinler daha uygun.</p>

<h2 id="geleneksel">Geleneksel ve dini sünnet davetiyesi sözleri</h2>
<p>Büyüklerin ve geniş akraba çevresinin okuyacağı davetiyeler için. Mevlid okutulacaksa bunu davetiyede belirtmek, misafirin saatine göre gelmesini sağlar.</p>
${sozler(geleneksel, "sunnet")}

<h2 id="cocuk">Çocuk ağzından ve eğlenceli sözler</h2>
<p>Sünnet çocuğunun ağzından yazılan metinler, özellikle kuzenler ve arkadaşlar için davetiyeyi bir oyuna çeviriyor. Çocuğun gerçekten sevdiği bir şeyi (futbol, süper kahraman, bir çizgi film) metne eklemek onu kişisel yapar.</p>
${sozler(cocuk, "sunnet")}
${ad({ id: "davetiye" })}

<h2 id="modern">Modern ve kısa sözler</h2>
<p>Basılı kartta az yer varsa ya da davetiyeyi sade bir tasarımla yapıyorsan kısa metinler daha iyi durur. Ayrıntıları (program, harita) zaten dijital davetiyenin içinde verebilirsin.</p>
${sozler(modern, "sunnet")}

<h2 id="whatsapp">WhatsApp davet ve teşekkür mesajları</h2>
<p>Dijital davetiyeyi gönderirken linkin üstüne kısa ve kişisel bir mesaj yazmak, toplu gönderilmiş bir mesaj hissini azaltır. <code>[davetiye linki]</code> yazan yere kendi linkini yapıştır.</p>
${sozler(whatsapp, "sunnet")}
${note("<strong>Hediye ve takı notu yazılır mı?</strong> \"Takı takılacaktır\" gibi bir not davetiyede çoğu ailede hoş karşılanmaz. Takı merasimi yapılacaksa bunu programda \"takı töreni\" diye saat olarak belirtmek yeterli; misafir ne olacağını anlar.", "tip")}

<h2 id="program">Programlı sünnet davetiyesi örneği</h2>
<p>Sünnet düğünleri genellikle birkaç bölümden oluşur. Programı davetiyeye yazmak, mevlide yetişmek isteyen büyükler ile sadece eğlenceye gelecek gençlerin kendi saatini seçmesini sağlar.</p>
${table(["Saat", "Bölüm"], [
  ["14.00", "Mevlid-i Şerif"],
  ["15.00", "Yemek (etli pilav, keşkek, zerde)"],
  ["16.00", "Şehzade alayı: sünnet çocuğu atla bahçeyi turluyor"],
  ["16.30", "Çocuk şenliği: sihirbaz, oyunlar, pamuk şeker"],
  ["18.00", "Pasta, hediyeler ve takılar"],
], "Sünnet davetiyesi örneğimizdeki programdan.")}
<p>Bu programın canlı bir dijital davetiyede nasıl göründüğünü <a href="/davetiye/ornekler/sunnet-dugunu/">sünnet davetiyesi örneğinde</a> telefonundan açıp görebilirsin.</p>

<h2 id="ipuclari">Sünnet davetiyesi hazırlarken ipuçları</h2>
<ul>
<li><strong>Davetiyeyi 3-4 hafta önce gönder.</strong> Yaz aylarında düğün sezonu ve tatille çakışır; erken haber vermek katılımı artırır.</li>
<li><strong>Çocuklar için not ekle.</strong> Etkinlik çocuklara da açıksa \"Çocuklarınızla bekleriz\" yazmak ailelerin kafasındaki soruyu kapatır.</li>
<li><strong>Açık hava düğünlerinde B planını yaz.</strong> \"Hava yağışlı olursa salonda devam edeceğiz\" gibi bir cümle.</li>
<li><strong>Bir gün önce hatırlatma at.</strong> Yukarıdaki hatırlatma mesajı tam bunun için.</li>
<li><strong>Fotoğraf koyacaksan küçült.</strong> Telefon fotoğrafları 5-10 MB olabilir; <a href="/resim-kucultme/">resim küçültme</a> ile 300-500 KB'a indir.</li>
</ul>
<p>Sünnet mevlidini ayrı bir gün yapıyorsan <a href="/rehber/mevlut-davetiyesi-sozleri/">mevlüt davetiyesi sözleri</a> rehberindeki sünnet mevlidi metinlerine de bak. Dijital davetiyeyi kendin hazırlamak istiyorsan adımları <a href="/rehber/dijital-davetiye-nasil-hazirlanir/">dijital davetiye nasıl hazırlanır</a> rehberinde yazdım.</p>
`,
  faq: [
    { q: "Sünnet davetiyesine ne yazılır?", a: "Kısa bir davet sözü, çocuğun adı, tarih ve saat, mekân ve harita bilgisi, varsa mevlid, yemek ve eğlence programı, davet eden ailenin adı ve katılım bildirimi için bir tarih ya da telefon yazılır." },
    { q: "Kısa sünnet davetiyesi sözü örneği nedir?", a: "\"Maşallah, büyüdü! Yusuf Ali'nin sünnet düğününde görüşmek dileğiyle.\" ya da \"Bir sünnet, bir şölen, bir ömür hatıra. Sizi de bekliyoruz.\" gibi tek iki cümlelik metinler kısa davetiyeler için uygundur." },
    { q: "Dini sünnet davetiyesi sözü nasıl yazılır?", a: "\"Peygamber Efendimizin sünnetini yerine getireceğimiz bu hayırlı günde, dualarınızla aramızda olmanızı rica ederiz.\" gibi bir girişle başlayıp Mevlid-i Şerif okunacaksa saatini belirtmek yeterlidir." },
    { q: "Sünnet davetiyesi ne zaman gönderilir?", a: "Düğünden 3-4 hafta önce göndermek uygundur. Yaz aylarında ve bayram dönemlerinde daha erken haber vermek iyi olur. Düğünden bir gün önce kısa bir hatırlatma mesajı katılımı artırır." },
    { q: "Sünnet davetiyesi kimin adına gönderilir?", a: "Genellikle anne ve baba ya da aile soyadı adına gönderilir. Dede ve nine adına ya da çocuğun kendi ağzından yazılmış davetiyeler de kullanılır; önemli olan metnin tek bir ağızdan yazılmasıdır." },
  ],
  related: ["mevlut-davetiyesi-sozleri", "dogum-gunu-davetiye-sozleri", "dijital-davetiye-nasil-hazirlanir"],
  linkFrom: ["dugun-davetiyesi-sozleri", "dijital-davetiye-nasil-hazirlanir"],
  sideTool: { href: "/davetiye/ornekler/sunnet-dugunu/", name: "Sünnet davetiyesi örneği", desc: "Canlı örneği telefonunda aç", icon: "✉" },
  adSide: "davetiye",
  adCtx: "genel",
  endCta: cta({
    eyebrow: "Dijital davetiye",
    href: "/davetiye/",
    title: "Sünnet davetiyesi: müzik, program ve konum tek linkte",
    text: "Mevlid ve eğlence saatleri, harita, geri sayım ve WhatsApp'tan katılım formu. Temel 990 ₺, Standart 1.790 ₺, Premium 2.990 ₺ (ilk dönem, tek sefer). 48 saatte taslak, beğenmezsen ödeme yok.",
    btn: "Davetiye paketlerini gör",
    ghost: { href: "/davetiye/ornekler/sunnet-dugunu/", label: "Sünnet örneğini aç" },
    wa: "Merhaba Ömer, sünnet davetiyesi için bilgi almak istiyorum.",
  }),
};
