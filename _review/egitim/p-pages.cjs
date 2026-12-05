/* müşteri geri bildirimi (FEEDBACK-egitim.md) — sayfa üreteçlerine uygulanan değişiklikler */
const fs = require("fs");
const dir = process.argv[2];
function ed(file, pairs) {
  let s = fs.readFileSync(dir + "/" + file, "utf8");
  for (const [a, b] of pairs) {
    if (typeof a === "string") { if (!s.includes(a)) throw new Error(file + " YOK: " + a.slice(0, 100)); s = s.split(a).join(b); }
    else { if (!a.test(s)) throw new Error(file + " YOK RE: " + a); s = s.replace(a, b); }
  }
  fs.writeFileSync(dir + "/" + file, s);
  console.log(file, "ok");
}
const FATURA = "Kişisel ya da şirket adına fatura kesilir. Ödeme havale/EFT ya da kredi kartıyla yapılır; kartta taksit seçeneği ön kayıt görüşmesinde netleşir.";
const BASLANGIC = ["İlk dönem ne zaman başlıyor?", "İlk dönemin hedefi Ocak 2027. Kesin tarih ön kayıt yapanlarla birlikte belirlenir ve en az 2 hafta önce duyurulur."];
const faqAdd = (q, a) => `  ${JSON.stringify([q, a])},\n`;
const NOTE_OLD = "“İlk dönem” fiyatı programın ilk kez açılmasından kaynaklanıyor; ikinci dönemde normal fiyata geçilecek.";
const NOTE_NEW = "İlk dönem fiyatı programın ilk kez açılmasından kaynaklanıyor; ikinci dönemden itibaren kartlarda yazan fiyat uygulanır.";

/* ---------- lib: varsayılan fiyat notu ---------- */
ed("lib.mjs", [
  ["Fiyatlar Türk lirasıdır. Ödeme yöntemi ve taksit seçeneği ön kayıt görüşmesinde netleşir. “İlk dönem” fiyatı programın ilk kez açılmasından kaynaklanıyor; ikinci dönemde normal fiyata geçilecek. Kayıt paketinden canlı döneme geçersen ödediğin tutar düşülür.",
   "Fiyatlar Türk lirasıdır; kişisel ya da şirket adına fatura kesilir. Ödeme havale/EFT ya da kredi kartıyla, taksit seçeneği ön kayıt görüşmesinde netleşir. " + NOTE_NEW + " Kayıt paketinden canlı döneme geçersen ödediğin tutar düşülür."],
]);

