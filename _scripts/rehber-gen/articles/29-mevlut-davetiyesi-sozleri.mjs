import { cta, ad, note, steps, table, sozler } from "../lib.mjs";

const vefat = [
  { tag: "sene-i devriye", t: "Kıymetli babamız merhum Hüseyin Aydın'ı aramızdan ayrılışının birinci yılında rahmetle anıyoruz.\nRuhuna ithafen okutacağımız Mevlid-i Şerif'e ve hayır yemeğine teşriflerinizi rica ederiz." },
  { tag: "kırk", t: "Annemiz merhume Fatma Demir'in kırkı münasebetiyle evimizde Mevlid-i Şerif okutulacaktır.\nDualarınızla aramızda olmanızı rica ederiz." },
  { tag: "elli iki", t: "Rahmetli dedemiz Ali Yılmaz'ın elli ikinci gecesinde ruhuna Mevlid-i Şerif okutacağız.\nAkşam namazını müteakip evimize buyurmanızı rica ederiz." },
  { tag: "vefat", t: "Aramızdan ayrılan sevgili eşim ve babamız için okunacak Mevlid-i Şerif'e davetlisiniz.\nBir Fatiha ile anmanız bizim için en büyük tesellidir." },
  { tag: "vefat", t: "Kaybımızın ardından gösterdiğiniz yakınlığı unutmadık.\nMerhumun ruhuna okutacağımız mevlide de sizi bekliyoruz. Mekânı cennet olsun." },
  { tag: "vefat", t: "Rabbim merhumeye rahmet eylesin.\nAnneannemizin ruhu için öğle namazının ardından camide Mevlid-i Şerif okunacak, sonrasında hayır yemeği verilecektir." },
  { tag: "yıl dönümü", t: "Babamızı kaybedeli beş yıl oldu.\nHer yıl olduğu gibi bu yıl da ruhuna mevlid okutuyoruz. Duanıza ortak olmanızı isteriz." },
  { tag: "şehit", t: "Şehidimiz Piyade Er Mehmet Kaya'yı şehadetinin yıl dönümünde rahmetle anıyoruz.\nRuhuna okutacağımız Mevlid-i Şerif'e teşriflerinizi bekleriz." },
];

const sevinc = [
  { tag: "bebek", t: "Rabbimin bize lütfettiği kızımız Zeynep için şükür mevlidi okutuyoruz.\nDualarınızla gelmenizi bekleriz." },
  { tag: "bebek", t: "Oğlumuz Ömer Asaf'ın dünyaya gelişinin şükrü olarak evimizde Mevlid-i Şerif okunacaktır.\nTeşrifinizi rica ederiz." },
  { tag: "bebek", t: "Kucağımıza verilen en güzel emanet için Allah'a hamd ediyoruz.\nBebeğimizin mevlidine buyurun, duanızı ondan esirgemeyin." },
  { tag: "sünnet", t: "Oğlumuz Yusuf Ali'nin sünnet merasimi öncesinde Mevlid-i Şerif okutulacaktır.\nHayırlı duanızla aramızda olmanızı rica ederiz." },
  { tag: "yeni ev", t: "Allah'a şükür, yeni evimize taşındık.\nHuzur ve bereket getirmesi dileğiyle okutacağımız mevlide davetlisiniz." },
  { tag: "hacı", t: "Hac farizasını eda edip sağ salim dönen anne ve babamız için şükür mevlidi okutuyoruz.\nHacılarımızın duasını almaya buyurun." },
  { tag: "asker", t: "Oğlumuz vatani görevini tamamlayıp sağ salim evine döndü.\nŞükür mevlidimize sizleri de bekleriz." },
  { tag: "şifa", t: "Ağır bir hastalığı atlatan babamızın şifası için Rabbimize şükrediyoruz.\nŞükür mevlidimizde sizi de aramızda görmek isteriz." },
  { tag: "iş yeri", t: "Yeni iş yerimizin hayırlı ve bereketli olması dileğiyle açılışımızda Mevlid-i Şerif okutulacaktır.\nTeşriflerinizi bekleriz." },
  { tag: "kandil", t: "Mübarek kandil gecesinde evimizde Mevlid-i Şerif okutacağız.\nYatsı namazının ardından buyurun, birlikte dua edelim." },
];

