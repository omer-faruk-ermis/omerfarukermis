import { cta, ad, note, steps, table, sozler } from "../lib.mjs";

const geleneksel = [
  { tag: "geleneksel", t: "Kızımız Ayşe'nin ellerine kına yakacağımız bu gecede sizleri de aramızda görmek isteriz.\n11 Haziran 2027 Cuma, 20.00" },
  { tag: "geleneksel", t: "Baba ocağından ayrılmadan önceki son gecemde, türkülerimizi sizinle söylemek istiyorum.\nKına gecemize davetlisiniz." },
  { tag: "geleneksel", t: "Kınalar yakılsın, türküler söylensin.\nAyşe'nin kına gecesinde sizi de bekliyoruz." },
  { tag: "geleneksel", t: "Gelinimizin avucuna kına, gönlümüze sevinç yakılacak.\nBu güzel gecede aramızda olmanızı rica ederiz." },
  { tag: "geleneksel", t: "Kırmızı duvak, yanık türküler, bir tepsi kına.\nEksik olan bir tek sizsiniz." },
  { tag: "geleneksel", t: "Annemizin, ninemizin yaptığı gibi;\nkızımızı kınasıyla, duasıyla, türküsüyle uğurlamak istiyoruz.\nKına gecemize buyurun." },
  { tag: "geleneksel", t: "Kına gecesi davetimizdir.\nHanımlar arasında, kendi aramızda, gönlümüzce eğleneceğiz.\nTeşrifinizi bekleriz." },
  { tag: "geleneksel", t: "Ayşe'mizin kınası, Mehmet'imizin düğün öncesi son gecesi.\nİki ailenin sofrası bu gece bir arada kurulacak." },
  { tag: "geleneksel", t: "Kına tepsisi hazırlandı, mumlar dizildi.\nSizi de halkanın içinde görmek istiyoruz." },
];

const eglenceli = [
  { tag: "eğlenceli", t: "Bu gece ağlamak serbest, ama sonra pist bizim!\nAyşe'nin kına gecesine davetlisin." },
  { tag: "eğlenceli", t: "Kınamı yakın, sonra beni dans ederken izleyin.\nBir tek alkışınız eksik." },
  { tag: "eğlenceli", t: "Kız tarafı hazırlandı, oğlan tarafı haberdar edildi, DJ ayarlandı.\nKına gecemize gel, tadı kaçmasın." },
  { tag: "eğlenceli", t: "Kurallar basit:\n1. Kına yakılacak.\n2. Gözyaşı dökülecek.\n3. Sabaha kadar oynanacak.\nSen de gel, 3. maddeye yardım et." },
  { tag: "eğlenceli", t: "Bekârlığa veda, kınaya merhaba!\n11 Haziran Cuma akşamı rahat ayakkabını al, gel." },
  { tag: "eğlenceli", t: "Kırmızı giy, gönlünü aç, sesini hazırla.\nAyşe'nin kına gecesinde \"Yüksek yüksek tepelere\"yi hep bir ağızdan söyleyeceğiz." },
  { tag: "eğlenceli", t: "Bu gece kınayı ben yaktırıyorum, eğlenceyi siz getiriyorsunuz.\nAnlaştık mı?" },
  { tag: "eğlenceli", t: "Kızlar, son kez bekâr Ayşe'yi görme fırsatı.\nKaçırmayın." },
];

const duygusal = [
  { tag: "anne ağzından", t: "Kucağımda büyüttüğüm kızımın avucuna kına yakacağım.\nO gece yanımda olun ki hüznümü sevince çevirebileyim." },
  { tag: "anne ağzından", t: "Kızım yeni evine gitmeden önce, onu bu evden dualarla uğurlamak istiyoruz.\nKına gecemize sizleri bekleriz.\nAnnesi Fatma Demir" },
  { tag: "duygusal", t: "Yıllarca aynı odada sırlarımızı paylaştığımız ablamın kınası var.\nGelin, bu gece onu birlikte uğurlayalım." },
  { tag: "duygusal", t: "Avucuma yakılan kına, bu evden götürdüğüm en güzel hatıra olacak.\nO gece sizi de yanımda istiyorum." },
  { tag: "anne ağzından", t: "Bir ömür kızımın saçını taradım, bu gece de kınasını yakacağım.\nSevincime ortak olun." },
  { tag: "duygusal", t: "Gelinlik giymeden önce, sevdiğim kadınların arasında son bir gece.\nTürkü, kına, dua ve kahkaha.\nKına gecemde görüşmek dileğiyle." },
  { tag: "duygusal", t: "Babamın kızı, annemin göz bebeği olarak son gecem.\nBu gece beni bırakmayın." },
  { tag: "anne ağzından", t: "Kınamız var, sofralarımız hazır.\nKızımızın mutluluğu için edeceğiniz dua bizim için en değerli hediye.\nDemir ailesi" },
];

