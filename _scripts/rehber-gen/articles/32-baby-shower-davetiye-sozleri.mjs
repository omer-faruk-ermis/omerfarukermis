import { cta, ad, note, table, sozler } from "../lib.mjs";

const klasik = [
  { tag: "klasik", t: "Ailemize küçük bir üye katılıyor!\nBu güzel haberi kutlamak için Nehir'in baby shower'ına davetlisin.\n25 Nisan 2027 Pazar, 14.00" },
  { tag: "klasik", t: "Kalbimizin bir köşesi şimdiden ona ayrıldı.\nBebeğimizi beklerken sevdiklerimizle bir öğleden sonra geçirmek istiyoruz." },
  { tag: "klasik", t: "Minik çoraplar katlandı, beşik kuruldu, bir tek sizin dualarınız eksik.\nBaby shower'ımıza bekleriz." },
  { tag: "klasik", t: "Birkaç hafta sonra hayatımız değişiyor.\nOndan önce limonata, pasta ve bol kahkahayla kutlayalım." },
  { tag: "klasik", t: "Bir kalp daha atıyor aramızda.\nBu sevinci paylaşmak için sizi de aramızda görmek isteriz." },
  { tag: "klasik", t: "Bebeğimiz için hazırladığımız ilk kutlamaya, en sevdiklerimizi çağırıyoruz.\nSevgiyle, Nehir ve Barış" },
];

const kizErkek = [
  { tag: "kız bebek", t: "Pembe kurdeleler hazır!\nMinik prensesimizi beklerken düzenlediğimiz baby shower'a davetlisin." },
  { tag: "kız bebek", t: "Evimize küçük bir kız geliyor ve biz bunu kutlamadan duramıyoruz.\nPazar öğleden sonra bekleriz." },
  { tag: "kız bebek", t: "Annesinin gülüşü, babasının inadı. Kızımız yolda!\nBaby shower'ımızda tanışmaya hazır ol." },
  { tag: "erkek bebek", t: "Küçük bir kaptan limana yaklaşıyor!\nOnu karşılamadan önce baby shower'ımızda buluşalım." },
  { tag: "erkek bebek", t: "Evin yeni erkeği yolda.\nMavi balonlar, bol pasta ve tahmin oyunları seni bekliyor." },
  { tag: "erkek bebek", t: "Oğlumuz gelmeden önce son sessiz pazarımız olabilir.\nGel, birlikte değerlendirelim." },
  { tag: "ikiz", t: "Bir değil, iki!\nİkizlerimizi beklerken düzenlediğimiz kutlamaya iki kat sevgiyle davetlisin." },
];

const eglenceli = [
  { tag: "eğlenceli", t: "Uykusuz geceler başlamadan son büyük buluşma!\nBaby shower'a gel, bize enerji ver." },
  { tag: "eğlenceli", t: "Bebek yolda, pasta masada, tahmin oyunu kuralları belli:\nAdını bilen ödülü alır." },
  { tag: "eğlenceli", t: "Bez bağlama yarışması, bebek fotoğrafı tahmini ve bolca tatlı.\nGelmezsen çok şey kaçırırsın." },
  { tag: "eğlenceli", t: "Fıstık henüz bizimle değil ama partisi şimdiden hazır.\n25 Nisan, Moda, öğleden sonra." },
  { tag: "eğlenceli", t: "Annenin karnı büyüdü, babanın heyecanı daha da büyüdü.\nBu ikisini bir arada görmek için gel." },
  { tag: "eğlenceli", t: "Bebeğin gözleri kime benzeyecek? Tahminini yanında getir.\nBaby shower'da oylayacağız." },
];

