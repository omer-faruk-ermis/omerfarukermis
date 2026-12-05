import { cta, ad, note, steps, table, sozler } from "../lib.mjs";

const kisa = [
  { tag: "kısa", t: "Hayatımızın en güzel gününde yanımızda olmanızı istiyoruz.\nAyşe & Mehmet\n12 Haziran 2027 Cumartesi, 19.00" },
  { tag: "kısa", t: "Evleniyoruz.\nSevincimizi sizinle paylaşmak için sabırsızlanıyoruz." },
  { tag: "kısa", t: "İki ayrı hikâye bugün tek isim altında devam ediyor.\nSizi de aramızda görmek isteriz." },
  { tag: "kısa", t: "Bir ömür sürecek bir \"evet\"e şahit olur musunuz?" },
  { tag: "kısa", t: "Nikâhımızda bir sandalye sizin için ayrıldı.\nGelmezseniz boş kalacak." },
  { tag: "kısa", t: "Biz hazırız, bir tek siz eksiksiniz.\nDüğünümüze bekliyoruz." },
  { tag: "kısa", t: "Aynı sofraya oturduğumuz herkesle bu sofrayı da paylaşmak istiyoruz.\nDüğünümüze davetlisiniz." },
];

const klasik = [
  { tag: "klasik", t: "Kızımız Ayşe ile oğlumuz Mehmet'in hayatlarını birleştirdikleri bu mutlu günde sizleri de aramızda görmekten onur duyarız." },
  { tag: "klasik", t: "Sevgiyle başlayan bu yolda ilk adımımızı atarken, dualarınızı ve varlığınızı yanımızda istiyoruz.\nNikâh ve düğün törenimize teşriflerinizi rica ederiz." },
  { tag: "klasik", t: "Mutluluğumuzu paylaşmanız dileğiyle,\nAyşe ile Mehmet'in düğün törenine sizleri saygıyla davet ederiz." },
  { tag: "klasik", t: "Bir yuva kurmanın heyecanını yaşadığımız bu güzel günde sizleri de aramızda görmek, sevincimizi tamamlayacaktır." },
  { tag: "klasik", t: "Evliliğimizin ilk gününde, sevdiklerimizin yanımızda olması bizim için en büyük hediyedir.\nTeşrifinizi bekleriz." },
  { tag: "klasik", t: "Ailelerimizin rızası ve sevdiklerimizin dualarıyla evleniyoruz.\nBu mutlu günde sizleri de aramızda görmek isteriz." },
  { tag: "klasik", t: "Nikâh törenimizi ve ardından verilecek yemeği şereflendirmenizi rica ederiz." },
];

const dini = [
  { tag: "dualı", t: "Allah'ın izniyle, Peygamberimizin sünnetiyle hayatlarımızı birleştiriyoruz.\nDualarınızla aramızda olmanızı rica ederiz." },
  { tag: "dualı", t: "Rabbimin takdiriyle başlayan bu yolda, hayırlı bir yuva kurmak niyetiyle evleniyoruz.\nMutluluğumuza ortak olmanızı dileriz." },
  { tag: "dualı", t: "Yüce Allah'ın huzur ve bereket dolu bir yuva nasip etmesi duasıyla,\nnikâh merasimimize sizleri davet ediyoruz." },
  { tag: "dualı", t: "Hayırlı bir başlangıç için dualarınıza ihtiyacımız var.\nNikâhımızda ve düğünümüzde sizleri aramızda görmek isteriz." },
  { tag: "dualı", t: "Allah'ın izniyle kurduğumuz yuvamızın ilk gününde, bizim için edeceğiniz bir dua her şeyden kıymetlidir." },
  { tag: "dualı", t: "Rabbim aynı yöne bakmayı nasip etti.\nBu güzel başlangıçta sizlerin de dualarınız bizimle olsun.\nMevlid ve nikâh merasimimize davetlisiniz." },
  { tag: "dualı", t: "Hayırlısıyla evleniyoruz.\nSevincimizi paylaşmanız ve hayır dualarınızla bizi uğurlamanız dileğiyle." },
];