const kisa = [
  { tag: "whatsapp", t: "Merhaba, 11 Haziran Cuma akşamı Ayşe'nin kına gecesi var. Seni de aramızda görmek isteriz.\nDavetiye, saat ve konum burada: [davetiye linki]" },
  { tag: "whatsapp", t: "Kızlar, kına gecesinin tarihi belli oldu: 11 Haziran Cuma, 20.00.\nKırmızı kıyafet tercihimiz.\nDetaylar: [davetiye linki]" },
  { tag: "whatsapp", t: "Sevgili teyzeciğim, kızımızın kınasına seni mutlaka bekliyoruz. Adres ve yol tarifi bu linkte, gelip gelemeyeceğini de oradan bildirebilirsin: [davetiye linki]" },
  { tag: "kısa", t: "Kına gecemize davetlisiniz.\nAyşe · 11 Haziran 2027 Cuma, 20.00" },
  { tag: "kısa", t: "Bir avuç kına, bir ömür hatıra.\nKına gecemizde görüşelim." },
  { tag: "hatırlatma", t: "Yarın akşam kınamız var!\nKonum için linke dokunman yeterli: [davetiye linki]\nKırmızını unutma." },
  { tag: "kına + düğün", t: "Cuma akşamı kına, cumartesi akşamı düğün.\nİkisinin bilgisi de tek davetiyede, gelebileceğin geceyi formdan işaretlemen yeterli: [davetiye linki]" },
];

