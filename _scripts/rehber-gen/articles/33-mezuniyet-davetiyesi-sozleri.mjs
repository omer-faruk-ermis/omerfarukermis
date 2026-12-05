import { cta, ad, note, table, sozler } from "../lib.mjs";

const universite = [
  { tag: "üniversite", t: "Dört yıl, sayısız vize ve final bitti.\nKepimi atarken seni de orada görmek istiyorum.\n25 Haziran 2027 Cuma, 10.00" },
  { tag: "üniversite", t: "Gece yarısı çalışmaları, kantinde biten çaylar, son dakika teslimleri.\nHepsinin karşılığını alıyorum, mezuniyetime gel." },
  { tag: "üniversite", t: "Diplomamı alırken alkışlayacak kalabalığın en önünde sen ol.\nİpek · Mimarlık '27" },
  { tag: "üniversite", t: "Sabah kepimizi atıyoruz, akşam deniz kenarında kutluyoruz.\nİkisine de davetlisin." },
  { tag: "üniversite", t: "Bu diplomada benim kadar sizin de emeğiniz var.\nMezuniyet törenimde aramızda olmanızı isterim." },
  { tag: "üniversite", t: "Son ders bitti, son sınav verildi, son kez kampüsteyiz.\nBu son günü birlikte uğurlayalım." },
  { tag: "yüksek lisans", t: "Tez teslim edildi, savunma geçti!\nYüksek lisans mezuniyetimi kutlarken sizi de yanımda görmek isterim." },
];

const lise = [
  { tag: "lise", t: "On iki yıllık okul hayatı bir kep atışıyla bitiyor.\nLise mezuniyet törenimize davetlisin." },
  { tag: "lise", t: "Sınıf arkadaşlarımla son kez aynı fotoğraftayız.\nO karede siz de olun." },
  { tag: "lise", t: "Okul bitti, yeni sayfa açılıyor.\nMezuniyet balomuzda dans etmeye hazır mısın?" },
  { tag: "anaokulu", t: "Minik kepler takıldı, cüppeler giyildi!\nAnaokulu mezuniyet şenliğimizde çocuklarımızı birlikte alkışlayalım." },
  { tag: "ilkokul", t: "Kızımız Zeynep ilkokulu bitiriyor.\nKarne ve mezuniyet gününde sevincimize ortak olmanızı isteriz." },
];

const aile = [
  { tag: "aile adına", t: "Oğlumuz Can'ın tıp fakültesinden mezuniyetini gururla duyuruyoruz.\nTörene ve ardından vereceğimiz yemeğe sizleri de bekleriz." },
  { tag: "aile adına", t: "Yıllarca dua ettiğimiz bu günü sevdiklerimizle paylaşmak istiyoruz.\nKızımız İpek'in mezuniyet törenine davetlisiniz." },
  { tag: "aile adına", t: "Ailemizin ilk üniversite mezunu kep atıyor.\nBu gururlu günümüzde yanımızda olun." },
  { tag: "aile adına", t: "Emeğin, sabrın ve uykusuz gecelerin sonu: bir diploma.\nOğlumuzu birlikte kutlayalım." },
];

const eglenceli = [
  { tag: "eğlenceli", t: "Resmi olarak öğrenci değilim!\nÖğrenci indirimime veda partisine davetlisin." },
  { tag: "eğlenceli", t: "Kepi attım, nereye düştüğünü bilmiyorum.\nBulmama yardım etmek için mezuniyet partime gel." },
  { tag: "eğlenceli", t: "Annem \"sonunda\" dedi, babam \"aferin\" dedi, sen ne diyeceksin?\nPartide söyle." },
  { tag: "eğlenceli", t: "CV'me bir satır eklendi, takvimime bir parti.\nCuma akşamı, Kordon'da." },
  { tag: "eğlenceli", t: "Bitti mi? Bitti!\nMezuniyet partisi bu cumartesi, kutlamaya hazır gel." },
  { tag: "kısa", t: "Mezun oldum! Seni de kutlamada bekliyorum." },
  { tag: "kısa", t: "Kep atma töreni · 25 Haziran · 10.00\nYanımda ol." },
  { tag: "kısa", t: "Diploma tamam, parti sırada. Gel!" },
  { tag: "kısa", t: "Okul bitti, hayat başlıyor. İlk kutlamaya sen de gel." },
  { tag: "kısa", t: "Bir kep, bir diploma, bir sürü sarılma. Bekliyorum." },
];