const modern = [
  { tag: "esprili", t: "Uzun süre düşündük, listeler yaptık, birbirimizi çok fazla güldürdük.\nKarar verdik: evleniyoruz.\nGel, dans pistinde görüşelim." },
  { tag: "esprili", t: "Mehmet sonunda bulaşık makinesini doğru yerleştirmeyi öğrendi.\nAyşe de kabul etti.\nDüğünümüze bekliyoruz!" },
  { tag: "modern", t: "Kısa versiyon: evleniyoruz.\nUzun versiyonu düğünde anlatırız." },
  { tag: "esprili", t: "Halay başını şimdiden ayarladık, bir tek sen eksiksin.\nRahat ayakkabını unutma." },
  { tag: "modern", t: "12.06.2027\nTakvimine şimdiden yaz, o akşam başka plan yapma.\nAyşe & Mehmet evleniyor." },
  { tag: "esprili", t: "Yıllardır \"Ne zaman evleniyorsunuz?\" diye soranlara cevabımız:\n12 Haziran 2027, saat 19.00.\nGelin, görün, bir daha sormayın." },
  { tag: "modern", t: "Sade bir tören, güzel bir yemek, çok dans.\nSen de gelirsen tam olur." },
];

const siirsel = [
  { tag: "şiirsel", t: "Aynı göğe bakan iki pencere,\nbugün tek bir eve açılıyor.\nO evin ilk misafiri siz olun." },
  { tag: "şiirsel", t: "Bir çay demlenir gibi sabırla,\nbir türkü söylenir gibi gönülden\nbaşladı hikâyemiz.\nŞimdi en güzel faslına davetlisiniz." },
  { tag: "şiirsel", t: "Yolumuz bir oldu, sözümüz bir oldu.\nSevincimiz eksik kalmasın diye\nsizi de yanımızda istiyoruz." },
  { tag: "şiirsel", t: "Baharda tanıştık, yazın evleniyoruz.\nMevsimlerin en güzelini seninle paylaşmak isteriz." },
  { tag: "şiirsel", t: "İki kalbin bir sofrada buluştuğu gece,\nsizin sesiniz de bu şarkının bir parçası olsun." },
  { tag: "şiirsel", t: "Elimizi tutan her dost,\nbu yolun bir taşını döşedi.\nŞimdi o yolun başında sizi bekliyoruz." },
  { tag: "şiirsel", t: "Gün batarken nikâh masasında,\ngece boyunca dostlarla.\nBu akşamın ışığı siz olun." },
];

const aile = [
  { tag: "aile", t: "Kızımız Ayşe ile Sayın Yılmaz ailesinin oğlu Mehmet'in evlilik törenine sizleri davet etmekten mutluluk duyarız.\nFatma & Ali Demir" },
  { tag: "aile", t: "Evlatlarımızın mutluluğu, bizim mutluluğumuzdur.\nBu sevinçli günümüzde sizleri de aramızda görmek isteriz.\nDemir ve Yılmaz aileleri" },
  { tag: "aile", t: "Oğlumuz Mehmet ile gelinimiz Ayşe'nin düğününde, yıllardır kapımızı açık tuttuğunuz gibi bu kez biz sizi ağırlamak istiyoruz." },
  { tag: "aile", t: "Büyüttüğümüz kızımızı bugün yeni bir yuvaya uğurluyoruz.\nGözümüz yaşlı, gönlümüz dolu.\nBu günde yanımızda olmanız bizi çok sevindirir." },
  { tag: "aile", t: "Rahmetli büyüklerimizin hayır dualarıyla, ailelerimizin rızasıyla\nAyşe ile Mehmet'i evlendiriyoruz.\nŞerefinize sofra kuruldu." },
  { tag: "aile", t: "İki aile olarak bir araya geldik, şimdi bir ailenin büyüklüğünde sevinç yaşıyoruz.\nDüğünümüze bekleriz." },
  { tag: "aile", t: "Hayırlı bir kısmet için ettiğiniz dualar kabul oldu.\nŞimdi sıra düğün sofrasında." },
];

