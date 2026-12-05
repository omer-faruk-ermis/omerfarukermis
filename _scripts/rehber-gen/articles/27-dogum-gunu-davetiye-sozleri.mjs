import { cta, ad, note, steps, table, sozler } from "../lib.mjs";

const cocuk = [
  { tag: "1 yaş", t: "Bir yıl önce hayatımıza girdi, şimdi ilk mumunu üfleyecek.\nDeniz'in 1. yaş gününde sizi de aramızda görmek isteriz." },
  { tag: "1 yaş", t: "İlk adımlar, ilk kelimeler, ilk pasta.\nMinik Deniz'imiz 1 yaşında! Kutlamamıza buyurun." },
  { tag: "1 yaş", t: "365 gün, sayısız uykusuz gece ve kocaman bir sevgi.\nOğlumuzun ilk yaş gününü birlikte kutlayalım." },
  { tag: "çocuk", t: "Defne 7 yaşında!\nPasta, sihirbaz, yüz boyama ve bir sürü kahkaha. Sen de gel, mumları birlikte üfleyelim." },
  { tag: "çocuk", t: "Balonlar şişirildi, pasta sipariş edildi, bir tek sen eksiksin.\nDefne'nin doğum günü partisine davetlisin!" },
  { tag: "çocuk", t: "Bu cumartesi uzaya gidiyoruz!\nAstronot Defne'nin 7. yaş partisine kaskını al, gel." },
  { tag: "çocuk", t: "Dinozorlar bu cumartesi Defne'nin doğum gününe geliyor.\nSen de gel, onları birlikte karşılayalım." },
  { tag: "çocuk", t: "Prensesler, şövalyeler ve bütün kahramanlar!\nKale kapıları cumartesi 14.00'te açılıyor." },
  { tag: "çocuk", t: "Futbol topu hazır, forma hazır, pasta hazır.\nKaan'ın 9. yaş maçına kadroya alındın!" },
  { tag: "çocuk", t: "Okulun en eğlenceli partisi bu hafta sonu!\nDefne'nin doğum gününe sınıfça davetlisiniz." },
];

const yetiskin = [
  { tag: "yetişkin", t: "Bir yaş daha büyüyorum ve bunu sevdiklerimle kutlamak istiyorum.\nCuma akşamı, 20.00. Seni de bekliyorum." },
  { tag: "yetişkin", t: "Pasta kesilecek, şarkılar söylenecek, yaşım sorulmayacak.\nDoğum günü akşamıma davetlisin." },
  { tag: "yetişkin", t: "Hediye getirmene gerek yok, sen gel yeter.\nDoğum günümü birlikte kutlayalım." },
  { tag: "30 yaş", t: "30'a giriyorum!\nYirmilere veda partisine davetlisin. Kıyafet: en sevdiğin 2000'ler parçası." },
  { tag: "30 yaş", t: "Otuz yıl, bir sürü hikâye.\nYenilerini yazmak için seni de masamda istiyorum." },
  { tag: "40 yaş", t: "Kırk yaş, hayatın en güzel yaşıymış.\nBunu sizinle birlikte doğrulamak istiyorum. 40. yaş kutlamama buyurun." },
  { tag: "50 yaş", t: "Yarım asır geride kaldı, en güzel yarısı önümüzde.\nBabamızın 50. yaş gününü sürpriz bir yemekle kutluyoruz." },
  { tag: "anne-baba", t: "Annemiz 60 yaşında!\nBizi büyüten kadının doğum gününde sofrası bu kez bizden. Sizi de bekliyoruz." },
  { tag: "anne-baba", t: "Dedemiz 75 yaşında.\nOnun hikâyelerini dinlediğimiz bir öğle yemeğinde bütün aileyi bir araya getirmek istiyoruz." },
];

