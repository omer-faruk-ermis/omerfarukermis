import { cta, ad, note, steps, table, sozler } from "../lib.mjs";

const geleneksel = [
  { tag: "geleneksel", t: "Allah'ın emri, Peygamber'in kavliyle kızımız Aslı'yı, oğulları Tolga'ya istemeye geliyorlar.\nBu hayırlı günde sizleri de aramızda görmek isteriz." },
  { tag: "geleneksel", t: "Kahveler pişecek, sözler verilecek.\nAslı ile Tolga'nın kız isteme merasiminde büyüklerimizin duasını bekliyoruz." },
  { tag: "geleneksel", t: "İki aile bir sofrada buluşuyor.\nKızımızın söz merasimine teşrifinizi rica ederiz.\nYıldırım ailesi" },
  { tag: "geleneksel", t: "Hayırlı bir iş için kahvemize buyurun.\n27 Mart 2027 Cumartesi, 19.30" },
  { tag: "geleneksel", t: "Büyüklerimizin rızası, dostlarımızın duasıyla bir yuvanın ilk sözü verilecek.\nSöz merasimimize davetlisiniz." },
  { tag: "geleneksel", t: "Kızımız için bir kapı çalınacak, bir söz kesilecek.\nO akşam sizin de evimizde olmanızı isteriz." },
  { tag: "dini", t: "Rabbimin izniyle, iki gencin hayırlı bir yuvaya ilk adımını atacağı söz merasimimize sizleri de bekleriz.\nAllah hayırlısını nasip etsin." },
  { tag: "geleneksel", t: "Bir fincan kahveyle başlayan bu güzel yolda, ilk duayı sizden duymak isteriz.\nKızımız Aslı'nın söz merasimine buyurun." },
  { tag: "aile adına", t: "Kızımızı istemeye gelecek misafirlerimizi ağırlarken, en yakınlarımızın da yanımızda olmasını isteriz.\nAnnesi ve babası" },
  { tag: "aile adına", t: "Oğlumuz Tolga için Aslı kızımızı istemeye gidiyoruz.\nBu mutlu günde yanımızda olmanızı arzu ederiz.\nKaya ailesi" },
];

const samimi = [
  { tag: "samimi", t: "Kahveyi tuzlu mu yapsam, şekerli mi?\nCevabını cumartesi akşamı birlikte göreceğiz. Söz merasimimize gel." },
  { tag: "samimi", t: "Bir kahve, bir yüzük, iki aile.\nAslı ile Tolga söz kesiyor, sen de orada ol." },
  { tag: "samimi", t: "Tolga sonunda cesaretini topladı!\nKız isteme günümüzde bize destek olmaya gel." },
  { tag: "samimi", t: "Kurdeleyi büyüklerimiz kesecek, alkışı sen tutacaksın.\nSöz merasimimize davetlisin." },
  { tag: "gelin ağzından", t: "Kahvemi pişirmeye hazırlanıyorum.\nO akşam yanımda en sevdiklerimi görmek istiyorum. Söz merasimime gelir misin?\nAslı" },
  { tag: "damat ağzından", t: "Ailemle birlikte hayatımın en önemli kapısını çalmaya gidiyorum.\nArkamda sizin dualarınız olsun.\nTolga" },
  { tag: "modern", t: "İlk resmî adım.\nAslı & Tolga · Söz · 27.03.2027 · 19.30 · Atakum" },
  { tag: "modern", t: "Evet demeden önce son bir kahve.\nKız isteme ve söz merasimimizde görüşelim." },
];