const kisa = [
  { tag: "kısa", t: "Mevlid-i Şerif'e davetlisiniz.\nAydın ailesi · 6 Haziran Pazar · Öğle namazından sonra" },
  { tag: "kısa", t: "Rahmetle anıyor, dualarınızı bekliyoruz.\nMevlid-i Şerif ve hayır yemeği." },
  { tag: "kısa", t: "Şükür mevlidimize buyurun.\nDuanız bizim için kıymetli." },
  { tag: "kısa", t: "Bir Fatiha, bir dua.\nMerhumun mevlidinde sizi de bekliyoruz." },
];

const whatsapp = [
  { tag: "whatsapp", t: "Selamün aleyküm. Babamızın vefatının birinci yılında, 6 Haziran Pazar günü öğle namazından sonra Gülbahçe Camii'nde mevlid okutacağız. Dualarınızla gelmenizi rica ederiz.\nKonum ve program: [davetiye linki]" },
  { tag: "whatsapp", t: "Komşularımız, cuma akşamı ikindi namazından sonra evimizde annemizin kırk mevlidi var. Gelebilirseniz çok seviniriz. Adres: [davetiye linki]" },
  { tag: "whatsapp", t: "Değerli hocam, bebeğimizin mevlidi için cumartesi öğleden sonra evimizde olacağız. Sizi de aramızda görmek isteriz: [davetiye linki]" },
  { tag: "hatırlatma", t: "Yarın öğle namazından sonra mevlidimiz var.\nHanımlar için kadınlar mahfili ayrılmıştır. Konum: [davetiye linki]" },
  { tag: "teşekkür", t: "Mevlidimize katılan, dua eden ve acımızı paylaşan herkese teşekkür ederiz.\nAllah razı olsun.\nAydın ailesi" },
  { tag: "teşekkür", t: "Şükür mevlidimizde bizi yalnız bırakmadığınız için teşekkür ederiz.\nDualarınız kabul olsun." },
];

