import { cta, ad, note, steps, table, sozler } from "../lib.mjs";

const soz = [
  { tag: "söz", t: "Ailelerimizin huzurunda söz kesiyoruz.\nBu küçük ama bizim için çok büyük günde yanımızda olun." },
  { tag: "söz", t: "Kızımız Ayşe ile Mehmet'in söz merasimine, yakınlarımızla birlikte sizleri de bekliyoruz.\n14 Mart 2027 Pazar, 15.00" },
  { tag: "söz", t: "Büyüklerimizin rızası alındı, şerbetler içilecek.\nSöz törenimizde sizi de aramızda görmek isteriz." },
  { tag: "söz", t: "Bir yüzük, bir dua, iki ailenin el sıkışması.\nSözümüze şahit olmanızı isteriz." },
  { tag: "söz", t: "Henüz nişan değil, ama artık resmen \"sözlüyüz\".\nBu güzel haberi evimizde, en yakınlarımızla kutlamak istiyoruz." },
  { tag: "söz", t: "Hayırlısıyla söz kesiyoruz.\nKüçük bir aile buluşması, sıcak bir sofra; sizin de olmanızı dileriz." },
  { tag: "söz", t: "İki ailenin aynı sofrada buluştuğu ilk gün.\nSöz merasimimize buyurun." },
];

const nisan = [
  { tag: "nişan", t: "Yüzüklerimizi takacağımız bu mutlu günde sizleri de aramızda görmek isteriz.\nAyşe & Mehmet\n17 Nisan 2027 Cumartesi, 19.00" },
  { tag: "nişan", t: "Bir kurdele kesilecek, iki yüzük takılacak.\nNişanımızda sizi de bekliyoruz." },
  { tag: "nişan", t: "Hayatımızı birleştirme yolunda ilk adımımızı atıyoruz.\nNişan törenimize teşriflerinizi rica ederiz." },
  { tag: "nişan", t: "Sevgimizi bir yüzükle mühürlüyoruz.\nBu anı sizinle paylaşmak istiyoruz." },
  { tag: "nişan", t: "Nişanlanıyoruz!\nDüğüne daha var, ama ilk kutlamayı sizinle yapmak istedik." },
  { tag: "nişan", t: "Ailelerimizin dualarıyla nişanlanıyoruz.\nMutluluğumuza ortak olmanız dileğiyle." },
  { tag: "nişan", t: "Yüzükler hazır, kurdele hazır, pasta hazır.\nBir tek sen eksiksin." },
  { tag: "nişan", t: "İki ayrı yoldan gelip aynı kapının önünde buluştuk.\nKapıyı birlikte açtığımız günde yanımızda olun." },
];

const aile = [
  { tag: "aile", t: "Kızımız Ayşe ile Sayın Yılmaz ailesinin oğlu Mehmet'in nişan törenine sizleri davet etmekten mutluluk duyarız.\nFatma & Ali Demir" },
  { tag: "aile", t: "Evlatlarımızın mutluluğu için attığımız bu ilk adımda dualarınızı ve varlığınızı yanımızda istiyoruz.\nDemir ve Yılmaz aileleri" },
  { tag: "aile", t: "Oğlumuz Mehmet'e Ayşe kızımızı istedik, aldık.\nŞimdi sıra nişanda.\nBu sevinçli günümüzde sizi de aramızda görmek isteriz." },
  { tag: "aile", t: "Rabbimin takdiriyle evlatlarımız birbirine söz verdi.\nNişan merasimimize teşrifinizi bekleriz." },
  { tag: "aile", t: "İki aile olarak yeni bir akrabalığın ilk gününü kutluyoruz.\nNişanımızda sizleri de görmek bizi çok mutlu eder." },
  { tag: "aile", t: "Kızımızın parmağına takılacak yüzüğe sizin de şahitliğiniz olsun.\nNişan törenimize davetlisiniz." },
];