export default {
  order: 11,
  slug: "kina-gecesi-davetiye-sozleri",
  cat: "davetiye",
  keyword: "kına gecesi davetiye sözleri",
  secondary: ["kına davetiyesi yazısı", "kına gecesi mesajları", "kına gecesi davet mesajı", "kına davetiyesi sözleri kısa"],
  title: "Kına Gecesi Davetiye Sözleri: 32 Özgün Metin",
  desc: "Geleneksel, eğlenceli, anne ağzından duygusal ve kısa WhatsApp mesajı olarak 32 kına gecesi davetiye sözü. Tek dokunuşla kopyala, kendine uyarla.",
  h1: "Kına gecesi davetiye sözleri: 32 metin, kopyala ve kullan",
  crumb: "Kına gecesi davetiye sözleri",
  cardText: "Geleneksel, eğlenceli, anne ağzından ve WhatsApp için 32 kına davet metni.",
  lead: "Kına gecesi düğünden daha samimi, daha \"bizden\" bir gece. Davetiyesi de öyle olmalı. Aşağıdaki 32 metni bu gecenin havasına göre yazdım: biraz hüzün, bol türkü, sonunda dans.",
  short: `<p>Kına gecesi davetiyesi 1-3 cümlelik sıcak bir davet, gelinin adı, gün ve saat, mekân ve gerekiyorsa kıyafet notundan oluşur. Örnek:</p>
<blockquote>"Kızımız Ayşe'nin ellerine kına yakacağımız bu gecede sizleri de aramızda görmek isteriz. 11 Haziran 2027 Cuma, 20.00"</blockquote>
<p>Aşağıda geleneksel, eğlenceli, duygusal ve WhatsApp için 32 örnek var.</p>`,
  body: `
<h2 id="ton">Kına davetiyesinin tonu düğünden farklı</h2>
<p>Düğün davetiyesi geniş bir kitleye gider: iş arkadaşları, uzak akrabalar, komşular. Kına gecesi ise çoğu ailede daha dar bir çevreye, ağırlıklı olarak kadınlara ve yakın akrabalara hitap eder. Bu yüzden kına davetiyesinde daha içten, hatta biraz duygusal bir dil rahatça kullanılabilir. "Teşrifinizi rica ederiz" gibi resmi kalıplara burada pek gerek yok.</p>
<p>Bir de şu var: kına gecesi artık her bölgede aynı şekilde yapılmıyor. Kimi ailede sadece hanımlar toplanıyor, kimi yerde iki tarafın tamamı gelip DJ'li bir eğlenceye dönüyor. Davetiyede bunu ima etmek misafirin ne beklemesi gerektiğini bilmesini sağlar. "Kendi aramızda" diyorsan küçük bir gece, "pist bizim" diyorsan kalabalık bir eğlence anlaşılır.</p>

<h2 id="geleneksel">Geleneksel kına gecesi davetiye sözleri</h2>
<p>Büyüklerin de içine sinecek, kına tepsisi, türkü ve dua etrafında kurulmuş metinler.</p>
${sozler(geleneksel, "kg")}

<h2 id="eglenceli">Eğlenceli kına davetiyesi sözleri</h2>
<p>Arkadaş grubuna, kuzenlere ya da kına gecesini bir bekârlığa veda partisi gibi kutlayacaksan bunlar daha uygun.</p>
${sozler(eglenceli, "kg")}
${ad({ id: "davetiye" })}

<h2 id="duygusal">Duygusal ve anne ağzından metinler</h2>
<p>Kına gecesinin asıl duygusu genelde annenin tarafında. Davetiye anne adına gönderilecekse metnin altına annenin adını yazmak yeterli. Gelinin kendi ağzından yazılmış birkaç metin de ekledim.</p>
${sozler(duygusal, "kg")}
${cta({
  eyebrow: "Dijital davetiye",
  href: "/davetiye/ornekler/kina-gecesi/",
  title: "Kına gecesi davetiyesi nasıl görünür, telefonunda aç",
  text: "Kırmızı-altın tema, türkü eşliğinde zarf açılışı, geri sayım, konum ve WhatsApp'tan katılım formu. Seçtiğin sözü koyup 48 saatte taslağını hazırlıyorum; önce taslak, beğenmezsen ödeme yok.",
  btn: "Kına davetiyesi örneğini aç",
  ghost: { href: "/davetiye/", label: "Paketler ve fiyatlar" },
  wa: "Merhaba Ömer, kına gecesi davetiyesi için bilgi almak istiyorum.",
})}

<h2 id="kisa-whatsapp">Kısa kına davet mesajları (WhatsApp için)</h2>
<p>Kına davetini çoğu aile artık WhatsApp'tan yapıyor. Linki tek başına göndermek yerine üstüne bir iki cümle yaz; [davetiye linki] yazan yere kendi linkini koy.</p>
${sozler(kisa, "kg")}

<h2 id="olmasi-gerekenler">Kına davetiyesinde olması gerekenler</h2>
${table(["Bilgi", "Örnek", "Neden önemli"], [
  ["Gelinin adı", "Ayşe'nin kına gecesi", "Kına gelin adına yapılır; damadın adı istenirse altta yer alır"],
  ["Gün ve saat", "11 Haziran 2027 Cuma, 20.00", "Kına genelde düğünden bir gün önce akşam olur, gün adını yaz"],
  ["Mekân ve harita", "Ev / salon adresi + harita linki", "Ev kınalarında apartman ve daire numarası unutulmasın"],
  ["Kıyafet notu", "Kırmızı tercihimizdir", "Zorunlu değil; varsa nazikçe belirt"],
  ["Kimler davetli", "Hanımlar arasında / iki aile birlikte", "Misafirin kimi getireceğini bilmesini sağlar"],
  ["Katılım bildirimi", "Lütfen 5 Haziran'a kadar haber verin", "Salon kınası ve yemek varsa kişi sayısı gerekir"],
])}

<h2 id="tek-davetiye">Kına ve düğün tek davetiyede olur mu?</h2>
<p>Olur, ve bence çoğu durumda daha pratik. İki ayrı kart bastırmak ya da iki ayrı link göndermek yerine tek bir dijital davetiyede iki etkinliği alt alta gösterebilirsin. Misafir katılım formunda hangisine geleceğini işaretler: sadece kına, sadece düğün ya da ikisi birden. Böylece kına için kaç kişi, düğün için kaç kişi geleceğini ayrı ayrı görürsün.</p>
${steps([
  { t: "Davetiyenin üst kısmına ortak bir söz yaz.", d: "Örneğin: \"Cuma akşamı kına, cumartesi akşamı düğün. İkisinde de sizi bekliyoruz.\"" },
  { t: "Her etkinliğe ayrı kart aç.", d: "Kına: tarih, saat, adres. Düğün: tarih, saat, salon. Her birinin altında ayrı harita bağlantısı olsun." },
  { t: "LCV formuna seçenek ekle.", d: "\"Kına gecesine geleceğim / Düğüne geleceğim\" diye iki onay kutusu yeterli." },
  { t: "Kına sadece hanımlara açıksa bunu kına kartına yaz.", d: "Tek davetiye herkese gideceği için bu not karışıklığı önler." },
])}
<p>Bu yapı <a href="/davetiye/">dijital davetiye</a> paketlerinden Standart ve Premium'da hazır geliyor: iki etkinlik tek sayfada.</p>

<h2 id="ipuclari">Kına davetiyesi yazarken küçük ipuçları</h2>
<ul>
<li><strong>Türkü adı vermek davetiyeye yerel bir renk katar.</strong> "Yüksek yüksek tepelere" ya da yöreniz hangi kına türküsünü söylüyorsa.</li>
<li><strong>Kıyafet notunu zorunluluk gibi yazma.</strong> "Kırmızı giymek zorunludur" yerine "Kırmızı tercihimizdir" daha nazik.</li>
<li><strong>Ev kınasında kat ve daire numarasını yaz.</strong> Misafir apartman önünde telefonla seni aramasın.</li>
<li><strong>Düğün davetiyesiyle aynı yazı tipini ve rengi kullan.</strong> İki davetiye bir set gibi görünür.</li>
</ul>
<p>Düğün için metin arıyorsan <a href="/rehber/dugun-davetiyesi-sozleri/">düğün davetiyesi sözleri</a> rehberinde 49 örnek var.</p>
`,
  faq: [
    { q: "Kına gecesi davetiyesine ne yazılır?", a: "Kısa ve sıcak bir davet sözü, gelinin adı, gün ve saat, mekânın adresi ve harita bilgisi, varsa kıyafet notu ve katılım bildirimi için bir tarih yazılır." },
    { q: "Kına davetiyesi kimin adına gönderilir?", a: "Genelde gelinin ailesi, çoğunlukla annesi adına gönderilir. Gelin kendi ağzından da yazabilir; önemli olan tek bir ağız seçip metni ona göre kurmaktır." },
    { q: "Kına gecesi davetiyesi ne zaman gönderilmeli?", a: "Düğün davetiyesiyle birlikte, düğünden 3-4 hafta önce göndermek iyi bir zamanlamadır. Kınadan bir gün önce kısa bir hatırlatma mesajı da işe yarar." },
    { q: "Kına ve düğün için ayrı davetiye mi yapılmalı?", a: "Şart değil. Tek bir dijital davetiyede iki etkinliği ayrı kartlar halinde gösterip katılım formunda hangisine gelineceğini sorabilirsin. Kına yalnız hanımlara açıksa bunu kına kartına yazmak yeterli." },
    { q: "Kına davetiyesinde kıyafet notu yazmak doğru mu?", a: "Yazılabilir, ama zorunluluk gibi değil, tercih olarak: \"Kırmızı tercihimizdir\" gibi. Misafirin rahat etmesini sağlar." },
  ],
  related: ["dugun-davetiyesi-sozleri", "nisan-davetiyesi-sozleri", "dijital-davetiye-nasil-hazirlanir"],
  sideTool: { href: "/davetiye/ornekler/", name: "Davetiye örnekleri", desc: "Canlı dijital davetiyeleri telefonunda aç", icon: "✉" },
  adCtx: "genel",
  endCta: cta({
    eyebrow: "Dijital davetiye",
    href: "/davetiye/",
    title: "Kına ve düğün, tek linkte, 48 saatte taslak",
    text: "Müzik, geri sayım, iki etkinlik için ayrı konum ve WhatsApp LCV. Temel 990 ₺, Standart 1.790 ₺, Premium 2.990 ₺ (ilk dönem, tek sefer). Beğenmezsen ödeme yok.",
    btn: "Davetiye paketlerini gör",
    ghost: { href: "/davetiye/ornekler/kina-gecesi/", label: "Kına örneğini aç" },
    wa: "Merhaba Ömer, kına gecesi ve düğün davetiyesi için bilgi almak istiyorum.",
  }),
};