const kisa = [
  { tag: "kısa", t: "Bir minik yolda! Baby shower'ımıza davetlisin." },
  { tag: "kısa", t: "Bebeğimizi birlikte bekleyelim.\n25 Nisan · 14.00" },
  { tag: "kısa", t: "Küçük ayaklar, büyük sevinç. Seni de bekliyoruz." },
  { tag: "kısa", t: "Baby shower · Nehir & Barış · Pazar 14.00" },
  { tag: "kısa", t: "Ailemiz büyüyor, sofra da büyüsün. Gel!" },
  { tag: "sürpriz", t: "Şşş! Nehir'in haberi yok.\nOna sürpriz bir baby shower hazırlıyoruz. Lütfen 13.45'te orada ol." },
];

const whatsapp = [
  { tag: "whatsapp", t: "Merhaba! Nehir'in baby shower'ı 25 Nisan Pazar 14.00'te Moda'da. Gelirsen çok seviniriz.\nKonum ve katılım formu: [davetiye linki]" },
  { tag: "whatsapp", t: "Kızlar, pazar günü minik Fıstık için küçük bir kutlama yapıyoruz. Hediye listesi ve adres linkte, gelip gelemeyeceğinizi formdan yazarsanız pastayı ona göre söyleyeceğiz: [davetiye linki]" },
  { tag: "hediye listesi", t: "Hediye düşünenler için küçük bir liste hazırladık, linkin en altında. Gerçekten hiçbir şey getirmesen de olur; senin gelmen yeter." },
  { tag: "hatırlatma", t: "Yarın baby shower günü!\n14.00'te başlıyoruz, tahmin oyunu için bebek isimlerini düşünmeyi unutma: [davetiye linki]" },
  { tag: "teşekkür", t: "Bebeğimiz için gösterdiğiniz sevgi, hediyeler ve güzel dilekler için çok teşekkür ederiz.\nO geldiğinde ilk tanışacağı kişiler arasında olacaksınız." },
];