const dijital = [
  { tag: "whatsapp", t: "Merhaba Ayşe teyze, 12 Haziran'da evleniyoruz ve seni mutlaka aramızda görmek istiyoruz.\nDavetiyemiz bu linkte, konum ve katılım formu da içinde:\n[davetiye linki]" },
  { tag: "whatsapp", t: "Sevgili dostlar,\ndüğün davetiyemiz hazır. Linke dokununca tarih, saat, salonun konumu ve katılım formu açılıyor.\nGelip gelemeyeceğinizi formdan iki dokunuşla bildirirseniz çok seviniriz.\n[davetiye linki]" },
  { tag: "whatsapp", t: "Basılı davetiyeyi elden getiremediğimiz için kusura bakmayın.\nDüğünümüzün bütün bilgileri bu linkte:\n[davetiye linki]\nSizi bekliyoruz." },
  { tag: "grup", t: "Aile grubumuza müjdeli haber:\nAyşe ile Mehmet 12 Haziran 2027'de evleniyor!\nDavetiye, konum ve LCV formu burada: [davetiye linki]" },
  { tag: "hatırlatma", t: "Düğünümüze 1 hafta kaldı!\nHenüz katılım bildirmediysen davetiyedeki formdan iki dokunuşla bildirebilirsin.\nYol tarifi de linkte: [davetiye linki]" },
  { tag: "instagram", t: "Evleniyoruz.\nTarih, mekân ve davetiyemizin linki profilimizde.\nSevdiklerimizin hepsini aynı akşam bir arada görmek istiyoruz." },
  { tag: "teşekkür", t: "Dün akşam yanımızda olan herkese teşekkür ederiz.\nDüğünden fotoğraflar davetiye sayfamızda, aynı linkte sizi bekliyor." },
];

