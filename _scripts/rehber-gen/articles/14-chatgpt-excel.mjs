import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 14,
  slug: "chatgpt-ile-excel-formulu-yazdirma",
  cat: "ai",
  keyword: "chatgpt ile excel formülü yazdırma",
  secondary: ["yapay zeka ile excel formülü", "chatgpt düşeyara", "excel formül oluşturucu yapay zeka", "türkçe excel formülleri"],
  title: "ChatGPT ile Excel Formülü Yazdırma: Hazır Prompt + 7 Örnek",
  desc: "ChatGPT'ye doğru Excel formülünü yazdırmanın yolu: Türkçe Excel ve noktalı virgül ayarı, kopyalanabilir prompt kalıbı, DÜŞEYARA'dan ÇOKETOPLA'ya 7 örnek.",
  h1: "ChatGPT ile Excel formülü yazdırma: işe yarayan prompt kalıbı",
  crumb: "ChatGPT ile Excel formülü",
  cardText: "Formül yerine sorunu anlat: Türkçe Excel'de ilk denemede çalışan prompt kalıbı.",
  lead: "Şirket içi CRM'i yazmadan önce yıllarca Excel'le dönen işler gördüm. Bugün o formüllerin çoğunu yapay zekâya yazdırıyorum. Ama \"bana DÜŞEYARA yaz\" demek yetmiyor; doğru formülü ilk seferde almanın kalıbını paylaşıyorum.",
  short: `<p>ChatGPT'ye formülün adını değil, <strong>tablonun yapısını ve istediğin sonucu</strong> yaz: hangi sütunda ne var, veri kaçıncı satırdan başlıyor, sonuç nereye yazılacak. Mutlaka <strong>"Türkçe Excel kullanıyorum, fonksiyon adları Türkçe, ayraç noktalı virgül olsun"</strong> de. Formülü önce 3-5 satırda dene, sonra aşağı çek.</p>`,
  body: `
<h2 id="neden-hata">Yapay zekânın verdiği formül neden çalışmıyor?</h2>
<p>İnsanların \"ChatGPT yanlış formül verdi\" dediği durumların çoğunda formül aslında doğru, ama başka bir Excel için yazılmış. En sık üç sebep:</p>
${table(["Sorun", "Belirti", "Çözüm"], [
  ["İngilizce fonksiyon adı", "#AD? hatası (VLOOKUP tanınmaz)", "\"Türkçe Excel, fonksiyonlar Türkçe\" de"],
  ["Virgül ayracı", "\"Bu formülde sorun var\" uyarısı", "\"Ayraç olarak noktalı virgül kullan\" de"],
  ["Sütun/satır tahmini", "Yanlış sonuç ya da #YOK", "Tablonun yapısını sütun sütun anlat"],
])}
<p>Türkiye'de ondalık ayırıcı virgül olduğu için Türkçe Excel'de fonksiyon bağımsız değişkenleri <strong>noktalı virgülle</strong> ayrılır: <code>=EĞER(A2&gt;10;"Evet";"Hayır")</code>. İngilizce kaynaklarda gördüğün <code>=IF(A2&gt;10,"Yes","No")</code> sende çalışmaz. Yapay zekâya bunu söylemezsen büyük ihtimalle İngilizce yazacak.</p>

<h2 id="prompt-kalibi">İşe yarayan prompt kalıbı</h2>
<p>Bu kalıbı kopyalayıp köşeli parantezleri doldur. Beş parçası var ve her biri bir hata kaynağını kapatıyor:</p>
<pre><code>Türkçe Excel (Microsoft 365) kullanıyorum. Fonksiyon adlarını Türkçe yaz,
ayraç olarak noktalı virgül kullan.

Tablom: [Sayfa1], başlıklar 1. satırda, veri 2. satırdan [500]. satıra kadar.
A: [Müşteri adı]  B: [Şehir]  C: [Sipariş tarihi]  D: [Tutar (TL)]

İstediğim: [E2 hücresine], [B'de "Ankara" yazan ve tarihi Ekim 2026 olan
satırların D toplamını] yazan formül.

Formülü ver, sonra tek cümleyle nasıl çalıştığını açıkla.
Boş hücre ya da hata olursa ne döneceğini de söyle.</code></pre>
${steps([
  { t: "Excel sürümünü söyle.", d: "Microsoft 365 ve Excel 2021'de ÇAPRAZARA, FİLTRE, BENZERSİZ gibi yeni fonksiyonlar var. Excel 2016 kullanıyorsan söyle, yoksa sende olmayan fonksiyonu kullanabilir." },
  { t: "Tabloyu sütun sütun anlat.", d: "Hangi harfte ne var, başlık kaçıncı satırda, veri nereye kadar. Bu bilgiyi vermezsen yapay zekâ tahmin eder." },
  { t: "Sonucun nereye yazılacağını söyle.", d: "\"E2'ye yazıp aşağı çekeceğim\" demek, formülün $ işaretlerini (sabitleme) doğru koymasını sağlar." },
  { t: "Açıklama iste.", d: "Formülün mantığını bir cümleyle anlatmasını iste. Yanlış anladıysa açıklamada hemen görürsün." },
  { t: "Kenar durumları sor.", d: "\"Bulamazsa ne olacak, boş hücrede ne olacak?\" sorusu sonradan çıkacak #YOK hatalarını baştan çözer." },
])}
${note("<strong>Gerçek veriyi yapıştırma.</strong> Müşteri adı, TC kimlik no, telefon, maaş gibi bilgileri yapay zekâya göndermek KVKK açısından risklidir. Formül için gerçek veriye ihtiyaç yok: başlıkları ve uydurma 3 satırı vermen yeterli.", "warn")}

<h2 id="ornekler">7 örnek: prompt ve çıkan formül</h2>
<p>Aşağıdaki formülleri Türkçe Excel'de denedim. Kendi tablonda sütun harflerini değiştirmen yeterli.</p>

<h3>1. Başka sayfadan fiyat getirmek (DÜŞEYARA)</h3>
<p><em>Prompt:</em> \"A2'de ürün kodu var. Fiyatlar sayfasında A sütunu ürün kodu, C sütunu fiyat. B2'ye fiyatı getiren formül.\"</p>
<pre><code>=DÜŞEYARA(A2;Fiyatlar!$A:$C;3;YANLIŞ)</code></pre>
<p>Son bağımsız değişken <code>YANLIŞ</code> tam eşleşme demek. Unutulursa en sık görülen sessiz hata çıkar: yanlış fiyat gelir ama hata vermez.</p>

<h3>2. Aynı iş, daha sağlam (ÇAPRAZARA)</h3>
<pre><code>=ÇAPRAZARA(A2;Fiyatlar!$A:$A;Fiyatlar!$C:$C;"Bulunamadı")</code></pre>
<p>Microsoft 365 kullanıyorsan bunu iste. Araya sütun eklenince bozulmaz, bulamazsa yazdığın metni döndürür.</p>

<h3>3. Şartlı toplam (ÇOKETOPLA)</h3>
<p><em>Prompt:</em> \"B şehir, C tarih, D tutar. Ankara'nın Ekim 2026 toplamı.\"</p>
<pre><code>=ÇOKETOPLA(D:D;B:B;"Ankara";C:C;"&gt;="&amp;TARİH(2026;10;1);C:C;"&lt;"&amp;TARİH(2026;11;1))</code></pre>

<h3>4. Kademeli prim (iç içe EĞER)</h3>
<p><em>Prompt:</em> \"D2 satış tutarı. 100.000 ve üstüne %5, 50.000 ve üstüne %3, altına prim yok.\"</p>
<pre><code>=EĞER(D2&gt;=100000;D2*0,05;EĞER(D2&gt;=50000;D2*0,03;0))</code></pre>
<p>Dikkat: formülün içindeki ondalık da virgülle yazılır (<code>0,05</code>).</p>

<h3>5. Kaç yıl çalıştı (ETARİHLİ)</h3>
<pre><code>=ETARİHLİ(B2;C2;"y")&amp;" yıl "&amp;ETARİHLİ(B2;C2;"ym")&amp;" ay"</code></pre>
<p>B giriş, C çıkış tarihi. Sonuç \"3 yıl 7 ay\" gibi yazar. Kıdem tazminatı hesabında kullanıyorsan tutarı ayrıca <a href="/kidem-tazminati-hesaplama/">kıdem tazminatı hesaplama</a> aracında kontrol et.</p>

<h3>6. Tekrarsız liste (BENZERSİZ + SIRALA)</h3>
<pre><code>=SIRALA(BENZERSİZ(B2:B500))</code></pre>
<p>Hangi şehirlerden sipariş geldiğini tek formülle, alfabetik listeler. Excel 2019 ve öncesinde çalışmaz.</p>

<h3>7. Dağınık metni temizlemek</h3>
<pre><code>=YAZIM.DÜZENİ(KIRP(A2))</code></pre>
<p>Baştaki ve sondaki boşlukları siler, kelimelerin baş harfini büyütür. Türkçe İ/ı harflerinde Excel bazen hata yapar; büyük bir listeyi elle düzeltmek yerine <a href="/buyuk-kucuk-harf-cevirme/">büyük küçük harf çevirme</a> aracıyla Türkçe kurallara göre çevirip geri yapıştırabilirsin.</p>
${ad({ id: "egitim-ai" })}

<h2 id="dogrula">Formülü körü körüne yapıştırma: 3 kontrol</h2>
<ol>
<li><strong>Elle hesaplanabilecek 3 satırda dene.</strong> Sonucu kafadan ya da <a href="/hesap-makinesi/">hesap makinesi</a>yle doğrula, sonra aşağı çek.</li>
<li><strong>Uç durum ekle.</strong> Boş bir hücre, olmayan bir ürün kodu, sıfır tutar. Formül ne yapıyor?</li>
<li><strong>Sabitleme işaretlerine bak.</strong> Aşağı çekince kayan aralık, en sık görülen hatadır. Aralık sabit kalmalıysa <code>$A$2:$A$500</code> gibi yazılmalı.</li>
</ol>
<p>Hata alırsan formülü ve hata mesajını aynı sohbete yapıştır: \"Bu formül #YOK veriyor, A2'de 'K-104' yazıyor ve Fiyatlar sayfasında var.\" Çoğu zaman ikinci denemede düzelir.</p>

<h2 id="tersine">Tersine kullan: elindeki formülü açıklat</h2>
<p>Yapay zekânın en az konuşulan faydası, başkasının yazdığı formülü çözmesi. Devraldığın bir tabloda <code>=EĞERHATA(İNDİS(C:C;KAÇINCI(1;(A:A=F2)*(B:B=G2);0));"")</code> gibi bir satır görürsen formülü yapıştırıp şunu sor: "Bu formül ne yapıyor? Parça parça Türkçe açıkla, hangi durumda hata verir?" Böylece hem tabloyu bozmadan değiştirebilirsin hem de bir sonraki formülü kendin yazacak kadar mantığı öğrenirsin. Aynı yöntemle eski bir formülü daha kısa ve okunur hale getirmesini de isteyebilirsin: "Aynı sonucu ÇAPRAZARA ile, daha sade yaz."</p>

<h2 id="hangi-ai">ChatGPT mi, Claude mu, Gemini mi?</h2>
<p>Formül yazdırmak için üçü de yeterli; fark, verdiğin bilginin kalitesinde. Kişisel tercihim şöyle: uzun ve karmaşık bir formülün mantığını sorgulayacaksam Claude'u, Google E-Tablolar'da çalışıyorsam Gemini'yi kullanıyorum. Microsoft 365 aboneliğinde Excel'in içindeki Copilot da formül önerebiliyor; sütun adlarını doğrudan gördüğü için avantajlı. Hangisini kullanırsan kullan, prompt kalıbı aynı.</p>
<p>Formül yazdırmak işin başlangıcı. Asıl zaman kazancı, haftada bir yaptığın raporu baştan sona yapay zekâyla kurduğunda geliyor: veriyi temizlemek, özet tablo kurmak, yorum yazdırmak. Bunu eğitimde gerçek dosyalar üzerinden adım adım yapıyoruz.</p>
`,
  endCta: cta({ eyebrow: "Eğitim · Yapay zekâ", href: "/egitim/yapay-zeka-egitimi/", title: "Excel, belge ve raporu yapay zekâyla hızlandır", text: "4 haftalık canlı program: ChatGPT, Claude ve Gemini ile prompt yazımı, Excel, sunum ve araştırma iş akışları. 14 gün koşulsuz iade.", btn: "Müfredatı gör", wa: "Merhaba Ömer, yapay zekâ eğitimi hakkında bilgi almak istiyorum." }),
  faq: [
    { q: "ChatGPT Türkçe Excel formülü yazabilir mi?", a: "Evet, ama bunu açıkça istemen gerekir. \"Türkçe Excel kullanıyorum, fonksiyon adları Türkçe, ayraç noktalı virgül olsun\" demezsen çoğunlukla İngilizce ve virgüllü formül verir." },
    { q: "Excel formülünde neden noktalı virgül kullanılıyor?", a: "Türkçe bölge ayarında ondalık ayırıcı virgül olduğu için bağımsız değişkenler noktalı virgülle ayrılır. Örnek: =EĞER(A2>10;\"Evet\";\"Hayır\")." },
    { q: "Excel dosyamı ChatGPT'ye yüklemeli miyim?", a: "Kişisel veri içeriyorsa yükleme. Formül için sütun başlıklarını ve uydurma birkaç satırı anlatman yeterlidir." },
    { q: "DÜŞEYARA ve ÇAPRAZARA arasındaki fark nedir?", a: "ÇAPRAZARA, aranan sütunun solundaki değerleri de getirebilir, araya sütun eklenince bozulmaz ve bulamadığında istediğin metni döndürür. Yalnızca Microsoft 365 ve Excel 2021'de vardır." },
    { q: "Yapay zekânın verdiği formül hata verirse ne yapmalıyım?", a: "Formülü, hata mesajını ve hücrede ne yazdığını aynı sohbete yapıştır. Tablonun yapısını daha ayrıntılı anlatınca genelde ikinci denemede düzelir." },
  ],
  howto: {
    name: "ChatGPT ile Excel formülü nasıl yazdırılır?",
    time: "PT5M",
    tools: ["ChatGPT, Claude ya da Gemini", "Microsoft Excel"],
    steps: [
      { n: "Excel dilini ve ayracı belirt", t: "Türkçe Excel kullandığını, fonksiyonların Türkçe ve ayracın noktalı virgül olmasını iste.", anchor: "prompt-kalibi" },
      { n: "Tablonun yapısını anlat", t: "Hangi sütunda ne olduğunu, verinin hangi satırdan başladığını yaz.", anchor: "prompt-kalibi" },
      { n: "İstediğin sonucu ve hücreyi yaz", t: "Sonucun hangi hücreye yazılacağını ve ne hesaplanacağını açıkça belirt.", anchor: "prompt-kalibi" },
      { n: "Açıklama ve kenar durumları iste", t: "Formülün mantığını ve boş/bulunamayan değerde ne olacağını sor.", anchor: "prompt-kalibi" },
      { n: "3 satırda test et", t: "Formülü elle hesaplanabilecek birkaç satırda dene, sonra aşağı çek.", anchor: "dogrula" },
    ],
  },
  related: ["claude-code-nedir", "brutten-nete-maas-hesaplama", "kdv-dahil-fiyat-nasil-hesaplanir"],
  sideTool: { href: "/egitim/yapay-zeka-egitimi/", name: "Yapay zekâ eğitimi", desc: "4 hafta, canlı ders, gerçek iş dosyaları", icon: "AI" },
  adSide: "yazilim",
  adCtx: "metin",
};