export default {
  order: 32,
  slug: "baby-shower-davetiye-sozleri",
  cat: "davetiye",
  keyword: "baby shower davetiye sözleri",
  secondary: ["baby shower davet mesajı", "bebek partisi davetiye sözleri", "kısa baby shower sözleri", "kız bebek baby shower davetiyesi", "erkek bebek baby shower davetiyesi", "baby shower whatsapp mesajı"],
  title: "Baby Shower Davetiye Sözleri: 30 Kısa ve Eğlenceli Örnek",
  desc: "Baby shower davetiye sözleri: klasik, kız ve erkek bebek, eğlenceli, kısa, sürpriz ve WhatsApp mesajı olarak 30 örnek. Kopyala, ismi değiştir, gönder.",
  h1: "Baby shower davetiye sözleri: 30 kısa ve eğlenceli örnek",
  crumb: "Baby shower davetiye sözleri",
  cardText: "Klasik, kız ve erkek bebek, sürpriz parti ve WhatsApp mesajı: 30 özgün söz, tek dokunuşla kopyala.",
  lead: "Baby shower'ın havası düğünden de doğum gününden de farklı: hem heyecanlı hem samimi, misafir listesi de genellikle küçük. Davetiyenin dili de buna uymalı. Aşağıdaki metinleri bu yazı için ben yazdım; anne ve bebek adını, tarihi değiştirip kullanabilirsin.",
  short: `<p>Baby shower davetiyesine kısa bir davet sözü, anne adayının (ve varsa bebeğin takma) adı, tarih ve saat, mekân ve harita, varsa oyun ya da tema bilgisi, hediye listesi notu ve katılım bildirimi yazılır. Örnek: \"Bir minik yolda! Nehir'in baby shower'ına davetlisin. 25 Nisan Pazar, 14.00\". Sürpriz partide saatin anne adayından önce olduğunu ayrıca belirt. Aşağıda 30 hazır örnek var.</p>`,
  body: `
<h2 id="ne-yazilir">Baby shower davetiyesine ne yazılır?</h2>
${table(["Bilgi", "Örnek", "Not"], [
  ["Davet sözü", "1-3 cümle", "Aşağıdaki örneklerden seç"],
  ["Kimin için", "Nehir'in baby shower'ı", "Bebeğin adı belliyse ya da takma adı (Fıstık) varsa ekle"],
  ["Tarih ve saat", "25 Nisan 2027 Pazar, 14.00", "Öğleden sonra saatleri anne adayı için en rahatı"],
  ["Mekân", "Ev, kafe ya da bahçe", "Harita linki ekle"],
  ["Tema / renk", "Bulut ve pastel tonlar", "Misafir kıyafetini ya da hediye paketini buna göre seçer"],
  ["Hediye listesi", "\"Liste linkin en altında\"", "Zorunlu değilmiş gibi, nazikçe yaz"],
  ["Katılım bildirimi", "Son tarih ve form", "Pasta ve masa sayısı için önemli"],
])}
<p>Baby shower'ı kim düzenliyor, ona göre ağız seç. Anne adayının kendisi düzenliyorsa \"bebeğimizi beklerken\" gibi birinci çoğul kişi; bir arkadaş ya da kız kardeş düzenliyorsa \"Nehir'in baby shower'ı\" gibi üçüncü kişi daha doğal durur. Sürpriz partide bu zaten zorunlu.</p>

<h2 id="klasik">Klasik baby shower davetiye sözleri</h2>
${sozler(klasik, "baby")}

<h2 id="kiz-erkek">Kız ve erkek bebek için sözler</h2>
<p>Cinsiyet belli ve paylaşılmak isteniyorsa metne bir renk ya da tema ipucu koymak davetiyeyi kişisel yapar. Cinsiyeti partide açıklayacaksan (gender reveal) bu bölümdeki metinler yerine klasik ya da eğlenceli olanları seç.</p>
${sozler(kizErkek, "baby")}
${ad({ id: "davetiye" })}

<h2 id="eglenceli">Eğlenceli ve oyunlu sözler</h2>
<p>Baby shower'ların çoğunda bir iki oyun olur: bebek fotoğrafı tahmini, bez bağlama, isim tahmini. Davetiyede bunu söylemek misafirin hazırlıklı gelmesini sağlar.</p>
${sozler(eglenceli, "baby")}

<h2 id="kisa">Kısa ve sürpriz parti sözleri</h2>
${sozler(kisa, "baby")}
${note("<strong>Sürpriz baby shower'da</strong> davetiyeyi anne adayının telefonuna düşmeyecek bir grupla paylaş ve saati onun gelişinden 15-20 dakika önceye yaz. Davetiyenin başına \"Şşş!\" koymak misafirlerin yanlışlıkla ağzından kaçırmasını azaltır.", "tip")}

<h2 id="whatsapp">WhatsApp davet, hediye ve teşekkür mesajları</h2>
<p>Dijital davetiyeyi gönderirken üstüne kişisel bir satır yazmak toplu mesaj hissini azaltır. <code>[davetiye linki]</code> yazan yere kendi linkini yapıştır.</p>
${sozler(whatsapp, "baby")}

<h2 id="program">Örnek baby shower programı</h2>
${table(["Saat", "Bölüm"], [
  ["14.00", "Karşılama, limonata ve tanışma"],
  ["14.30", "Bebek fotoğrafı tahmini: misafirlerin bebeklik fotoğrafları"],
  ["15.00", "Bez bağlama yarışması ve isim tahmini"],
  ["15.45", "Pasta ve hediyelerin açılması"],
  ["16.30", "Anne adayına iyi dilek kartları, toplu fotoğraf"],
])}
<p>Bu tarz bir programın, müziği, bulut açılışı ve takvime ekle düğmesiyle dijital davetiyede nasıl göründüğünü <a href="/davetiye/ornekler/baby-shower/">baby shower davetiyesi örneğinde</a> telefonundan açıp görebilirsin.</p>

<h2 id="ipuclari">Baby shower davetiyesi için ipuçları</h2>
<ul>
<li><strong>Doğumdan 4-8 hafta önceyi seç.</strong> Hamileliğin 30-36. haftaları çoğu anne adayı için hem rahat hem güvenli bir aralık; erken doğum ihtimaline karşı çok geç bırakma.</li>
<li><strong>Davetiyeyi 2-3 hafta önce gönder.</strong> Küçük bir ev partisi için 10 gün de yeter.</li>
<li><strong>Kısa tut.</strong> Baby shower 2-3 saatlik bir buluşma; davetiyeye bitiş saatini yazmak anne adayını yormaz.</li>
<li><strong>Hediye listesini davetiyenin sonuna koy.</strong> En üstte olursa \"hediye isteniyor\" gibi okunur.</li>
</ul>
<p>Bebek doğduktan sonra bir mevlit okutmayı düşünüyorsan <a href="/rehber/mevlut-davetiyesi-sozleri/">mevlüt davetiyesi sözleri</a> rehberinde bebek mevlidi için metinler var. Dijital davetiyeyi kendin hazırlamak istersen adımları <a href="/rehber/dijital-davetiye-nasil-hazirlanir/">dijital davetiye nasıl hazırlanır</a> rehberinde anlattım.</p>
`,
  faq: [
    { q: "Baby shower davetiyesine ne yazılır?", a: "Kısa bir davet sözü, anne adayının adı, tarih ve saat, mekân ve harita bilgisi, varsa tema ya da oyun notu, hediye listesi bilgisi ve katılım bildirimi için bir son tarih ya da form yazılır." },
    { q: "Kısa baby shower davetiye sözü örneği nedir?", a: "\"Bir minik yolda! Baby shower'ımıza davetlisin.\" ya da \"Küçük ayaklar, büyük sevinç. Seni de bekliyoruz.\" gibi bir iki cümlelik metinler kısa davetiyeler için uygundur." },
    { q: "Baby shower ne zaman yapılır?", a: "Genellikle doğumdan 4-8 hafta önce, hamileliğin 30-36. haftaları arasında yapılır. Davetiyeyi partiden 2-3 hafta önce göndermek yeterlidir." },
    { q: "Sürpriz baby shower davetiyesi nasıl yazılır?", a: "Metnin başında sürpriz olduğunu belirt (\"Şşş! Nehir'in haberi yok.\"), misafir saatini anne adayının gelişinden 15-20 dakika önceye yaz ve davetiyeyi anne adayının göremeyeceği bir grupta paylaş." },
    { q: "Baby shower davetiyesinde hediye listesi yazılır mı?", a: "Yazılabilir ama davetiyenin sonuna, nazik bir dille eklenmelidir. \"Hediye düşünenler için küçük bir liste hazırladık\" gibi bir cümle, hediye istendiği izlenimini vermeden bilgiyi iletir." },
  ],
  related: ["dogum-gunu-davetiye-sozleri", "mevlut-davetiyesi-sozleri", "dijital-davetiye-nasil-hazirlanir"],
  linkFrom: ["dogum-gunu-davetiye-sozleri", "dijital-davetiye-nasil-hazirlanir"],
  sideTool: { href: "/davetiye/ornekler/baby-shower/", name: "Baby shower davetiyesi örneği", desc: "Canlı örneği telefonunda aç", icon: "✉" },
  adSide: "davetiye",
  adCtx: "genel",
  endCta: cta({
    eyebrow: "Dijital davetiye",
    href: "/davetiye/",
    title: "Baby shower davetiyesi: müzik, konum ve katılım formu tek linkte",
    text: "Tema renkleri, harita, geri sayım, hediye listesi ve WhatsApp'tan katılım formu. Temel 990 ₺, Standart 1.790 ₺, Premium 2.990 ₺ (ilk dönem, tek sefer). 48 saatte taslak, beğenmezsen ödeme yok.",
    btn: "Davetiye paketlerini gör",
    ghost: { href: "/davetiye/ornekler/baby-shower/", label: "Baby shower örneğini aç" },
    wa: "Merhaba Ömer, baby shower davetiyesi için bilgi almak istiyorum.",
  }),
};