const whatsapp = [
  { tag: "whatsapp", t: "Merhaba! 25 Haziran Cuma 10.00'da mezuniyet törenim var, akşam da küçük bir kutlama yapıyorum. İkisine de gelirsen çok sevinirim.\nKonum ve program: [davetiye linki]" },
  { tag: "whatsapp", t: "Hocam, mezuniyet törenime sizi de davet etmek isterim. Bu süreçte verdiğiniz destek için ayrıca teşekkür ederim. Program bilgisi linkte: [davetiye linki]" },
  { tag: "whatsapp", t: "Sevgili teyzeciğim, sonunda mezun oluyorum! Törene aile olarak 3 kişi girebiliyoruz, akşamki yemekte ise herkesi bekliyoruz. Detaylar burada: [davetiye linki]" },
  { tag: "sınıf grubu", t: "Arkadaşlar, mezuniyet partisi için yer ayarlandı. Saat, adres ve kişi başı ücret linkte; gelecekleri formdan yazarsanız masayı ona göre ayırtacağız: [davetiye linki]" },
  { tag: "hatırlatma", t: "Yarın büyük gün!\nTören 10.00'da başlıyor, giriş kapısı ve otopark bilgisi davetiyede: [davetiye linki]" },
  { tag: "teşekkür", t: "Mezuniyetimde yanımda olduğunuz, tebrikleriniz ve hediyeleriniz için çok teşekkür ederim.\nBu diplomada hepinizin payı var." },
];