const modern = [
  { tag: "modern", t: "Evet dedi.\nŞimdi sıra herkesin önünde yüzük takmakta.\nNişanımıza gel." },
  { tag: "esprili", t: "Mehmet diz çöktü, Ayşe biraz düşündü (çok az).\nNişanımızda bu hikâyeyi anlatacağız." },
  { tag: "modern", t: "Resmi kısmı kısa tutacağız, gerisi müzik ve sohbet.\nNişanımıza davetlisin." },
  { tag: "esprili", t: "Annelerimiz menüyü, babalarımız konuşmayı hazırladı.\nBize sadece gelmeniz kaldı." },
  { tag: "modern", t: "17.04.2027\nAyşe & Mehmet nişanlanıyor.\nO akşamı bize ayır." },
  { tag: "esprili", t: "\"Bu ikisi ne zaman nişanlanacak?\" sorusunun cevabı nihayet belli oldu.\nGel, kendi gözünle gör." },
];

const whatsapp = [
  { tag: "whatsapp", t: "Merhaba, 17 Nisan Cumartesi akşamı nişanımız var ve seni mutlaka aramızda görmek istiyoruz.\nSaat, adres ve katılım formu bu linkte: [davetiye linki]" },
  { tag: "whatsapp", t: "Sevgili teyzeciğim, Ayşe'nin nişanına seni bekliyoruz. Konum için linke dokunman yeterli, gelip gelemeyeceğini de oradan bildirebilirsin: [davetiye linki]" },
  { tag: "grup", t: "Müjde! Ayşe ile Mehmet nişanlanıyor.\n17 Nisan 2027 Cumartesi, 19.00\nDavetiye ve konum: [davetiye linki]" },
  { tag: "hatırlatma", t: "Nişanımıza 2 gün kaldı!\nHenüz katılım bildirmediysen davetiyedeki formdan iki dokunuşla bildirebilirsin: [davetiye linki]" },
  { tag: "söz", t: "Pazar günü evimizde küçük bir söz merasimi yapıyoruz, sadece en yakınlarımız olacak. Seni de aramızda görmek isteriz.\nAdres: [konum linki]" },
];