/* ---------- YouTube ---------- */
ed("yt.mjs", [
  [/\["Ödemeyi nasıl yapıyorum, taksit var mı\?", "Ön kayıttan sonra seninle iletişime geçip ödeme yöntemini ve taksit seçeneğini birlikte netleştiriyoruz\. /,
   `["Ödemeyi nasıl yapıyorum, fatura kesiliyor mu?", "${FATURA} `],
  ["const faq = [\n", "const faq = [\n" + faqAdd(...BASLANGIC)],
  ['live: "6 canlı ders" });', 'live: "6 canlı ders (canlı dönemde)" });'],
  ["facts: [[\"Süre\", \"6 hafta\"], [\"İçerik\", `${cur.lessons} ders + 6 canlı`], [\"Çıktı\", \"3 video, 12 shorts\"], [\"İlk dönem\", \"3.900 TL'den\"]],",
   "facts: [[\"Süre\", \"6 hafta\"], [\"Kayıt paketi\", `${cur.lessons} ders · 3.900 TL`], [\"Canlı dönem\", \"+6 canlı ders · 7.400 TL\"], [\"Çıktı\", \"3 video, 12 shorts\"]],"],
  ['eyebrow: "Program · 6 hafta · canlı + kayıt", h1:', 'eyebrow: "Program · 6 hafta · kayıt ya da canlı", kicker: "YouTube kanal büyütme eğitimi", h1:'],
  ["15 yılda bir videom 1 milyon izlendi, bir başkası 50.", "15 yılda bir videom milyonu geçti, bir başkası 50'de kaldı."],
  ['from: 3900, course: COURSE })', 'from: 3900, live: 7400, course: COURSE })'],
]);

/* ---------- Yapay zekâ ---------- */
ed("ai.mjs", [
  [/\["Ödemeyi nasıl yapıyorum, taksit var mı\?", "Ön kayıttan sonra seninle iletişime geçip ödeme yöntemini ve taksit seçeneğini birlikte netleştiriyoruz\. /,
   `["Ödemeyi nasıl yapıyorum, fatura kesiliyor mu?", "${FATURA} Ekip paketinde fatura şirket adına kesilir. `],
  ["const faq = [\n", "const faq = [\n" + faqAdd(...BASLANGIC)],
  ['live: "4 canlı ders" });', 'live: "4 canlı ders (canlı dönemde)" });'],
  ["facts: [[\"Süre\", \"4 hafta\"], [\"İçerik\", `${cur.lessons} ders + 4 canlı`], [\"Çıktı\", \"25 prompt, 3 asistan\"], [\"İlk dönem\", \"2.900 TL'den\"]],",
   "facts: [[\"Süre\", \"4 hafta\"], [\"Kayıt paketi\", `${cur.lessons} ders · 2.900 TL`], [\"Canlı dönem\", \"+4 canlı ders · 5.900 TL\"], [\"Çıktı\", \"25 prompt, 3 asistan\"]],"],
  ['eyebrow: "Eğitim · 4 hafta · canlı + kayıt", h1:', 'eyebrow: "Eğitim · 4 hafta · kayıt ya da canlı", kicker: "Yapay zekâ eğitimi", h1:'],
  ["Fiyatlar Türk lirasıdır. Ödeme yöntemi ve taksit seçeneği ön kayıt görüşmesinde netleşir. " + NOTE_OLD, "Fiyatlar Türk lirasıdır; kişisel ya da şirket adına fatura kesilir. Ödeme havale/EFT ya da kredi kartıyla, taksit seçeneği ön kayıt görüşmesinde netleşir. " + NOTE_NEW],
  ['from: 2900, course: COURSE })', 'from: 2900, live: 5900, course: COURSE })'],
]);

/* ---------- Claude Code ---------- */
ed("cc.mjs", [
  ["Yalnız sabır gerekiyor: ilk iki hafta yavaş geçer, sonra hızlanır.", "Yalnız sabır gerekiyor: ilk iki hafta yavaş geçer ve haftada 8 saati bulabilir, sonra hızlanır. Gerçekçi beklenti: 6 haftanın sonunda yayında, çalışan ama küçük bir CRM'in olur; şirketinin bütün süreçlerini yöneten bir sistem değil, üstüne inşa edeceğin sağlam bir başlangıç."],
  [/\["Claude aboneliği gerekiyor mu\?", "[^"]*"\]/, '["Claude aboneliği gerekiyor mu, ne kadar tutar?", "Evet. Claude Code için en az Claude Pro planı gerekiyor: Kasım 2026 itibarıyla aylık 20 dolar, yıllık ödemede ayda yaklaşık 17 dolar. Programdaki projeler için çoğu zaman bu yeter; çok yoğun kullanımda Max planı aylık 100 dolardan başlıyor. Bu ücret program fiyatına dahil değil. Alan adı ve sunucu gibi diğer kalemler sayfadaki ek maliyetler tablosunda."]'],
  ["const faq = [\n", "const faq = [\n" + faqAdd(...BASLANGIC) + faqAdd("Windows'ta mı, Mac'te mi çalışıyor?", "İkisinde de. Dersleri Windows üzerinde çekiyorum; macOS'ta farklı olan kurulum adımlarını ayrıca gösteriyorum.") + faqAdd("Ödemeyi nasıl yapıyorum, fatura kesiliyor mu?", FATURA + " Ödeme sayfası yerine bu yolu seçtim; programın sana uygun olup olmadığını önce konuşmak istiyorum.")],
  ['live: "6 canlı ders" });', 'live: "6 canlı ders (canlı dönemde)" });'],
  ['"Haftada 5-6 saat ayırabilirsin."', '"Haftada 6-8 saat ayırabilirsin (kod bilmiyorsan ilk iki hafta daha fazla)."'],
  ["İkinci proje giriş yapılan, veritabanlı küçük bir CRM: müşteri listesi, arama, notlar, Excel'e aktarma.", "İkinci proje giriş yapılan küçük bir CRM: müşteri listesi, teklif ekranı, arama, Excel'e aktarma. Şirketinin bütün süreçlerini yöneten bir sistem değil; üstüne inşa edebileceğin sağlam bir başlangıç."],
  ['["Küçük CRM (yayında)", "Giriş, veritabanı, arama, Excel aktarımı"]', '["Küçük CRM (yayında)", "Giriş, müşteri ve teklif ekranı, Excel aktarımı"]'],
  ['["Veri modeli: müşteri, not, görev", 18]', '["Veri modeli: müşteri, teklif, not", 18]'],
  ["6 haftada bu döngüyü iki gerçek projede kuruyoruz: kendi alan adında bir araç sitesi ve giriş yapılan, veritabanlı küçük bir CRM.", "6 haftada bu döngüyü iki projede kuruyoruz: kendi alan adında bir araç sitesi ve giriş yapılan küçük bir CRM (müşteri ve teklif ekranı). Kod bilmiyorsan zorlayıcı ama mümkün; ilk iki hafta daha çok vakit ayırman gerekir."],
  ["facts: [[\"Süre\", \"6 hafta\"], [\"İçerik\", `${cur.lessons} ders + 6 canlı`], [\"Çıktı\", \"2 yayında proje\"], [\"İlk dönem\", \"4.400 TL'den\"]],",
   "facts: [[\"Süre\", \"6 hafta\"], [\"Kayıt paketi\", `${cur.lessons} ders · 4.400 TL`], [\"Canlı dönem\", \"+6 canlı ders · 9.900 TL\"], [\"Çıktı\", \"Araç sitesi + küçük CRM\"]],"],
  ['eyebrow: "Program · 6 hafta · canlı + kayıt", h1:', 'eyebrow: "Program · 6 hafta · kayıt ya da canlı", kicker: "Claude Code eğitimi", h1:'],
  ["Claude abonelik ücreti fiyata dahil değildir.\" })}", "Claude aboneliği, alan adı ve sunucu fiyata dahil değildir; yaklaşık tutarlar hemen aşağıda.\" })}\n${L.costBox({ sub: \"Program fiyatı dersleri ve incelemeleri kapsıyor. Projeleri çalıştırmak için aşağıdaki kalemler gerekir. Rakamlar Kasım 2026 itibarıyla yaklaşık; kur ve kampanyaya göre değişir.\", rows: [[\"Claude Pro planı\", \"Aylık 20 USD (yıllıkta ~17 USD/ay)\", \"Claude Code için zorunlu. Çok yoğun kullanımda Max: aylık 100 USD'den\"], [\"Alan adı (.com)\", \"Yılda yaklaşık 400-800 TL\", \".com.tr ve kampanyalı uzantılar daha ucuz olabilir\"], [\"Araç sitesi barındırma\", \"Ücretsiz\", \"GitHub Pages\"], [\"CRM sunucusu (VPS)\", \"Aylık yaklaşık 150-400 TL\", \"Küçük bir sanal sunucu yeter\"], [\"İlk ay toplam\", \"~20 USD + 550-1.200 TL\", \"Sonraki aylar: ~20 USD + sunucu\"]], note: \"Projeleri kendi bilgisayarında geliştirmek ücretsiz. Alan adı ve sunucuyu yayına alma haftasına (5-6. hafta) kadar almana gerek yok; hangisini alacağını derste birlikte seçiyoruz.\" })}"],
  ['from: 4400, course: COURSE })', 'from: 4400, live: 9900, course: COURSE })'],
]);

/* ---------- Otomasyon ---------- */
ed("oto.mjs", [
  [/\["Araç maliyetleri ne kadar tutar\?", "[^"]*"\]/, '["Araç maliyetleri ne kadar tutar?", "Kullanım hacmine göre değişir. Kasım 2026 itibarıyla tipik bir kurulum: Claude Pro aylık 20 dolar, seslendirme için ücretsiz katman ya da aylık 5-25 dolarlık bir plan, görsel üretimi için ücretsiz araçlar ya da aylık 20 dolar civarı bir abonelik. Yani aylık yaklaşık 20-65 dolar. Render kendi bilgisayarında alındığı için sunucu şart değil. Bu ücretler program fiyatına dahil değil; ilk modülde kendi hattının maliyet tablosunu çıkarıyorsun."]'],
  ["const faq = [\n", "const faq = [\n" + faqAdd(...BASLANGIC) + faqAdd("Ödemeyi nasıl yapıyorum, fatura kesiliyor mu?", FATURA)],
  ['live: "6 canlı ders" });', 'live: "6 canlı ders (canlı dönemde)" });'],
  ["facts: [[\"Süre\", \"6 hafta\"], [\"İçerik\", `${cur.lessons} ders + 6 canlı`], [\"Çıktı\", \"Çalışan bir hat\"], [\"İlk dönem\", \"4.400 TL'den\"]],",
   "facts: [[\"Süre\", \"6 hafta\"], [\"Kayıt paketi\", `${cur.lessons} ders · 4.400 TL`], [\"Canlı dönem\", \"+6 canlı ders · 9.400 TL\"], [\"Çıktı\", \"Çalışan bir hat\"]],"],
  ['eyebrow: "Program · 6 hafta · canlı + kayıt · orta seviye", h1:', 'eyebrow: "Program · 6 hafta · kayıt ya da canlı · orta seviye", kicker: "AI içerik otomasyonu eğitimi", h1:'],
  ["Ödeme yöntemi ve taksit seçeneği ön kayıt görüşmesinde netleşir. " + NOTE_OLD, "Kişisel ya da şirket adına fatura kesilir; ödeme havale/EFT ya da kredi kartıyla, taksit seçeneği ön kayıt görüşmesinde netleşir. " + NOTE_NEW],
  [/(note: "Fiyatlar Türk lirasıdır\.[^"]*" \}\)\})/, "$1\n${L.costBox({ sub: \"Program fiyatı dersleri ve incelemeleri kapsıyor. Hattı çalıştırmak için aşağıdaki araçlar gerekir. Rakamlar Kasım 2026 itibarıyla yaklaşık; kullanım hacmine göre değişir.\", rows: [[\"Claude Pro planı\", \"Aylık 20 USD\", \"Ajanları ve hattı yönetmek için\"], [\"Seslendirme (TTS)\", \"Ücretsiz katman ya da aylık 5-25 USD\", \"Hacme ve ses kalitesine göre\"], [\"Görsel üretimi\", \"Ücretsiz ya da aylık ~20 USD\", \"Ücretsiz araçlarla başlanabilir\"], [\"Remotion\", \"Ücretsiz\", \"Bireyler ve küçük ekipler için; büyük şirketlerde lisans gerekir\"], [\"Sunucu\", \"Gerekmez\", \"Render kendi bilgisayarında alınır\"], [\"Aylık toplam\", \"Yaklaşık 20-65 USD\", \"İlk modülde kendi hattının tablosunu çıkarıyorsun\"]], note: \"Araçların çoğunun ücretsiz katmanıyla başlayıp hacim arttıkça ücretli plana geçmek mümkün. Hangi adımın ücretsiz alternatife geçebileceğini programda birlikte hesaplıyoruz.\" })}"],
  ['from: 4400, course: COURSE })', 'from: 4400, live: 9400, course: COURSE })'],
]);

/* ---------- Mentorluk ---------- */
ed("mn.mjs", [
  ['eyebrow: "Birebir · online · 60 dk\'dan", h1:', 'eyebrow: "Birebir · çevrim içi · 60 dk\'dan", kicker: "Birebir mentorluk", h1:'],
  ['["Format", "Online, Meet"]', '["Format", "Çevrim içi, Meet"]'],
  ['["Seanslar hangi saatlerde?"', '["Fatura kesiliyor mu?", "Evet, kişisel ya da şirket adına fatura kesilir. Ödeme havale/EFT ya da kredi kartıyla, seanstan önce yapılır."],\n  ["Seanslar hangi saatlerde?"'],
]);

/* ---------- Hub ---------- */
ed("hub.mjs", [
  ["Dört program ve birebir mentorluk: hepsi gerçek bir çıktıyla biter, hepsinde canlı ders ve 14 gün koşulsuz iade var.", "Dört program ve birebir mentorluk: hepsi gerçek bir çıktıyla biter, hepsinde 14 gün koşulsuz iade var. Canlı ders isteyen canlı döneme katılır; kayıt paketi kendi hızında ilerlemek isteyenler için."],
  ['<h1>Yapay zekâyla iş yapmayı <span class="hl">yaparak</span> öğren.</h1>', '<h1><span class="kicker">Yapay zekâ, Claude Code ve YouTube eğitimleri</span> Yapay zekâyla iş yapmayı <span class="hl">yaparak</span> öğren.</h1>'],
  ['<div><dt>Format</dt><dd>Canlı + kayıt</dd></div>', '<div><dt>Paketler</dt><dd>Kayıt ya da canlı</dd></div>'],
  ['[p.len, "canlı + kayıt", k === "oto" ? "orta seviye" : "başlangıç dostu"]', '[p.len, "kayıt ya da canlı", k === "oto" ? "orta seviye" : k === "cc" ? "temel bilgisayar becerisi yeter" : "başlangıç dostu"]'],
  ['<span class="pp"><small>${k === "mn" ? "seans" : "ilk dönem"}</small><b>${L.tl(p.from)} TL\'den</b>', '<span class="pp">${k === "mn" ? `<small>seans</small><b>${L.tl(p.from)} TL\'den</b>` : `<small>ilk dönem · kayıt / canlı</small><b>${L.tl(p.from)} / ${L.tl(p.live)} TL</b>`}'],
  ["Fiyatlar ilk dönem fiyatıdır.", "Fiyatlar ilk dönem fiyatıdır: önce kayıt paketi, sonra canlı dersli dönem."],
  ["<th>İlk dönem</th>", "<th>Kayıt / canlı</th>"],
  ["<td>3 video, 12 shorts, 90 günlük fikir havuzu</td><td>3.900 TL'den</td>", "<td>3 video, 12 shorts, 90 günlük fikir havuzu</td><td>3.900 / 7.400 TL</td>"],
  ["<td>25 prompt, 3 asistan, karar tablosu</td><td>2.900 TL'den</td>", "<td>25 prompt, 3 asistan, karar tablosu</td><td>2.900 / 5.900 TL</td>"],
  ["<td>Kod bilen de bilmeyen de</td><td>Yayında araç sitesi ve CRM</td><td>4.400 TL'den</td>", "<td>Temel bilgisayar becerisi yeter</td><td>Yayında bir araç sitesi ve giriş yapılan küçük bir CRM (müşteri + teklif ekranı)</td><td>4.400 / 9.900 TL</td>"],
  ["<td>Senaryodan paylaşıma çalışan bir hat</td><td>4.400 TL'den</td></tr>", "<td>Senaryodan paylaşıma çalışan bir hat</td><td>4.400 / 9.400 TL</td></tr>\n        <tr><td><a href=\"${PR.ai.url}#fiyat\">Yapay zekâ · Ekip paketi</a></td><td>4 hafta</td><td>İşletmeler, 5 kişiye kadar</td><td>Şirkete özel oturum, prompt kütüphanesi, kullanım kuralları</td><td>23.900 TL</td></tr>"],
  ["<td>Yazılı özet ve aksiyon listesi</td><td>2.500 TL'den</td>", "<td>Yazılı özet ve aksiyon listesi</td><td>60 dk 2.500 TL</td>"],
  ["Başlangıç tarihi ön kayıt yapanlarla birlikte belirlenir ve en az 2 hafta önce duyurulur.", "İlk dönemin hedefi Ocak 2027. Kesin tarih ön kayıt yapanlarla birlikte belirlenir ve en az 2 hafta önce duyurulur."],
  ['["Tarih", "Ön kayıt yapanlarla birlikte belirlenir, en az 2 hafta önce duyurulur."]', '["Tarih", "İlk dönem hedefi Ocak 2027; kesin tarih en az 2 hafta önce duyurulur."]'],
  ['["Ödeme", "Yöntem ve taksit seçeneği ön kayıt görüşmesinde netleşir."]', '["Ödeme ve fatura", "Havale/EFT ya da kredi kartı; kişisel ya da şirket adına fatura kesilir."]'],
  ['["Canlı dersler", "Google Meet, akşam 20:30 civarı. Kaçırırsan kaydını izlersin."]', '["Canlı dersler", "Yalnız canlı dönem paketlerinde. Google Meet, akşam 20:30 civarı; kaçırırsan kaydını izlersin."]'],
  ["15 yıldır bir şekilde içerik üretiyorum.", "15 yıldır içerik üretiyorum."],
  ['["İade politikası nedir?"', '["Fatura kesiliyor mu?", "Evet. Kişisel ya da şirket adına fatura kesilir; ödeme havale/EFT ya da kredi kartıyla yapılır."],\n  ["İade politikası nedir?"'],
  /* harita: yön okları + açık alt yazı */
  ['<svg class="mx-paths" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M24 70 C 26 48 32 34 40 25"/><path d="M52 76 C 64 66 72 52 76 39"/><path d="M52 76 C 46 56 42 40 40 26"/></svg>',
   '<svg class="mx-paths" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="mxa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3.2" markerHeight="3.2" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="mx-arrow"/></marker></defs><path d="M24 66 C 26 50 31 38 37.5 30" marker-end="url(#mxa)"/><path d="M55 73 C 63 66 69 55 73 43" marker-end="url(#mxa)"/><path d="M51 72 C 46 57 43 43 40.5 31" marker-end="url(#mxa)"/></svg>'],
  ['<span><b>YouTube</b>6 hafta</span>', '<span><b>YouTube</b>1 · temel</span>'],
  ['<span><b>Yapay zekâ</b>4 hafta</span>', '<span><b>Yapay zekâ</b>1 · temel</span>'],
  ['<span><b>Claude Code</b>6 hafta</span>', '<span><b>Claude Code</b>2 · sistem</span>'],
  ['<span><b>Otomasyon</b>6 hafta</span>', '<span><b>Otomasyon</b>2 · sistem</span>'],
  ["<figcaption>Kesikli çizgiler önerdiğim sırayı gösterir: önce temel, sonra sistem.</figcaption>", "<figcaption>Önce alttakiler (1 · temel), sonra üsttekiler (2 · sistem). Oklar önerdiğim geçişi gösterir.</figcaption>"],
  [".mx-paths path { fill: none;", ".mx-arrow { fill: var(--text-2); stroke: none; opacity: .8; }\n.mx-paths path:not(.mx-arrow) { fill: none;"],
]);