const surpriz = [
  { tag: "sürpriz", t: "Şşş! Bu bir sürpriz.\nAyşe'nin doğum günü için cumartesi 19.30'da toplanıyoruz. Lütfen ona hiçbir şey söyleme." },
  { tag: "sürpriz", t: "Gizli görev: Mehmet'in doğum günü.\nSaat 20.00'de mekânda ol, ışıklar sönünce hep birlikte \"İyi ki doğdun!\" diyeceğiz." },
  { tag: "sürpriz", t: "Annemize sürpriz yapıyoruz.\nPazar 13.00'te evdeyiz, o 13.30'da geliyor. Geç kalan sürprizi bozar!" },
  { tag: "kısa", t: "Doğum günü partime davetlisin!\n13 Mart Cumartesi · 14.00" },
  { tag: "kısa", t: "Bir mum daha, bir yaş daha.\nKutlamada görüşelim." },
  { tag: "kısa", t: "Pasta bende, eğlence sende.\nDoğum günümde görüşelim!" },
];

const whatsapp = [
  { tag: "whatsapp", t: "Merhaba! 13 Mart Cumartesi 14.00-17.00 arası Defne'nin 7. yaş partisi var. Sizi de bekleriz.\nAdres, saat ve katılım formu burada: [davetiye linki]" },
  { tag: "whatsapp", t: "Sınıf anneleri merhaba, Defne'nin doğum günü partisine bütün sınıfı davet ediyoruz. Gelip gelemeyeceğinizi linkteki formdan bildirirseniz hazırlığı ona göre yaparız: [davetiye linki]" },
  { tag: "whatsapp", t: "Arkadaşlar, cuma akşamı doğum günüm için küçük bir masa ayarladım. Gelebilenler linkten işaretlesin, rezervasyonu kişi sayısına göre yapacağım: [davetiye linki]" },
  { tag: "hatırlatma", t: "Yarın parti var!\n14.00'te başlıyoruz, çocuklar içeride çorapla oynayacak, yedek çorap getirmeyi unutmayın.\nKonum: [davetiye linki]" },
  { tag: "teşekkür", t: "Defne'nin doğum gününe gelip onu bu kadar mutlu ettiğiniz için çok teşekkür ederiz.\nFotoğrafları birkaç gün içinde paylaşacağız." },
];