export default {
  order: 33,
  slug: "mezuniyet-davetiyesi-sozleri",
  cat: "davetiye",
  keyword: "mezuniyet davetiyesi sözleri",
  secondary: ["mezuniyet davet mesajı", "üniversite mezuniyet davetiyesi sözleri", "lise mezuniyet davetiyesi", "anaokulu mezuniyet davetiyesi sözleri", "mezuniyet partisi davet mesajı", "kısa mezuniyet sözleri"],
  title: "Mezuniyet Davetiyesi Sözleri: 32 Kısa ve Anlamlı Örnek",
  desc: "Mezuniyet davetiyesi sözleri: üniversite, lise, anaokulu, aile adına, eğlenceli parti ve WhatsApp mesajı olarak 32 örnek. Kopyala, ismi değiştir, gönder.",
  h1: "Mezuniyet davetiyesi sözleri: 32 kısa ve anlamlı örnek",
  crumb: "Mezuniyet davetiyesi sözleri",
  cardText: "Üniversite, lise, anaokulu, aile adına ve parti daveti: 32 özgün söz, tek dokunuşla kopyala.",
  lead: "Mezuniyet davetiyesi iki işi birden yapar: bir töreni haber verir ve yılların emeğini kutlar. Kimin ağzından yazıldığı, hangi okul olduğu ve törenden sonra parti olup olmadığı metni değiştirir. Aşağıdaki sözleri bu yazı için ben yazdım; isim ve tarihi değiştirip kullanabilirsin.",
  short: `<p>Mezuniyet davetiyesine kısa bir davet sözü, mezun olanın adı ve bölümü, tören tarihi ve saati, yer ve harita, varsa parti ya da yemek saati ve katılım bildirimi yazılır. Örnek: \"Dört yıl, sayısız vize ve final bitti. Kepimi atarken seni de orada görmek istiyorum. 25 Haziran Cuma, 10.00\". Tören ve parti ayrı yerdeyse ikisini ayrı satırda ver. Aşağıda 32 hazır örnek var.</p>`,
  body: `
<h2 id="ne-yazilir">Mezuniyet davetiyesine ne yazılır?</h2>
${table(["Bilgi", "Örnek", "Not"], [
  ["Davet sözü", "1-3 cümle", "Aşağıdaki örneklerden seç"],
  ["Mezun olan", "İpek · Mimarlık '27", "Bölüm ve yıl davetiyeye karakter katar"],
  ["Tören", "25 Haziran 2027 Cuma, 10.00", "Kampüsteki salon ya da açık alan adı"],
  ["Parti / yemek", "Aynı gün 20.00, sahil restoranı", "Ayrı yerse ayrı harita linki"],
  ["Giriş bilgisi", "Kapı, otopark, davetiye kontrolü", "Bazı okullar misafir sayısını sınırlar"],
  ["Katılım bildirimi", "Son tarih ve form", "Tören kontenjanı ve masa için gerekli"],
])}
${note("<strong>Okulun misafir sınırına bak.</strong> Birçok üniversite törende mezun başına 2-4 misafir kartı veriyor. Bu durumda geniş çevreyi yalnızca akşamki partiye ya da yemeğe çağırmak, davetiyede de bunu açık yazmak en doğrusu: \"Tören aile ile, kutlama hepimizle\".", "tip")}

<h2 id="universite">Üniversite mezuniyet davetiyesi sözleri</h2>
${sozler(universite, "mezun")}

<h2 id="lise">Lise, ilkokul ve anaokulu için sözler</h2>
<p>Lise mezuniyetinde misafir çoğu zaman arkadaşlar ve aile; anaokulu ve ilkokulda ise davetiyeyi veliler gönderiyor. Okulun düzenlediği bir tören varsa davetiyede bunu belirtmek misafirin nereye gideceğini netleştirir.</p>
${sozler(lise, "mezun")}
${ad({ id: "davetiye" })}

<h2 id="aile">Aile adına mezuniyet davetiyesi sözleri</h2>
<p>Büyüklerin ve geniş akrabanın okuyacağı davetiyeler için. Ailenin ilk üniversite mezunu ya da uzun bir eğitimin (tıp, hukuk, doktora) sonu gibi bir durum varsa bunu söylemek davetiyeyi anlamlı yapar.</p>
${sozler(aile, "mezun")}

<h2 id="eglenceli">Eğlenceli ve kısa sözler</h2>
<p>Arkadaş grubuna gidecek parti davetleri için. Kısa olanlar basılı kartta ya da hikâye paylaşımında iyi duruyor.</p>
${sozler(eglenceli, "mezun")}

<h2 id="whatsapp">WhatsApp davet ve teşekkür mesajları</h2>
<p>Hocalarına, akrabalarına ve arkadaşlarına aynı mesajı atmak yerine ilk satırı kişiye göre değiştir. <code>[davetiye linki]</code> yazan yere kendi linkini yapıştır.</p>
${sozler(whatsapp, "mezun")}

<h2 id="program">Örnek mezuniyet günü programı</h2>
${table(["Saat", "Bölüm"], [
  ["10.00", "Mezuniyet töreni: isim okuma ve kep atma"],
  ["12.00", "Aileyle fotoğraf ve öğle yemeği"],
  ["20.00", "Mezuniyet partisi: yemek, müzik, slayt gösterisi"],
  ["22.00", "Pasta ve anı defteri"],
])}
<p>Tören ve partiyi kep atma animasyonu, harita ve geri sayımla gösteren dijital davetiyenin nasıl göründüğünü <a href="/davetiye/ornekler/mezuniyet/">mezuniyet davetiyesi örneğinde</a> telefonundan açıp görebilirsin. Törene kaç gün kaldığını misafirlerle paylaşmak istersen <a href="/geri-sayim/">geri sayım</a> aracını da kullanabilirsin.</p>

<h2 id="ipuclari">Mezuniyet davetiyesi için ipuçları</h2>
<ul>
<li><strong>Tören tarihi kesinleşince gönder.</strong> Okullar tören tarihini genellikle 3-6 hafta önce açıklıyor; tarih değişebiliyorsa \"Tarih kesinleşince güncellenecek\" notu ekle ya da linki sonradan güncellenebilen dijital davetiye kullan.</li>
<li><strong>Kıyafet notu.</strong> Akşam partisi şıksa ya da açık havadaysa bir satırla belirt.</li>
<li><strong>Fotoğrafları paylaşmak için bir yer ver.</strong> Misafirlerin çektiği fotoğrafları toplamak için davetiyeye bir klasör linki eklemek sonradan WhatsApp'ta yüzlerce fotoğraf aramaktan kurtarır.</li>
<li><strong>Hocalarına ayrı mesaj yaz.</strong> Toplu bir davetiye yerine kısa ve teşekkür içeren kişisel bir mesaj çok daha iyi karşılanır.</li>
</ul>
<p>Mezuniyetten sonra ilk iş başvurusu sırada ise <a href="/rehber/chatgpt-ile-cv-hazirlama/">ChatGPT ile CV hazırlama</a> rehberine bak. Dijital davetiyeyi kendin hazırlamak istersen adımları <a href="/rehber/dijital-davetiye-nasil-hazirlanir/">dijital davetiye nasıl hazırlanır</a> rehberinde anlattım.</p>
`,
  faq: [
    { q: "Mezuniyet davetiyesine ne yazılır?", a: "Kısa bir davet sözü, mezun olanın adı ve bölümü, tören tarihi ve saati, yer ve harita bilgisi, varsa parti ya da yemek saati ve katılım bildirimi için bir son tarih ya da form yazılır." },
    { q: "Kısa mezuniyet davetiyesi sözü örneği nedir?", a: "\"Mezun oldum! Seni de kutlamada bekliyorum.\" ya da \"Diploma tamam, parti sırada. Gel!\" gibi bir iki cümlelik metinler kısa davetiyeler için uygundur." },
    { q: "Mezuniyet davetiyesi ne zaman gönderilir?", a: "Okul tören tarihini kesinleştirdikten sonra, törenden 2-3 hafta önce göndermek uygundur. Tarih değişebiliyorsa sonradan güncellenebilen bir dijital davetiye kullanmak işini kolaylaştırır." },
    { q: "Aile adına mezuniyet davetiyesi nasıl yazılır?", a: "\"Kızımız İpek'in mezuniyet törenine davetlisiniz\" gibi mezun olanın adını ve okulunu belirten, ardından tören ve varsa yemek bilgisini veren bir metin yazılır. Davet edenin adı en altta anne-baba ya da aile soyadı olarak yer alır." },
    { q: "Anaokulu mezuniyet davetiyesine ne yazılır?", a: "Çocuğun adı, okulun adı, tören saati ve yeri yazılır. \"Minik kepler takıldı, cüppeler giyildi! Anaokulu mezuniyet şenliğimizde çocuklarımızı birlikte alkışlayalım.\" gibi sıcak ve kısa bir metin uygundur." },
  ],
  related: ["dogum-gunu-davetiye-sozleri", "dijital-davetiye-nasil-hazirlanir", "chatgpt-ile-cv-hazirlama"],
  linkFrom: ["chatgpt-ile-cv-hazirlama", "dogum-gunu-davetiye-sozleri"],
  sideTool: { href: "/davetiye/ornekler/mezuniyet/", name: "Mezuniyet davetiyesi örneği", desc: "Canlı örneği telefonunda aç", icon: "✉" },
  adSide: "davetiye",
  adCtx: "genel",
  endCta: cta({
    eyebrow: "Dijital davetiye",
    href: "/davetiye/",
    title: "Mezuniyet davetiyesi: tören, parti ve konum tek linkte",
    text: "Kep atma animasyonu, harita, geri sayım ve WhatsApp'tan katılım formu. Temel 990 ₺, Standart 1.790 ₺, Premium 2.990 ₺ (ilk dönem, tek sefer). 48 saatte taslak, beğenmezsen ödeme yok.",
    btn: "Davetiye paketlerini gör",
    ghost: { href: "/davetiye/ornekler/mezuniyet/", label: "Mezuniyet örneğini aç" },
    wa: "Merhaba Ömer, mezuniyet davetiyesi için bilgi almak istiyorum.",
  }),
};