const kisa = [
  { tag: "kısa", t: "Söz merasimimize davetlisiniz.\nAslı & Tolga · 27 Mart Cumartesi · 19.30" },
  { tag: "kısa", t: "Hayırlısıyla, söz kesiyoruz.\nSizi de bekliyoruz." },
  { tag: "kısa", t: "Bir kahve, bir dua, bir söz.\nKız isteme günümüzde görüşelim." },
  { tag: "kısa", t: "Kahveler pişiyor, yüzükler hazır.\nSöz merasimimizde görüşmek dileğiyle." },
  { tag: "kısa", t: "Kızımızı istemeye geliyorlar.\nDuanız ve teşrifiniz bizim için kıymetli." },
  { tag: "kısa", t: "Aslı ile Tolga'nın sözü var.\nCumartesi akşamı, kahvemize buyurun." },
];

const whatsapp = [
  { tag: "whatsapp", t: "Merhaba, 27 Mart Cumartesi akşamı Aslı'nın kız isteme ve söz merasimi var. Sizi de evimizde görmek isteriz.\nSaat ve adres burada: [davetiye linki]" },
  { tag: "whatsapp", t: "Teyzeciğim, Tolga için cumartesi Aslı'yı istemeye gidiyoruz. Sen de bizimle gelirsen çok sevinirim. Toplanma saati ve adres linkte: [davetiye linki]" },
  { tag: "whatsapp", t: "Sevgili komşularımız, cumartesi akşamı kızımızın söz merasimi var. Kalabalık olmayacak, sadece yakınlarımız. Gelebilirseniz bizi çok mutlu edersiniz: [davetiye linki]" },
  { tag: "hatırlatma", t: "Yarın akşam söz merasimimiz var.\n19.30'da bekliyoruz, konum için linke dokunman yeterli: [davetiye linki]" },
  { tag: "erkek tarafı", t: "Kız evine 19.00'da birlikte gitmek için 18.30'da bizim evde toplanıyoruz.\nÇiçek ve çikolata hazır, siz sadece gelin." },
  { tag: "teşekkür", t: "Söz merasimimizde yanımızda olduğunuz ve dualarınız için çok teşekkür ederiz.\nNişan tarihimizi yakında paylaşacağız.\nAslı & Tolga" },
];