export default {
  order: 10,
  featured: 3,
  slug: "dugun-davetiyesi-sozleri",
  cat: "davetiye",
  keyword: "düğün davetiyesi sözleri",
  secondary: ["davetiye metinleri", "davetiye yazıları", "kısa davetiye sözleri", "dini davetiye sözleri", "modern davetiye sözleri", "whatsapp düğün davet mesajı"],
  title: "Düğün Davetiyesi Sözleri: 49 Özgün Metin (Kopyala)",
  desc: "Kısa, klasik, dualı, esprili, şiirsel ve aile ağzından 49 özgün düğün davetiyesi sözü. Tek dokunuşla kopyala; WhatsApp mesajı ve LCV satırı örnekleri.",
  h1: "Düğün davetiyesi sözleri: 49 özgün metin, tek dokunuşla kopyala",
  crumb: "Düğün davetiyesi sözleri",
  cardText: "Kısa, klasik, dualı, esprili, şiirsel ve aile ağzından 49 metin. Hepsi kopyalanabilir.",
  lead: "İnternette aynı beş cümle dolaşıyor, misafirlerin de onları ezbere biliyor. Burada sıfırdan yazdığım 49 metin var; beğendiğini kopyala, isimleri ve tarihi değiştir, kullan.",
  short: `<p>İyi bir düğün davetiyesi sözü 1-3 cümledir, kimin evlendiğini ve misafiri neden yanında istediğini söyler. Örnek:</p>
<blockquote>"Hayatımızın en güzel gününde yanımızda olmanızı istiyoruz. Ayşe &amp; Mehmet, 12 Haziran 2027 Cumartesi, 19.00"</blockquote>
<p>Sözün altına isimler, tarih ve saat, mekân ve katılım (LCV) satırı eklenir. Aşağıda 7 tarzda 49 metin var.</p>`,
  body: `
<h2 id="nasil-secilir">Davetiye sözünü seçmeden önce iki karar</h2>
<p>Metin seçerken çoğu çift doğrudan en "güzel" cümleye gidiyor. Ben önce iki şeyi netleştirmeni öneririm, çünkü sözün tonu bu ikisine göre değişiyor.</p>
<ol>
<li><strong>Davetiye kimin ağzından?</strong> Çiftin kendisi mi davet ediyor, yoksa aileler mi? Anadolu'da hâlâ yaygın olan, davetin anne-baba adına yapılmasıdır. Büyükşehirde genç çiftler kendi adlarına yazıyor. İkisi de doğru; yeter ki tek bir ağız seç, "biz" ile "kızımız" aynı metne karışmasın.</li>
<li><strong>Misafir listen kimlerden oluşuyor?</strong> 300 kişilik bir düğünde dedenin köyden arkadaşı da var, iş yerindeki yöneticin de. Esprili bir metin 30 yaş altı arkadaş grubunda çok iyi çalışır ama büyükler için biraz havada kalabilir. Karışık bir listede klasik ya da kısa metin en güvenli seçim.</li>
</ol>
<p>Benim pratik çözümüm: basılı ya da resmi davetiyede klasik bir metin, arkadaşlara giden WhatsApp mesajında daha rahat bir dil. <a href="/davetiye/">Dijital davetiyede</a> ikisini aynı sayfada kullanmak da mümkün.</p>

<h2 id="kisa">Kısa ve sade düğün davetiyesi sözleri</h2>
<p>Kartın üstünde az yer varsa ya da tasarım sadeyse bunlar. Hepsi tek bakışta okunuyor.</p>
${sozler(kisa, "dd")}

<h2 id="klasik">Klasik ve geleneksel davetiye metinleri</h2>
<p>Her yaştan misafire uygun, ağırbaşlı metinler. "Teşrif", "şereflendirmek" gibi kelimeler resmi bir hava verir; istemezsen "katılımınızı" ya da "gelmenizi" yazabilirsin.</p>
${sozler(klasik, "dd")}
${ad({ id: "davetiye" })}

<h2 id="duali">Dualı davetiye sözleri</h2>
<p>Burada bilerek ayet ya da hadis meali yazmadım. Kaynağı belirsiz, yanlış aktarılmış alıntılar internette çok dolaşıyor ve davetiyeye basıldıktan sonra düzeltmek mümkün değil. Bir ayet kullanmak istiyorsan mealini güvenilir bir kaynaktan, örneğin Diyanet'in meal sitesinden kontrol ederek ekle. Aşağıdakiler, her ailenin rahatça kullanabileceği dua cümleleri.</p>
${sozler(dini, "dd")}

<h2 id="modern">Modern ve esprili düğün davetiyesi sözleri</h2>
<p>Arkadaş ağırlıklı bir listede ya da sadece gençlere gidecek ayrı bir mesajda bunlar çok iyi iş görür. Espriyi kendinize uyarlayın: kendi iç şakanız, hiçbir hazır cümleden daha komiktir.</p>
${sozler(modern, "dd")}

<h2 id="siirsel">Şiirsel ve romantik metinler</h2>
<p>Ünlü şairlerin dizelerini davetiyeye koymak yaygın ama aynı dizeler binlerce davetiyede tekrarlanıyor. Bunlar şiir tadında ama size ait olabilecek kısa metinler.</p>
${sozler(siirsel, "dd")}
${cta({
  eyebrow: "Dijital davetiye",
  href: "/davetiye/",
  title: "Seçtiğin sözü müzikli bir davetiyeye koyalım",
  text: "Zarf açılışı, geri sayım, salonun konumu ve WhatsApp'tan katılım formu tek linkte. 48 saatte taslak gelir; önce taslak, beğenmezsen ödeme yok. Paketler 990 ₺'den başlıyor.",
  btn: "Davetiye paketlerini gör",
  ghost: { href: "/davetiye/ornekler/", label: "Örnekleri aç" },
  wa: "Merhaba Ömer, düğün davetiyesi için bilgi almak istiyorum.",
})}

<h2 id="aile">Anne-baba ve aile ağzından davetiye sözleri</h2>
<p>Aile adına yazılan davetiyede imza kısmına anne ve babanın adları ya da iki ailenin soyadı yazılır. İki aile birlikte davet ediyorsa genelde gelinin ailesi önce yazılır, ama bunu ailelerinizle konuşup karar verin; küçük bir sıra meselesi büyük kırgınlık çıkarabiliyor.</p>
${sozler(aile, "dd")}

<h2 id="whatsapp">WhatsApp ve dijital davetiye için mesajlar</h2>
<p>Dijital davetiye gönderirken linki tek başına yollamak soğuk duruyor. Linkin üstüne bir-iki cümle eklemek, özellikle büyükler için "bu ne, açayım mı" tereddüdünü ortadan kaldırıyor. [davetiye linki] yazan yere kendi linkini koy.</p>
${sozler(dijital, "dd")}
${note("<strong>Kişisel dokunuş fark ediyor.</strong> Aynı mesajı 200 kişiye toplu göndermek yerine en yakın 20-30 kişiye adıyla hitap ederek yaz. \"Sevgili Hasan amca\" ile başlayan mesaja cevap gelme ihtimali, isimsiz mesajdan belirgin şekilde yüksek.", "tip")}

<h2 id="bilgiler">Davetiyede mutlaka bulunması gereken bilgiler</h2>
<p>Söz ne kadar güzel olursa olsun, misafir "saat kaçta, nerede?" sorusunun cevabını bulamazsa seni arar. Aşağıdaki tabloyu kontrol listesi olarak kullan.</p>
${table(["Bilgi", "Örnek yazım", "Not"], [
  ["Çiftin adları", "Ayşe &amp; Mehmet", "Soyadı opsiyonel; aile adına davette ailelerin soyadı yazılır"],
  ["Tarih ve gün", "12 Haziran 2027 Cumartesi", "Gün adını mutlaka yaz, takvime bakmayı unutan çok olur"],
  ["Saat", "19.00", "Türkçede saat noktayla yazılır: 19.00. \"Akşam 7\" yazma, karışır"],
  ["Tören türü", "Nikâh töreni ve yemek", "Kına, nikâh, düğün ayrıysa her biri ayrı satır"],
  ["Mekân", "Gölbaşı Göl Kır Düğünü, Ankara", "Açık adres + harita linki. Dijitalde tek dokunuşla açılmalı"],
  ["Katılım (LCV)", "Lütfen 1 Haziran'a kadar bildiriniz", "Yemekli düğünde kişi sayısı için şart"],
  ["İletişim", "0555 000 00 00 (Mehmet)", "Bir numara yeter; iki aile ayrı ayrı yazınca karışır"],
])}

<h2 id="yazim">Yazım ipuçları: sıra, tarih, LCV satırı</h2>
<h3>İsimlerin sırası</h3>
<p>Geleneksel kullanımda gelinin adı önce yazılır: "Ayşe &amp; Mehmet". Aile davetinde de çoğu yerde önce gelin tarafı gelir. Bu bir kural değil, alışkanlık; tasarımda hangisi dengeli duruyorsa onu seçebilirsiniz.</p>
<h3>Tarih ve saat</h3>
<p>En okunaklı biçim: <strong>12 Haziran 2027 Cumartesi, saat 19.00</strong>. "12.06.2027" tasarımda şık durur ama yaşlı misafirler gün ve ay karışıklığı yaşayabilir; rakamlı tarihi kullanıyorsan altına yazıyla da ekle. "Pazar" ile "Pazartesi"yi kontrol et: davetiyede en sık yapılan hata gün adının yanlış olması.</p>
<h3>Adres ve LCV satırı örnekleri</h3>
<ul>
<li>"Katılımınızı 1 Haziran'a kadar Mehmet'e (0555 000 00 00) bildirmenizi rica ederiz."</li>
<li>"Gelip gelemeyeceğinizi davetiyedeki formdan iki dokunuşla bildirebilirsiniz."</li>
<li>"Salonumuz sınırlı kapasitelidir, davetiye kişiye özeldir."</li>
<li>"Çiçek yerine, adımıza bir eğitim vakfına yapacağınız bağışı memnuniyetle karşılarız." (Bağış tercihiniz varsa kurumu kendiniz belirleyin.)</li>
</ul>

<h2 id="hatalar">Sık yapılan hatalar</h2>
<ul>
<li><strong>Uzun metin.</strong> Dört satırı geçen söz, tarih ve adresi gölgede bırakır. Davetiyenin yıldızı bilgi olmalı.</li>
<li><strong>İnternetten bulunan şiiri kaynağını kontrol etmeden basmak.</strong> Yanlış şaire atfedilmiş dizeler çok yaygın.</li>
<li><strong>Tek bir telefon numarası yerine dört numara.</strong> Misafir kimi arayacağını şaşırır.</li>
<li><strong>Harita linki eklememek.</strong> "Eski PTT'nin karşısı" tarifini düğün salonunu bulmaya çalışan biri için yetersiz.</li>
<li><strong>Son kontrolü tek kişinin yapması.</strong> Basmadan ya da göndermeden önce metni en az iki kişiye yüksek sesle okut.</li>
</ul>
<p>Kına ve nişan için ayrı metinler arıyorsan <a href="/rehber/kina-gecesi-davetiye-sozleri/">kına gecesi davetiye sözleri</a> ve <a href="/rehber/nisan-davetiyesi-sozleri/">nişan davetiyesi sözleri</a> rehberlerine bak.</p>
`,
  faq: [
    { q: "Düğün davetiyesine ne yazılır?", a: "Kısa bir davet sözü, çiftin adları, tarih ve gün adı, saat, tören türü, mekân ve harita bilgisi, katılım (LCV) satırı ve bir iletişim numarası yazılır. Söz 1-3 cümleyi geçmemeli." },
    { q: "Davetiyede önce gelinin adı mı yazılır?", a: "Geleneksel kullanımda gelinin adı önce yazılır, örneğin Ayşe &amp; Mehmet. Bu bir kural değil, alışkanlıktır; aileler ve tasarım dengesine göre değiştirilebilir." },
    { q: "Davetiyede tarih nasıl yazılır?", a: "En okunaklı biçim gün ve ayı yazıyla, gün adını da ekleyerek yazmaktır: 12 Haziran 2027 Cumartesi, saat 19.00. Saat Türkçede noktayla yazılır." },
    { q: "Dini davetiye sözlerinde ayet kullanılır mı?", a: "Kullanılabilir, ama mealini Diyanet gibi güvenilir bir kaynaktan kontrol ederek eklemek gerekir. İnternette yanlış aktarılmış alıntılar yaygın. Emin değilsen \"Allah'ın izniyle\" gibi dua cümleleri yeterlidir." },
    { q: "WhatsApp'tan düğün davetiyesi göndermek ayıp mı?", a: "Artık yaygın ve kabul gören bir yol. Linkin üstüne kişiye adıyla hitap eden bir-iki cümle eklemek ve büyükleri ayrıca telefonla aramak, gönderiyi samimi kılar." },
    { q: "Bu davetiye sözlerini kullanmak ücretsiz mi?", a: "Evet. Sayfadaki 49 metnin hepsini kendi davetiyende serbestçe kullanabilir, istediğin gibi değiştirebilirsin." },
  ],
  related: ["kina-gecesi-davetiye-sozleri", "nisan-davetiyesi-sozleri", "dijital-davetiye-nasil-hazirlanir"],
  sideTool: { href: "/davetiye/ornekler/", name: "Davetiye örnekleri", desc: "Canlı dijital davetiyeleri telefonunda aç", icon: "✉" },
  adCtx: "genel",
  endCta: cta({
    eyebrow: "Dijital davetiye",
    href: "/davetiye/",
    title: "Sözü buldun. Davetiyeyi 48 saatte hazırlayalım.",
    text: "Müzik, geri sayım, konum ve WhatsApp LCV tek linkte. Temel 990 ₺, Standart 1.790 ₺, Premium 2.990 ₺ (ilk dönem, tek sefer). Önce taslak, beğenmezsen ödeme yok.",
    btn: "Dijital davetiye yaptır",
    ghost: { href: "/davetiye/ornekler/", label: "Örnekleri aç" },
    wa: "Merhaba Ömer, düğün davetiyesi için bilgi almak istiyorum.",
  }),
};