export default {
  order: 29,
  slug: "mevlut-davetiyesi-sozleri",
  cat: "davetiye",
  keyword: "mevlüt davetiyesi sözleri",
  secondary: ["mevlid davetiyesi yazısı", "vefat mevlidi davet mesajı", "kırk mevlidi davetiyesi", "bebek mevlidi davetiyesi sözleri", "mevlüte davet mesajı", "hayır yemeği davetiyesi"],
  title: "Mevlüt Davetiyesi Sözleri: Vefat, Bebek, Şükür için 28 Örnek",
  desc: "Mevlüt davetiyesi sözleri: vefat, kırk, yıl dönümü, bebek, sünnet, yeni ev ve hacı mevlidi için 28 saygılı örnek. Ne yazılır, ne zaman gönderilir?",
  h1: "Mevlüt davetiyesi sözleri: vefat, bebek ve şükür mevlidi için 28 örnek",
  crumb: "Mevlüt davetiyesi sözleri",
  cardText: "Vefat, kırk, yıl dönümü, bebek, yeni ev, hacı: 28 saygılı metin ve WhatsApp mesajı.",
  lead: "Mevlüt davetiyesi diğer davetiyelere benzemez: bazen bir yasın, bazen bir şükrün davetidir ve dili buna göre ağırbaşlı olmalı. Aşağıdaki metinleri bu yazı için, sık okutulan mevlit türlerine göre ayırarak yazdım. İsimleri, tarihi ve yeri değiştirip kullanabilirsin.",
  short: `<p>Mevlüt davetiyesine mevlidin sebebi (vefat, kırk, yıl dönümü, bebek, yeni ev gibi), varsa merhumun adı, tarih ve vakit (\"öğle namazından sonra\" gibi), yer (cami ya da ev adresi), hayır yemeği verilecekse bu bilgi ve davet eden aile yazılır. Vefat mevlidinde \"rahmetle anıyoruz\", \"ruhuna ithafen\"; şükür mevlidinde \"şükrünü eda etmek için\" gibi ifadeler kullanılır. Aşağıda 28 örnek var.</p>`,
  body: `
<h2 id="yazim">Mevlit, mevlüt, mevlid: hangisi doğru?</h2>
<p>Türk Dil Kurumu'nun yazımı <strong>mevlit</strong>. Günlük dilde ve davetiyelerde \"mevlüt\" ve \"mevlid\" de çok yaygın; dinî metinlerde çoğunlukla \"Mevlid-i Şerif\" kullanılıyor. Davetiyede hangisini seçersen seç, metin boyunca aynısını kullan. Bu rehberdeki örneklerde, davetiyelerde en çok görülen \"Mevlid-i Şerif\" ifadesini tercih ettim.</p>

<h2 id="ne-yazilir">Mevlüt davetiyesine ne yazılır?</h2>
${table(["Bilgi", "Örnek", "Not"], [
  ["Sebep", "Vefatının birinci yılında, kırkı münasebetiyle, bebeğimizin doğumu", "Misafir hangi mevlide geldiğini bilmeli"],
  ["Merhumun adı", "Merhum Hüseyin Aydın", "Kadınlar için \"merhume\" de yazılır"],
  ["Tarih ve vakit", "6 Haziran 2027 Pazar, öğle namazından sonra", "Saat yerine namaz vakti yazmak yaygındır"],
  ["Yer", "Gülbahçe Camii, Talas ya da ev adresi", "Ev ise kat ve daire numarası"],
  ["İkram", "Hayır yemeği, lokma, helva", "Varsa belirtmek misafirin planını kolaylaştırır"],
  ["Davet eden", "Aydın ailesi ya da eşi ve çocukları", "Aile adı yeterli"],
])}
${note("<strong>Vakit yazarken saati de ekle.</strong> \"Öğle namazından sonra\" yazmak geleneğe uygun, ama namaz vakitleri mevsime göre değiştiği için yanına yaklaşık saati de yazmak (\"13.40\") uzaktan gelen misafire yardımcı olur.", "tip")}

<h2 id="vefat">Vefat, kırk, elli iki ve yıl dönümü mevlidi sözleri</h2>
<p>Vefat mevlitlerinde metin kısa, sade ve dua odaklı olmalı. Süslü ifadelerden, ünlem işaretinden ve \"davetlisiniz\" gibi kutlama çağrıştıran kalıplardan kaçınmak, \"teşriflerinizi rica ederiz\" gibi ağırbaşlı ifadeler kullanmak daha uygun.</p>
${sozler(vefat, "mevlut")}

<h2 id="sukur">Bebek, sünnet, yeni ev, hacı ve şükür mevlidi sözleri</h2>
<p>Şükür mevlitleri bir sevinci paylaşır; dil daha sıcak olabilir ama yine de ağırbaşlı kalmalı. Bebek mevlidinde bebeğin adını, yeni ev mevlidinde adresi açıkça yazmak yeterli.</p>
${sozler(sevinc, "mevlut")}
${ad({ id: "davetiye" })}

<h2 id="kisa">Kısa mevlüt davetiyesi sözleri</h2>
${sozler(kisa, "mevlut")}

<h2 id="whatsapp">WhatsApp davet, hatırlatma ve teşekkür mesajları</h2>
<p>Mevlit davetleri çoğu zaman kısa sürede, telefonla ya da mesajla yapılır. <code>[davetiye linki]</code> yazan yere kendi linkini yapıştır; link yoksa adresi ve konumu mesaja ekle. Vefat mevlitlerinde \"Selamün aleyküm\" ya da \"Merhaba\" ile başlayan, emoji içermeyen bir mesaj daha uygun durur.</p>
${sozler(whatsapp, "mevlut")}

<h2 id="program">Örnek mevlit programı</h2>
${table(["Vakit", "Bölüm"], [
  ["13.10", "Öğle namazı (cemaatle)"],
  ["13.40", "Kur'an-ı Kerim tilaveti: Yâsin-i Şerif ve aşr-ı şerif"],
  ["14.00", "Mevlid-i Şerif"],
  ["15.00", "Dua, gül suyu ve şeker ikramı"],
  ["15.15", "Hayır yemeği"],
], "Mevlüt davetiyesi örneğimizdeki programdan.")}
<p>Bu programın dijital bir davetiyede nasıl göründüğünü <a href="/davetiye/ornekler/mevlut/">mevlüt davetiyesi örneğinde</a> görebilirsin. Sayfa sakin bir tasarımla ve isteğe bağlı hafif bir ambiyans sesiyle açılıyor; vefat mevlitlerinde böyle bir ton, düğün davetiyesindeki müzikten daha uygun.</p>

<h2 id="ipuclari">Mevlüt davetiyesi hazırlarken dikkat edilecekler</h2>
<ul>
<li><strong>Kırk ve elli iki mevlidinde zaman kısadır.</strong> Davetiyeyi 5-7 gün önce gönder; yıl dönümü ve şükür mevlitlerinde 2 hafta önce yeterli.</li>
<li><strong>Kadınlar için yer bilgisi ver.</strong> Mevlit camide okunuyorsa kadınlar mahfili ya da bölümü olup olmadığını yazmak, hanım misafirlerin sorusunu baştan kapatır.</li>
<li><strong>Merhumun fotoğrafını koyacaksan</strong> ailenin tamamının onayını al; bazı aileler istemez.</li>
<li><strong>Hayır yemeği verilecekse</strong> kişi sayısını tahmin etmek için yakın akrabadan katılım bilgisi iste; geniş davetlerde bu zor olduğundan bolca hazırlamak gelenek.</li>
<li><strong>Kısaltma yerine tam yaz.</strong> \"Mevlid-i Şerif\", \"merhum\", \"rahmetli\" gibi ifadeleri kısaltmadan yazmak metne saygı katar.</li>
</ul>
<p>Sünnet düğünü için de davetiye hazırlıyorsan <a href="/rehber/sunnet-davetiyesi-sozleri/">sünnet davetiyesi sözleri</a> rehberinde 31 örnek var. Dijital davetiyenin nasıl hazırlandığını <a href="/rehber/dijital-davetiye-nasil-hazirlanir/">dijital davetiye nasıl hazırlanır</a> rehberinde adım adım anlattım.</p>
`,
  faq: [
    { q: "Mevlüt davetiyesine ne yazılır?", a: "Mevlidin sebebi, varsa merhumun adı, tarih ve vakit (namaz vakti ve yaklaşık saat), mevlidin okunacağı cami ya da ev adresi, hayır yemeği verilecekse bu bilgi ve davet eden ailenin adı yazılır." },
    { q: "Vefat mevlidi davet mesajı nasıl yazılır?", a: "Kısa ve ağırbaşlı bir dille: \"Kıymetli babamız merhum Hüseyin Aydın'ı aramızdan ayrılışının birinci yılında rahmetle anıyoruz. Ruhuna ithafen okutacağımız Mevlid-i Şerif'e ve hayır yemeğine teşriflerinizi rica ederiz.\" gibi. Ünlem ve emoji kullanılmaz." },
    { q: "Mevlit mi mevlüt mü doğru yazılır?", a: "Türk Dil Kurumu'na göre doğru yazım \"mevlit\"tir. Günlük dilde \"mevlüt\" ve \"mevlid\" de yaygındır; dinî metinlerde \"Mevlid-i Şerif\" kullanılır. Davetiye boyunca tek bir yazımı kullanmak yeterlidir." },
    { q: "Bebek mevlidi davetiyesine ne yazılır?", a: "Bebeğin adı, şükür ifadesi, tarih ve vakit, adres yazılır. Örneğin: \"Rabbimin bize lütfettiği kızımız Zeynep için şükür mevlidi okutuyoruz. Dualarınızla gelmenizi bekleriz.\"" },
    { q: "Mevlüt davetiyesi ne zaman gönderilir?", a: "Kırk ve elli iki mevlitlerinde süre kısa olduğu için 5-7 gün önce, yıl dönümü, bebek ve yeni ev mevlitlerinde 2 hafta önce göndermek uygundur. Bir gün önce kısa bir hatırlatma mesajı atılabilir." },
  ],
  related: ["sunnet-davetiyesi-sozleri", "dijital-davetiye-nasil-hazirlanir", "dugun-davetiyesi-sozleri"],
  sideTool: { href: "/davetiye/ornekler/mevlut/", name: "Mevlüt davetiyesi örneği", desc: "Sakin tasarım, program ve konum", icon: "✉" },
  adSide: "davetiye",
  adCtx: "genel",
  endCta: cta({
    eyebrow: "Dijital davetiye",
    href: "/davetiye/",
    title: "Mevlüt davetiyesi: program, konum ve sakin bir tasarım",
    text: "Vakit ve program, cami ya da ev konumu, WhatsApp'tan tek linkle paylaşım. Temel 990 ₺'den başlar (ilk dönem, tek sefer). Kısa süreli mevlitler için hızlı taslak; beğenmezsen ödeme yok.",
    btn: "Davetiye paketlerini gör",
    ghost: { href: "/davetiye/ornekler/mevlut/", label: "Mevlüt örneğini aç" },
    wa: "Merhaba Ömer, mevlüt davetiyesi için bilgi almak istiyorum.",
  }),
};