export default {
  order: 28,
  slug: "kiz-isteme-soz-davetiyesi-sozleri",
  cat: "davetiye",
  keyword: "kız isteme davetiye sözleri",
  secondary: ["söz davetiyesi sözleri", "söz merasimi davet mesajı", "kız isteme davet mesajı", "kısa söz davetiyesi yazısı", "söz kesme davetiyesi", "kız isteme whatsapp mesajı"],
  title: "Kız İsteme ve Söz Davetiyesi Sözleri: 30 Özgün Örnek",
  desc: "Kız isteme ve söz davetiyesi sözleri: geleneksel, samimi, gelin ve damat ağzından, kısa ve WhatsApp mesajı olarak 30 örnek. Kim kimi davet eder?",
  h1: "Kız isteme ve söz davetiyesi sözleri: 30 özgün örnek",
  crumb: "Kız isteme ve söz davetiyesi sözleri",
  cardText: "Geleneksel, samimi, gelin ve damat ağzından, WhatsApp: 30 söz, kopyala düğmeli.",
  lead: "Kız isteme ve söz, düğün ve nişana göre daha küçük, daha aile içi bir gün. Davetiyesi de buna uygun olmalı: sıcak, kısa ve kimin evine gelineceğini açıkça söyleyen. Aşağıdaki metinleri bu yazı için ben yazdım; isimleri, tarihi ve adresi değiştirip kullanabilirsin.",
  short: `<p>Kız isteme ve söz davetiyesine çiftin adları, tarih ve saat, merasimin yapılacağı ev ya da mekânın adresi ve davet eden aile yazılır. Geleneksel bir giriş için \"Allah'ın emri, Peygamber'in kavliyle\", samimi bir ton için \"Bir kahve, bir yüzük, iki aile\" gibi bir cümle seçebilirsin. Davetiyeyi genellikle kız tarafı kendi yakınlarına, erkek tarafı da kendi yakınlarına ayrı ayrı gönderir.</p>`,
  body: `
<h2 id="fark">Kız isteme, söz ve nişan: farkı ne?</h2>
${table(["", "Kız isteme", "Söz", "Nişan"], [
  ["Ne yapılır", "Erkek tarafı kız evine gelip kızı ister, kahve içilir", "İki aile anlaşır, yüzükler kırmızı kurdeleyle takılır", "Daha kalabalık, çoğu zaman salonda yapılan resmî kutlama"],
  ["Nerede", "Kız evi", "Kız evi ya da küçük bir mekân", "Salon, restoran, bahçe"],
  ["Kimler", "İki ailenin en yakınları", "Aileler ve yakın akraba", "Geniş akraba ve arkadaş çevresi"],
  ["Davetiye", "Genelde telefon ya da mesaj", "Kısa davetiye ya da dijital link", "Basılı ya da dijital davetiye"],
], "Yöreden yöreye değişir; birçok ailede kız isteme ve söz aynı akşam yapılır.")}
<p>Bugün birçok aile kız isteme ile sözü aynı akşam yapıyor: önce kahve içilip kız isteniyor, sonra yüzükler takılıyor. Davetiyede bunu \"kız isteme ve söz merasimi\" diye birlikte yazmak en doğrusu. Nişan için metin arıyorsan <a href="/rehber/nisan-davetiyesi-sozleri/">nişan davetiyesi sözleri</a> rehberinde ayrı örnekler var.</p>

<h2 id="kim">Davetiyeyi kim gönderir?</h2>
<p>Merasim kız evinde yapıldığı için ev sahibi kız tarafıdır; kendi yakınlarını o davet eder. Erkek tarafı ise kendi yakınlarına \"kız istemeye gidiyoruz\" diye haber verir ve toplanma saatini söyler. Bu yüzden iki aile aynı dijital davetiyeyi kullansa bile mesajın üstüne yazılan cümle farklı olur. Aşağıdaki WhatsApp örneklerinde iki tarafın mesajını da bulacaksın.</p>
${note("<strong>Kişi sayısını baştan konuşun.</strong> Kız evinin oturma kapasitesi sınırlıysa iki aile kaç kişiyle geleceğini önceden konuşsun. Davetiyeyi bu sayıya göre gönder; \"herkes gelsin\" diye geniş bir gruba atılan link evde sıkışıklık yaratır.", "tip")}

<h2 id="geleneksel">Geleneksel ve dini sözler</h2>
<p>Büyüklerin okuyacağı, ağırbaşlı bir ton isteyen davetiyeler için. \"Allah'ın emri, Peygamber'in kavliyle\" cümlesi kız istemenin en bilinen sözü; davetiyede de kullanılıyor.</p>
${sozler(geleneksel, "soz")}

<h2 id="samimi">Samimi, gelin ve damat ağzından sözler</h2>
<p>Arkadaşlara ve kuzenlere gidecek davetiyelerde daha rahat bir dil kullanılabilir. Tuzlu kahve geleneğine yapılan bir gönderme, metne gülümseten bir yerel renk katıyor.</p>
${sozler(samimi, "soz")}
${ad({ id: "davetiye" })}

<h2 id="kisa">Kısa söz davetiyesi sözleri</h2>
${sozler(kisa, "soz")}

<h2 id="whatsapp">WhatsApp davet, hatırlatma ve teşekkür mesajları</h2>
<p><code>[davetiye linki]</code> yazan yere kendi linkini yapıştır. Kız isteme genellikle küçük bir gün olduğu için mesajı toplu göndermek yerine kişi kişi atmak daha sıcak durur.</p>
${sozler(whatsapp, "soz")}

<h2 id="ipuclari">Söz davetiyesi için 5 ipucu</h2>
<ul>
<li><strong>Davetiyeyi 1-2 hafta önce gönder.</strong> Düğün ve nişana göre daha kısa bir süre yeterli; çoğu zaman yakın akrabaya yapılan bir davet.</li>
<li><strong>Ev adresinde kat ve daire numarasını yaz.</strong> Misafir apartman önünde telefonla seni aramasın. Harita linki de ekle.</li>
<li><strong>Erkek tarafı için toplanma saati ver.</strong> Kız evine hep birlikte gitmek için 30 dakika önce bir buluşma noktası belirtmek geleneği korur.</li>
<li><strong>Hediye notu yazma.</strong> Çiçek ve çikolatayı zaten erkek tarafı getirir; misafirlere hediye notu düşmek gerekmez.</li>
<li><strong>Sonrasını planla.</strong> Nişan ve düğün davetiyelerini aynı tasarımla yaparsan üçü bir set gibi görünür.</li>
</ul>
<p>Söz davetiyesinin dijital bir örneğini <a href="/davetiye/ornekler/soz-kiz-isteme/">kız isteme ve söz davetiyesi örneğinde</a> telefonundan açıp görebilirsin. Düğün aşamasına geldiğinde <a href="/rehber/dugun-davetiyesi-sozleri/">düğün davetiyesi sözleri</a> rehberinde 49 örnek var.</p>
`,
  faq: [
    { q: "Kız isteme davetiyesine ne yazılır?", a: "Çiftin adları, tarih ve saat, merasimin yapılacağı ev ya da mekânın adresi (kat ve daire numarasıyla), harita linki ve davet eden aile yazılır. Kısa ve sıcak bir davet sözü metni tamamlar." },
    { q: "Kız isteme davetiyesini kim gönderir?", a: "Merasim kız evinde yapıldığı için kız tarafı kendi yakınlarını davet eder. Erkek tarafı da kendi yakınlarına haber verip kız evine birlikte gitmek için bir toplanma saati belirler." },
    { q: "Söz davetiyesi sözü örneği nedir?", a: "\"Hayırlı bir iş için kahvemize buyurun.\" ya da \"Bir kahve, bir yüzük, iki aile. Aslı ile Tolga söz kesiyor, sen de orada ol.\" gibi kısa metinler söz davetiyesi için uygundur." },
    { q: "Kız isteme ile söz aynı gün yapılır mı?", a: "Evet, birçok ailede kız isteme ve söz aynı akşam yapılır: önce kahve içilip kız istenir, ardından yüzükler kırmızı kurdeleyle takılır. Davetiyede bu durumda \"kız isteme ve söz merasimi\" yazılır." },
    { q: "Söz davetiyesi ne zaman gönderilir?", a: "Söz genellikle yakın aile ve akrabayla yapılan küçük bir merasim olduğu için 1-2 hafta önce göndermek yeterlidir. Bir gün önce kısa bir hatırlatma mesajı da atılabilir." },
  ],
  related: ["nisan-davetiyesi-sozleri", "dugun-davetiyesi-sozleri", "kina-gecesi-davetiye-sozleri"],
  linkFrom: ["nisan-davetiyesi-sozleri"],
  sideTool: { href: "/davetiye/ornekler/soz-kiz-isteme/", name: "Söz davetiyesi örneği", desc: "Kız isteme için canlı örnek", icon: "✉" },
  adSide: "davetiye",
  adCtx: "genel",
  endCta: cta({
    eyebrow: "Dijital davetiye",
    href: "/davetiye/",
    title: "Söz, nişan ve düğün: aynı tasarımda üç davetiye",
    text: "Müzik, geri sayım, konum ve WhatsApp'tan katılım bildirimi. Temel 990 ₺, Standart 1.790 ₺, Premium 2.990 ₺ (ilk dönem, tek sefer). 48 saatte taslak, beğenmezsen ödeme yok.",
    btn: "Davetiye paketlerini gör",
    ghost: { href: "/davetiye/ornekler/soz-kiz-isteme/", label: "Söz örneğini aç" },
    wa: "Merhaba Ömer, kız isteme ve söz davetiyesi için bilgi almak istiyorum.",
  }),
};