export default {
  order: 27,
  slug: "dogum-gunu-davetiye-sozleri",
  cat: "davetiye",
  keyword: "doğum günü davetiye sözleri",
  secondary: ["doğum günü davet mesajı", "1 yaş doğum günü davetiye sözleri", "çocuk doğum günü davetiye yazısı", "sürpriz doğum günü davet mesajı", "kısa doğum günü davetiye sözleri", "doğum günü davetiyesi whatsapp mesajı"],
  title: "Doğum Günü Davetiye Sözleri: 30 Çocuk, 1 Yaş ve Yetişkin",
  desc: "Doğum günü davetiye sözleri: 1 yaş, çocuk partisi, 30-40-50 yaş, sürpriz parti ve WhatsApp mesajı olarak 30 özgün örnek. Kopyala, ismi değiştir.",
  h1: "Doğum günü davetiye sözleri: 1 yaştan 75 yaşa 30 örnek",
  crumb: "Doğum günü davetiye sözleri",
  cardText: "1 yaş, çocuk partisi, 30-40-50 yaş, sürpriz ve WhatsApp: 30 özgün söz, kopyala düğmeli.",
  lead: "Doğum günü davetiyesi düğün davetiyesi kadar resmî değil, bu yüzden en çok kişiliğin göründüğü davetiye. Aşağıdaki metinleri bu yazı için ben yazdım; yaşa ve partinin havasına göre ayırdım. Kopyala düğmesiyle al, ismi ve tarihi değiştir.",
  short: `<p>Doğum günü davetiyesine kimin kaç yaşına girdiği, tarih ve saat aralığı, adres, varsa tema ya da kıyafet notu ve katılım bildirimi yazılır. Çocuk partilerinde başlangıç ve bitiş saatini mutlaka ver; ebeveynler çocuğu ne zaman alacağını bilmek ister. Sürpriz partide metnin ilk satırına \"Bu bir sürpriz\" uyarısını koy. Aşağıda 30 hazır örnek var.</p>`,
  body: `
<h2 id="ne-yazilir">Doğum günü davetiyesine ne yazılır?</h2>
${table(["Bilgi", "Örnek", "Neden önemli"], [
  ["Kim, kaç yaşında", "Defne 7 yaşında", "Hediye seçimini kolaylaştırır"],
  ["Tarih ve saat aralığı", "13 Mart Cumartesi, 14.00-17.00", "Çocuk partisinde bitiş saati ebeveynler için şart"],
  ["Adres", "Mekân adı + harita linki", "Oyun evi ve kafelerde kat bilgisi de ekle"],
  ["Tema ya da kıyafet", "Uzay teması, renkli kıyafet", "İsteğe bağlı; zorunluluk gibi yazma"],
  ["Hediye notu", "Kitap ya da yapboz", "İsteğe bağlı; nazik bir dille"],
  ["Katılım bildirimi", "Son tarih ve telefon ya da form", "Pasta ve ikram sayısı buna göre"],
])}
<p>Çocuk partilerinde ebeveynin çocuğun yanında kalıp kalmayacağı da merak edilir. \"Ebeveynler de buyursun\" ya da \"Çocukları 17.00'de alabilirsiniz\" gibi tek bir cümle bütün soruları kapatır.</p>

<h2 id="cocuk">Çocuk ve 1 yaş doğum günü davetiye sözleri</h2>
<p>Çocuk davetiyelerinde partinin temasını metne taşımak (uzay, dinozor, futbol, prenses) davetiyeyi oyunun bir parçası yapar. 1 yaş davetiyeleri ise asıl olarak anne-babanın sevincini anlatır; çünkü misafirlerin çoğu yetişkindir.</p>
${sozler(cocuk, "dogum")}
${ad({ id: "davetiye" })}

<h2 id="yetiskin">Yetişkin, yuvarlak yaş ve anne-baba için sözler</h2>
<p>30, 40, 50 gibi yuvarlak yaşlar genelde daha büyük kutlanır. Anne, baba ya da dede için düzenlenen doğum günlerinde davet çoğunlukla çocukların ağzından yazılır.</p>
${sozler(yetiskin, "dogum")}

<h2 id="surpriz">Sürpriz parti ve kısa sözler</h2>
<p>Sürpriz partide en büyük risk davetiyenin yanlış kişiye gitmesi. Grup mesajı yerine kişiye özel gönder, linki paylaşırken de doğum günü sahibinin o gruba ekli olmadığından emin ol.</p>
${sozler(surpriz, "dogum")}
${note("<strong>Sürpriz için zamanlamayı iki ayrı saatle yaz.</strong> Misafirlere 19.30, doğum günü sahibinin geleceği saat 20.00. Aradaki yarım saat, geç kalanları ve ışıkları kapatmayı tolere eder.", "tip")}

<h2 id="whatsapp">WhatsApp davet ve teşekkür mesajları</h2>
<p>Çocuk partilerinde davetiye çoğunlukla sınıfın veli grubundan ya da tek tek WhatsApp'tan gidiyor. <code>[davetiye linki]</code> yazan yere kendi linkini yapıştır. Partiden sonra gönderilen kısa bir teşekkür mesajı da unutulmuyor.</p>
${sozler(whatsapp, "dogum")}

<h2 id="ipuclari">Doğum günü davetiyesi için ipuçları</h2>
<ul>
<li><strong>Çocuk partisinde davetiyeyi 2-3 hafta önce gönder.</strong> Hafta sonları başka doğum günleriyle çakışabiliyor.</li>
<li><strong>Bütün sınıfı davet etmiyorsan</strong> davetiyeyi okulda dağıtma; veliye birebir gönder. Davet edilmeyen çocuğun üzülmesini önler.</li>
<li><strong>Alerji sorusu ekle.</strong> Katılım formuna \"Çocuğunuzun bir gıda alerjisi var mı?\" diye kısa bir alan koymak, pasta ve ikramı ona göre seçmeni sağlar.</li>
<li><strong>Kaç gün kaldığını göster.</strong> Çocuklar geri saymayı sever; dijital davetiyedeki geri sayım ya da <a href="/geri-sayim/">geri sayım</a> aracıyla partiye kalan süreyi paylaşabilirsin.</li>
<li><strong>Yaş hesabında takıldıysan</strong> <a href="/yas-hesaplama/">yaş hesaplama</a> aracı gün gün söyler; özellikle \"kaç aylık\" sorusunda işe yarar.</li>
</ul>

<h2 id="dijital">Dijital doğum günü davetiyesi</h2>
<p>Basılı kartın yerine bir link gönderdiğinde misafir aynı sayfada tarihi, parti planını, haritayı ve katılım formunu görür; sen de kaç kişinin geleceğini tek listeden takip edersin. Nasıl göründüğünü <a href="/davetiye/ornekler/dogum-gunu/">doğum günü davetiyesi örneğinde</a> telefonundan açarak görebilirsin. Kendin hazırlamak istiyorsan adımları <a href="/rehber/dijital-davetiye-nasil-hazirlanir/">dijital davetiye nasıl hazırlanır</a> rehberinde anlattım.</p>
`,
  faq: [
    { q: "Doğum günü davetiyesine ne yazılır?", a: "Kimin kaç yaşına girdiği, tarih ve saat aralığı, adres ve harita bilgisi, varsa tema ya da kıyafet notu ve katılım bildirimi için bir tarih ya da telefon yazılır. Çocuk partilerinde bitiş saati de mutlaka belirtilmelidir." },
    { q: "Kısa doğum günü davet mesajı nasıl yazılır?", a: "\"Doğum günü partime davetlisin! 13 Mart Cumartesi, 14.00\" ya da \"Bir mum daha, bir yaş daha. Kutlamada görüşelim.\" gibi tek iki satırlık bir metin yeterlidir; ayrıntıları davetiye linkinde verebilirsin." },
    { q: "1 yaş doğum günü davetiyesine ne yazılır?", a: "1 yaş davetiyeleri genellikle anne-babanın ağzından yazılır: \"Bir yıl önce hayatımıza girdi, şimdi ilk mumunu üfleyecek. Deniz'in 1. yaş gününde sizi de aramızda görmek isteriz.\" gibi. Tarih, saat ve adres eklenir." },
    { q: "Sürpriz doğum günü daveti nasıl yapılır?", a: "Davetiyeyi grup yerine kişiye özel gönder, metnin başına \"Bu bir sürpriz\" uyarısını koy, misafirlere doğum günü sahibinin geleceği saatten en az yarım saat önce bir buluşma saati ver." },
    { q: "Doğum günü davetiyesi ne zaman gönderilir?", a: "Çocuk partileri için 2-3 hafta önce, yetişkin kutlamaları ve yuvarlak yaşlar için 3-4 hafta önce göndermek uygundur. Partiden bir gün önce kısa bir hatırlatma mesajı katılımı artırır." },
  ],
  related: ["sunnet-davetiyesi-sozleri", "dijital-davetiye-nasil-hazirlanir", "kiz-isteme-soz-davetiyesi-sozleri"],
  linkFrom: ["dijital-davetiye-nasil-hazirlanir"],
  sideTool: { href: "/davetiye/ornekler/dogum-gunu/", name: "Doğum günü davetiyesi örneği", desc: "Renkli, müzikli canlı örnek", icon: "✉" },
  adSide: "davetiye",
  adCtx: "genel",
  endCta: cta({
    eyebrow: "Dijital davetiye",
    href: "/davetiye/",
    title: "Doğum günü davetiyesi: parti planı, harita ve katılım formu",
    text: "Tema renkleri, geri sayım, parti planı, katılım formu ve WhatsApp'tan paylaşım. Temel 990 ₺'den başlar (ilk dönem, tek sefer). 48 saatte taslak, beğenmezsen ödeme yok.",
    btn: "Davetiye paketlerini gör",
    ghost: { href: "/davetiye/ornekler/dogum-gunu/", label: "Doğum günü örneğini aç" },
    wa: "Merhaba Ömer, doğum günü davetiyesi için bilgi almak istiyorum.",
  }),
};