export default {
  order: 12,
  slug: "nisan-davetiyesi-sozleri",
  cat: "davetiye",
  keyword: "nişan davetiyesi sözleri",
  secondary: ["söz davetiyesi sözleri", "nişan davet mesajı", "nişan davetiye yazısı", "nişan davetiyesi metni"],
  title: "Nişan Davetiyesi Sözleri: 32 Özgün Söz ve Nişan Metni",
  desc: "Söz, nişan, aile ağzından, modern ve WhatsApp için 32 özgün nişan davetiyesi sözü. Söz ile nişan farkı, davetiyeye ne yazılır, tek dokunuşla kopyala.",
  h1: "Nişan davetiyesi sözleri: söz ve nişan için 32 metin",
  crumb: "Nişan davetiyesi sözleri",
  cardText: "Söz merasimi, nişan, aile ağzından ve WhatsApp için 32 davet metni.",
  lead: "Söz mü kesiyorsunuz, nişan mı yapıyorsunuz? İkisi aynı şey değil, davet dili de farklı. Aşağıda ikisi için ayrı yazdığım 32 metin var; beğendiğini kopyala, isim ve tarihi değiştir.",
  short: `<p>Nişan davetiyesi kısa bir davet sözü, çiftin ya da ailelerin adı, tarih ve saat, mekân ve katılım satırından oluşur. Örnek:</p>
<blockquote>"Yüzüklerimizi takacağımız bu mutlu günde sizleri de aramızda görmek isteriz. Ayşe &amp; Mehmet, 17 Nisan 2027 Cumartesi, 19.00"</blockquote>
<p>Söz merasimi daha küçük bir aile toplantısıdır; davet dili de daha sade olur.</p>`,
  body: `
<h2 id="soz-nisan-farki">Söz ile nişan arasındaki fark</h2>
<p>Davet metnini seçmeden önce bunu netleştirmek gerekiyor, çünkü misafir listesi ve ton buna göre değişiyor. Yöreden yöreye farklılık olsa da genel çerçeve şöyle:</p>
${table(["", "Söz", "Nişan"], [
  ["Ne zaman", "Kız isteme sonrası, aileler anlaşınca", "Sözden birkaç hafta ya da ay sonra"],
  ["Kimler gelir", "İki ailenin en yakınları (10-30 kişi)", "Akrabalar, arkadaşlar (50-300 kişi)"],
  ["Nerede", "Çoğunlukla evde", "Ev, salon, restoran ya da bahçe"],
  ["Ne yapılır", "Yüzük (bazen tek yüzük), şerbet, dua", "Yüzükler takılır, kurdele kesilir, yemek ve eğlence"],
  ["Davetiye", "Genelde yok; telefon ya da mesajla davet", "Basılı ya da dijital davetiye gönderilir"],
])}
<p>Bazı aileler söz ve nişanı birleştiriyor, bazıları sözü hiç yapmıyor. Kendi ailenizde nasıl yapılıyorsa öyle davet edin; aşağıda her iki duruma da metin var.</p>

<h2 id="soz">Söz merasimi için davet sözleri</h2>
<p>Küçük, sıcak, aile içi. Söz için basılı davetiye nadiren hazırlanıyor; bu metinler daha çok mesaj ya da küçük bir dijital kart için.</p>
${sozler(soz, "nd")}

<h2 id="nisan">Nişan davetiyesi sözleri</h2>
<p>Çiftin kendi ağzından, her yaştan misafire uygun nişan metinleri.</p>
${sozler(nisan, "nd")}
${ad({ id: "davetiye" })}

<h2 id="aile">Aile ağzından nişan davetiyesi metinleri</h2>
<p>Nişanda davetin aileler adına yapılması hâlâ çok yaygın. İmzaya anne-baba adlarını ya da iki ailenin soyadını yazabilirsin.</p>
${sozler(aile, "nd")}
${cta({
  eyebrow: "Dijital davetiye",
  href: "/davetiye/ornekler/nisan/",
  title: "Nişan davetiyesi nasıl görünür, telefonunda aç",
  text: "Zarf açılışı, geri sayım, salonun konumu ve WhatsApp'tan katılım formu tek linkte. Seçtiğin sözü koyup 48 saatte taslağını hazırlıyorum; önce taslak, beğenmezsen ödeme yok.",
  btn: "Nişan davetiyesi örneğini aç",
  ghost: { href: "/davetiye/", label: "Paketler ve fiyatlar" },
  wa: "Merhaba Ömer, nişan davetiyesi için bilgi almak istiyorum.",
})}

<h2 id="modern">Modern ve esprili nişan sözleri</h2>
<p>Arkadaşlara giden davette ya da gençlerin ağırlıkta olduğu bir nişanda bunlar daha iyi çalışır.</p>
${sozler(modern, "nd")}

<h2 id="whatsapp">WhatsApp için kısa nişan davet mesajları</h2>
<p>Nişan davetinin büyük kısmı artık mesajla yapılıyor. [davetiye linki] yazan yere kendi linkini koy; büyüklere gönderirken başına adıyla hitap etmeyi unutma.</p>
${sozler(whatsapp, "nd")}

<h2 id="ne-yazilir">Nişan davetiyesine ne yazılır?</h2>
${steps([
  { t: "Davet sözü.", d: "Yukarıdakilerden biri. 1-3 cümle yeterli." },
  { t: "Kim davet ediyor.", d: "Çiftin adları (Ayşe &amp; Mehmet) ya da ailelerin adları. İkisini karıştırma." },
  { t: "Tarih, gün ve saat.", d: "17 Nisan 2027 Cumartesi, saat 19.00. Gün adını mutlaka yaz." },
  { t: "Mekân ve harita.", d: "Ev nişanında apartman, kat ve daire numarası; salonda salonun tam adı ve harita bağlantısı." },
  { t: "Katılım bildirimi.", d: "\"Lütfen 10 Nisan'a kadar haber veriniz.\" Yemekli nişanlarda kişi sayısı için önemli." },
])}
${note("<strong>Takı ve hediye notu yazılır mı?</strong> Davetiyeye \"takı takılacaktır\" gibi bir not yazmak çoğu yerde hoş karşılanmıyor; misafir bunu zaten biliyor. Hediye listesi ya da IBAN paylaşmak istiyorsanız bunu davetiyenin kendisine değil, soranlara ayrıca iletmek daha zarif durur.", "tip")}

<h2 id="zamanlama">Ne zaman gönderilmeli?</h2>
<p>Nişan davetiyesi için 2-3 hafta önce iyi bir zaman. Şehir dışından gelecek akrabalar varsa bir ay önceden haber ver. Söz için genelde bir hafta yeterli; zaten çoğu zaman telefonla, kısa bir mesajla davet ediliyor. Nişandan bir iki gün önce kısa bir hatırlatma mesajı, unutkan misafirleri yakalar.</p>
<p>Düğün davetiyesi için metin arıyorsan <a href="/rehber/dugun-davetiyesi-sozleri/">düğün davetiyesi sözleri</a>, kına için <a href="/rehber/kina-gecesi-davetiye-sozleri/">kına gecesi davetiye sözleri</a> rehberine bakabilirsin. Davetiyeyi kendin hazırlamak istersen adımları <a href="/rehber/dijital-davetiye-nasil-hazirlanir/">dijital davetiye nasıl hazırlanır</a> yazısında anlattım.</p>
`,
  faq: [
    { q: "Nişan davetiyesine ne yazılır?", a: "Kısa bir davet sözü, davet edenin adı (çift ya da aileler), tarih, gün adı ve saat, mekânın adresi ve harita bilgisi, katılım için son tarih yazılır." },
    { q: "Söz için davetiye hazırlanır mı?", a: "Genelde hazırlanmaz. Söz, iki ailenin en yakınlarıyla evde yapılan küçük bir merasim olduğu için davet çoğunlukla telefonla ya da kısa bir mesajla yapılır." },
    { q: "Nişan davetiyesi kimin adına gönderilir?", a: "Çiftin kendi adına ya da aileler adına gönderilebilir. Aile adına davette imza kısmına anne-baba adları ya da iki ailenin soyadı yazılır." },
    { q: "Nişan davetiyesi kaç gün önce gönderilir?", a: "2-3 hafta önce göndermek uygundur. Şehir dışından gelecek misafirler varsa bir ay önce haber vermek daha iyi olur." },
    { q: "Nişan davetiyesi WhatsApp'tan gönderilebilir mi?", a: "Evet. Dijital davetiye linkini kişiye adıyla hitap eden kısa bir mesajla göndermek artık yaygın. Büyükleri ayrıca telefonla aramak daha samimi olur." },
  ],
  related: ["dugun-davetiyesi-sozleri", "kina-gecesi-davetiye-sozleri", "dijital-davetiye-nasil-hazirlanir"],
  sideTool: { href: "/davetiye/ornekler/", name: "Davetiye örnekleri", desc: "Canlı dijital davetiyeleri telefonunda aç", icon: "✉" },
  adCtx: "genel",
  endCta: cta({
    eyebrow: "Dijital davetiye",
    href: "/davetiye/",
    title: "Nişan davetiyeni 48 saatte hazırlayalım",
    text: "Müzik, geri sayım, konum ve WhatsApp LCV tek linkte. Temel 990 ₺, Standart 1.790 ₺, Premium 2.990 ₺ (ilk dönem, tek sefer). Önce taslak, beğenmezsen ödeme yok.",
    btn: "Davetiye paketlerini gör",
    ghost: { href: "/davetiye/ornekler/nisan/", label: "Nişan örneğini aç" },
    wa: "Merhaba Ömer, nişan davetiyesi için bilgi almak istiyorum.",
  }),
};
