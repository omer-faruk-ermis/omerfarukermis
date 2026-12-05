import { cta, ad, note, steps, table } from "../lib.mjs";

const n = (s) => `<span class="num">${s}</span>`;

export default {
  order: 7,
  featured: 5,
  slug: "kidem-tazminati-nasil-hesaplanir",
  cat: "maas",
  keyword: "kıdem tazminatı nasıl hesaplanır 2026",
  secondary: ["kıdem tazminatı şartları", "giydirilmiş brüt ücret", "istifa edince kıdem tazminatı", "kıdem tazminatı tavanı 2026"],
  title: "Kıdem Tazminatı Nasıl Hesaplanır? 2026 Tavan ve Örnekler",
  desc: "Kıdem tazminatı hesabı: her yıl için 30 günlük giydirilmiş brüt ücret, 2026 tavanı 73.729,87 TL, sadece damga vergisi. Şartlar ve 3 gerçek örnek.",
  h1: "Kıdem tazminatı nasıl hesaplanır? (2026)",
  crumb: "Kıdem tazminatı hesabı",
  cardText: "Hak kazanma şartları, giydirilmiş brüt, 73.729,87 TL tavan ve üç örnekle net tutar.",
  lead: "İşten ayrılırken en çok konuşulan rakam bu, ama çoğu kişi kendi hesabını yapamıyor. Şartları, formülü ve 2026 tavanını üç gerçek örnekle anlatıyorum.",
  short: `<p>Her tam çalışma yılı için <strong>30 günlük giydirilmiş brüt ücret</strong> ödenir; artan aylar ve günler orantılı eklenir. Ücretin tavanı aşarsa tavan esas alınır: 1 Temmuz – 31 Aralık 2026 için <strong>73.729,87 TL</strong>. Gelir vergisi kesilmez, yalnız binde 7,59 damga vergisi kesilir. Örnek: 5 yıl, 50.000 TL brüt → 248.102,50 TL net.</p>`,
  body: `
<h2 id="sartlar">Önce şart: kıdem tazminatına hak kazanıyor musun?</h2>
<p>Hesaba geçmeden önce bu soruyu cevaplamak lazım, çünkü en çok yanlış bilinen kısım burası. Kıdem tazminatı hâlâ 1475 sayılı eski İş Kanunu'nun 14. maddesine göre ödeniyor. İki temel şart var: <strong>aynı işverene bağlı en az 1 yıl çalışmış olmak</strong> ve iş sözleşmesinin aşağıdaki yollardan biriyle sona ermesi.</p>
${table(["Ayrılma şekli", "Kıdem hakkı"], [
  ["İşveren çıkardı (ahlak ve iyi niyete aykırı davranış dışında)", "Var"],
  ["Haklı nedenle istifa (maaşın ödenmemesi, mobbing, sağlık, ücretin eksik ödenmesi gibi)", "Var"],
  ["Emeklilik (yaşlılık, malullük aylığı ya da toptan ödeme için)", "Var"],
  ["Askerlik nedeniyle ayrılma", "Var"],
  ["Kadın çalışanın evlendikten sonra 1 yıl içinde kendi isteğiyle ayrılması", "Var"],
  ["15 yıl sigortalılık + 3.600 prim günü (08.09.1999 öncesi sigortalılar) ile yaş dışındaki şartları doldurma", "Var (SGK'dan yazı alınır)"],
  ["Çalışanın ölümü", "Var (mirasçılara)"],
  ["Haklı neden olmadan kendi isteğiyle istifa", "Yok"],
  ["İşverenin ahlak ve iyi niyet kurallarına aykırı davranış nedeniyle derhal feshi", "Yok"],
])}
${note("<strong>Kendi isteğinle istifa edeceksen önce bekle.</strong> Haklı nedenin varsa (ör. fazla mesailerin ödenmiyor), istifa dilekçesine bunu yazmak ve noter ya da yazılı bildirimle göndermek önemli. \"Kendi isteğimle ayrılıyorum\" yazan bir dilekçe sonradan hakkını savunmayı zorlaştırır.", "warn")}

<h2 id="giydirilmis">Giydirilmiş brüt ücret nedir?</h2>
<p>Hesabın temeli çıplak brüt maaş değil, <strong>giydirilmiş brüt ücret</strong>. Yani son brüt maaşına, düzenli ve sürekli aldığın para ve para ile ölçülebilen yan haklar eklenir:</p>
<ul>
<li>Yemek parası ya da yemek kartı (aylık tutarı)</li>
<li>Yol parası, servis yerine ödenen ulaşım yardımı</li>
<li>Düzenli ödenen primler</li>
<li>Yıllık ikramiyenin 1/12'si (yılda 2 maaş ikramiye alıyorsan aylık brütün 2/12'si eklenir)</li>
<li>Düzenli yakacak, giyim yardımı gibi ayni ödemelerin aylık karşılığı</li>
</ul>
<p>Fazla mesai, arada bir verilen hediye ya da tek seferlik prim eklenmez. Bordronda görünmeyen ama düzenli verilen bir yan hak varsa, onu da hesaba katmayı unutma; tazminatı düşüren en yaygın hata bu.</p>

<h2 id="formul">Formül ve 2026 tavanı</h2>
<p>Formül şu:</p>
<p><strong>Kıdem tazminatı = Giydirilmiş brüt ücret (en fazla tavan) × Toplam çalışma süresi (yıl)</strong></p>
<p>Artan aylar ve günler orantılı eklenir; 3 yıl 7 ay çalıştıysan 3 + 7/12 yıl sayılır. Ücretin ne kadar yüksek olursa olsun, bir yıl için ödenecek tutar tavanı geçemez. Tavan, işten <strong>çıkış tarihine</strong> göre belirlenir:</p>
${table(["Çıkış tarihi", "Kıdem tazminatı tavanı"], [
  ["01.01.2026 – 30.06.2026", n("64.948,77 TL")],
  ["01.07.2026 – 31.12.2026", n("73.729,87 TL")],
], "1 Ocak 2027 tavanı Aralık 2026 sonunda memur maaş katsayısıyla açıklanacak")}

<h2 id="ornekler">Üç örnekle hesap</h2>
<h3>Örnek 1: 5 yıl, 50.000 TL giydirilmiş brüt</h3>
<p>Ücret tavanın altında. 50.000 × 5 = <strong>250.000 TL brüt</strong>. Damga vergisi 250.000 × 0,00759 = 1.897,50 TL. Eline geçen: <strong>248.102,50 TL</strong>.</p>
<h3>Örnek 2: 3 yıl 7 ay, 80.000 TL giydirilmiş brüt (Kasım 2026'da çıkış)</h3>
<p>Ücret tavanı aşıyor, bu yüzden 73.729,87 TL esas alınır. 73.729,87 × 3 = 221.189,61 TL; artan 7 ay için 73.729,87 × 7/12 = 43.009,09 TL. Toplam <strong>264.198,70 TL brüt</strong>. Damga 2.005,27 TL, net <strong>262.193,43 TL</strong>.</p>
<h3>Örnek 3: 2 yıl 4 ay, 45.000 TL giydirilmiş brüt</h3>
<p>45.000 × 2 = 90.000 TL; 4 ay için 45.000 × 4/12 = 15.000 TL. Toplam <strong>105.000 TL brüt</strong>, damga 796,95 TL, net <strong>104.203,05 TL</strong>.</p>
${table(["Örnek", "Esas ücret", "Süre", "Brüt kıdem", "Damga", "Net"], [
  ["1", n("50.000,00"), "5 yıl", n("250.000,00"), n("1.897,50"), n("248.102,50")],
  ["2", n("73.729,87 (tavan)"), "3 yıl 7 ay", n("264.198,70"), n("2.005,27"), n("262.193,43")],
  ["3", n("45.000,00"), "2 yıl 4 ay", n("105.000,00"), n("796,95"), n("104.203,05")],
], "Tutarlar TL")}
<p>Hesap makinesi gün bazında da hesaplayabilir: toplam çalışılan gün / 365 × ücret. Ay bazlı hesapla arasında birkaç yüz liralık fark çıkabilir; bu normal.</p>
${cta({ href: "/kidem-tazminati-hesaplama/", title: "Kendi kıdem tazminatını hesapla", text: "Giriş ve çıkış tarihini, brüt ücretini ve yan ödemelerini yaz. Çalışma süren, uygulanan tavan, damga vergisi ve net tutar anında çıkar.", btn: "Kıdem tazminatı hesaplama" })}

<h2 id="adimlar">Adım adım kendin hesapla</h2>
${steps([
  { t: "Çalışma süreni bul.", d: `İşe giriş ve çıkış tarihi arasındaki süreyi yıl, ay, gün olarak çıkar. <a href="/gun-hesaplama/">Gün hesaplama</a> aracı bunu saniyede yapar. Deneme süresi ve yıllık izinler süreye dahildir.` },
  { t: "Giydirilmiş brütü hesapla.", d: "Son aylık brüt + yemek + yol + düzenli primler + yıllık ikramiyenin 1/12'si." },
  { t: "Tavanla karşılaştır.", d: "Çıkış tarihindeki tavandan büyükse tavanı kullan." },
  { t: "Süreyle çarp.", d: "Ücret × tam yıl + ücret × ay/12 + ücret × gün/365." },
  { t: "Damga vergisini düş.", d: "Brüt kıdemi 0,00759 ile çarp ve çıkar. Gelir vergisi yok." },
])}
${ad({ id: "yazilim" })}

<h2 id="ihbar">Kıdem ile ihbar tazminatı aynı şey değil</h2>
<p>İkisi sık karıştırılıyor. Kıdem tazminatı çalıştığın süre için ödenir. İhbar tazminatı ise işverenin seni önceden haber vermeden çıkarması (ya da senin bildirim süresine uymadan ayrılman) karşılığıdır. İhbar süresi kıdeme göre 2 ile 8 hafta arasında değişir, tavan uygulanmaz, ama gelir vergisi de kesilir. Detaylı hesap için <a href="/ihbar-tazminati-hesaplama/">ihbar tazminatı hesaplama</a> aracına bakabilirsin.</p>
${table(["Çalışma süresi", "İhbar süresi"], [
  ["6 aydan az", "2 hafta"],
  ["6 ay – 1,5 yıl", "4 hafta"],
  ["1,5 – 3 yıl", "6 hafta"],
  ["3 yıldan fazla", "8 hafta"],
], "4857 sayılı İş Kanunu md. 17")}
<p>İşten çıkarıldıysan kıdem ve ihbarın yanında iki hakkı daha kontrol et: kullanılmamış yıllık izin ücreti (<a href="/yillik-izin-hesaplama/">yıllık izin hesaplama</a>) ve şartları tutuyorsa işsizlik maaşı (<a href="/issizlik-maasi-hesaplama/">işsizlik maaşı hesaplama</a>).</p>

<h2 id="odenmezse">Tazminat ödenmezse ne yapmalısın?</h2>
<p>Kıdem tazminatı iş sözleşmesi bittiği anda muaccel olur, yani hemen ödenmesi gerekir. Geç ödenirse bankaların mevduata uyguladığı en yüksek faiz işler. Ödenmiyorsa doğrudan dava açamazsın: önce <strong>arabulucuya başvurmak zorunlu</strong>. Adliyedeki arabuluculuk bürosuna başvuru ücretsizdir. Anlaşma çıkmazsa iş mahkemesinde dava açılır. Kıdem tazminatında zamanaşımı 5 yıldır.</p>
`,
  faq: [
    { q: "Kıdem tazminatı nasıl hesaplanır?", a: "Her tam çalışma yılı için 30 günlük giydirilmiş brüt ücret ödenir; artan ay ve günler orantılı eklenir. Ücret çıkış tarihindeki tavanı aşarsa tavan esas alınır. Sonuçtan yalnız binde 7,59 damga vergisi kesilir." },
    { q: "2026 kıdem tazminatı tavanı ne kadar?", a: "1 Ocak - 30 Haziran 2026 arası çıkışlarda 64.948,77 TL, 1 Temmuz - 31 Aralık 2026 arası çıkışlarda 73.729,87 TL'dir. Tavan çıkış tarihine göre uygulanır." },
    { q: "İstifa eden kıdem tazminatı alabilir mi?", a: "Haklı bir neden olmadan kendi isteğiyle istifa eden kıdem tazminatı alamaz. Maaşın ödenmemesi gibi haklı nedenle istifa, emeklilik, askerlik ve kadın çalışanın evlendikten sonra 1 yıl içinde ayrılması durumunda hak doğar." },
    { q: "Kıdem tazminatından vergi kesilir mi?", a: "Gelir vergisi kesilmez; yalnızca binde 7,59 damga vergisi kesilir. Örneğin 250.000 TL brüt kıdem tazminatından 1.897,50 TL damga vergisi düşülür." },
    { q: "1 yıldan az çalışan kıdem tazminatı alır mı?", a: "Hayır. Aynı işverene bağlı en az 1 yıl çalışma şartı vardır. 1 yıldan kısa çalışmada ihbar tazminatı ve kullanılmamış izin ücreti gibi diğer haklar yine doğabilir." },
    { q: "Kıdem tazminatı ödenmezse ne yapılır?", a: "Dava açmadan önce arabulucuya başvurmak zorunludur ve başvuru ücretsizdir. Anlaşma olmazsa iş mahkemesinde dava açılır. Zamanaşımı süresi 5 yıldır." },
  ],
  howto: {
    name: "Kıdem tazminatı nasıl hesaplanır?",
    time: "PT5M",
    tools: ["Kıdem tazminatı hesaplama aracı", "Bordro"],
    steps: [
      { n: "Çalışma süresini bul", t: "Giriş ve çıkış tarihleri arasındaki süreyi yıl, ay ve gün olarak hesapla.", anchor: "adimlar" },
      { n: "Giydirilmiş brüt ücreti hesapla", t: "Son brüt maaşa yemek, yol, düzenli prim ve yıllık ikramiyenin 1/12'sini ekle.", anchor: "giydirilmis" },
      { n: "Tavanla karşılaştır", t: "Ücret çıkış tarihindeki tavanı aşıyorsa tavanı kullan.", anchor: "formul" },
      { n: "Süreyle çarp", t: "Ücreti tam yıl sayısıyla çarp, artan ay ve günleri orantılı ekle.", anchor: "ornekler" },
      { n: "Damga vergisini düş", t: "Brüt tutarı 0,00759 ile çarp ve çıkar; kalan net kıdem tazminatıdır.", anchor: "adimlar" },
    ],
  },
  related: ["brutten-nete-maas-hesaplama", "asgari-ucret-2026-net-ne-kadar", "e-devlet-pdf-boyutu-kucultme"],
  sideTool: { href: "/kidem-tazminati-hesaplama/", name: "Kıdem tazminatı", desc: "2026 tavanıyla brüt ve net kıdem", icon: "KT" },
  adSide: "yazilim",
  adCtx: "hesap",
  disclaimer: "Bu rehber bilgi amaçlıdır; 2026 parametreleri 6 Kasım 2026 itibarıyla kontrol edildi. Kesin tutar için bordronu ve resmî kaynakları kontrol et. Uyuşmazlıkta dava öncesi arabulucuya başvurmak zorunludur; somut durumun için bir avukata ya da arabulucuya danış.",
};
