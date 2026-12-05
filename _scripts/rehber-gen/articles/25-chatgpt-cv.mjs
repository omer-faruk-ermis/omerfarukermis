import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 25,
  slug: "chatgpt-ile-cv-hazirlama",
  cat: "ai",
  keyword: "chatgpt ile cv hazırlama",
  secondary: ["yapay zeka ile cv hazırlama", "chatgpt cv prompt", "chatgpt ön yazı yazdırma", "iş başvurusu ön yazı örneği", "ats uyumlu cv", "chatgpt mülakat hazırlığı"],
  title: "ChatGPT ile CV Hazırlama: Hazır Prompt'lar ve Ön Yazı",
  desc: "ChatGPT ile CV hazırlama: ilana göre uyarlama, başarı maddeleri, ön yazı ve mülakat provası için hazır prompt'lar. Uydurma ve kişisel veri tuzakları.",
  h1: "ChatGPT ile CV hazırlama: ilana göre CV, ön yazı ve mülakat provası",
  crumb: "ChatGPT ile CV hazırlama",
  cardText: "Kopyala-kullan prompt'lar: ilana göre CV, ölçülebilir maddeler, ön yazı, mülakat.",
  lead: "ChatGPT'ye \"bana CV yaz\" demek, herkesinkine benzeyen, içi boş bir metin verir. İşe yarayan kullanım farklı: ham bilgini ve iş ilanını veriyorsun, o da bunları ilana göre düzenleyip güçlü cümlelere çeviriyor. Aşağıdaki prompt'ları sırayla kullanabilirsin; ChatGPT yerine Claude ya da Gemini'de de çalışırlar.",
  short: `<p>ChatGPT ile CV hazırlamak için önce tüm deneyimini düz bir liste halinde yaz, sonra iş ilanını ve bu listeyi birlikte verip <strong>\"bu ilana göre, uydurma yapmadan, ölçülebilir başarı maddeleriyle\"</strong> CV istemelisin. Çıkan metni satır satır kontrol et: rakamlar ve görevler gerçek olmalı. Aynı sohbette ilana özel ön yazı ve olası mülakat sorularını da hazırlatabilirsin. TC kimlik no, açık adres gibi bilgileri paylaşma.</p>`,
  body: `
<h2 id="hazirlik">1. Ham malzemeyi topla</h2>
<p>Yapay zekânın en çok uydurduğu yer, bilgi eksik kaldığı yerdir. O yüzden işe ona değil, kendine sorular sorarak başla. Bir not dosyasına düz yazıyla şunları dök; düzgün olmasına gerek yok:</p>
${table(["Bölüm", "Yazman gerekenler"], [
  ["Deneyim", "Her iş için şirket, pozisyon, tarih aralığı, yaptığın işler, kullandığın araçlar"],
  ["Sonuçlar", "Rakamla anlatabildiğin her şey: kaç müşteri, yüzde kaç artış, kaç kişilik ekip, ne kadar süre kısaldı"],
  ["Eğitim", "Okul, bölüm, mezuniyet yılı; varsa sertifikalar"],
  ["Beceriler", "Programlar, diller (seviyesiyle), ehliyet"],
  ["Hedef", "Ne tür bir iş istiyorsun, hangi şehir, uzaktan olur mu"],
])}
${note("<strong>Kişisel verini koruyarak çalış.</strong> TC kimlik numarası, açık adres, doğum tarihi, medeni durum ve fotoğraf CV için zaten gerekli değil; yapay zekâya da verme. Ad-soyad ve telefonu en son, kendin eklersin. Önceki işverenlerin gizli bilgilerini (müşteri adları, ciro) da yazma.", "warn")}

<h2 id="ilana-gore">2. İlana göre CV prompt'u</h2>
<p>Her başvuruda aynı CV'yi göndermek yerine ilana göre uyarlamak, özellikle başvuruları anahtar kelimeyle eleyen sistemlerde (ATS) fark yaratıyor. Prompt:</p>
<pre><code>Sen deneyimli bir insan kaynakları uzmanısın.
Aşağıda bir iş ilanı ve benim deneyim notlarım var.

Görev: Bu ilana göre Türkçe, tek sayfalık bir CV metni hazırla.
Kurallar:
- Notlarımda olmayan hiçbir görev, rakam, araç ya da sertifika ekleme.
  Eksik bilgi varsa [BURAYA ...] diye işaretle ve bana sor.
- İlandaki anahtar kelimeleri, gerçekten yaptığım işlerle örtüştüğü
  yerlerde aynı ifadelerle kullan.
- Her deneyim için 3-5 madde, her madde bir eylem fiiliyle başlasın
  ve mümkünse ölçülebilir sonuç içersin.
- Bölümler: Özet (3 cümle), Deneyim, Eğitim, Beceriler, Diller.

İLAN:
[ilan metnini yapıştır]

NOTLARIM:
[ham notlarını yapıştır]</code></pre>
<p>En önemli satır \"notlarımda olmayan hiçbir şeyi ekleme\". Bu satır olmadan model, ilana uysun diye bilmediğin programları ya da yapmadığın işleri CV'ne yazabiliyor. Mülakatta bunu açıklamak zorunda kalan sensin.</p>

<h2 id="maddeler">3. Zayıf maddeleri güçlendirmek</h2>
<p>CV'yi okuyan kişi görev listesi değil, sonuç görmek ister. ChatGPT bu dönüşümde çok iyi, yeter ki rakamı sen ver.</p>
${table(["Önce", "Sonra"], [
  ["Müşteri ilişkilerinden sorumluydum.", "Haftada ortalama 60 müşteri talebini yanıtladım; ilk yanıt süresini 24 saatten 4 saate indirdim."],
  ["Sosyal medya hesaplarını yönettim.", "3 markanın Instagram hesabını yönettim; aylık içerik takvimini hazırlayıp 6 ayda takipçi sayısını 4.000'den 11.000'e çıkardım."],
  ["Excel'de raporlar hazırladım.", "Haftalık satış raporunu Excel'de otomatik hale getirdim; hazırlama süresi 3 saatten 20 dakikaya düştü."],
], "Tablodaki rakamlar örnektir; kendi CV'nde yalnızca gerçek rakamlarını kullan.")}
<pre><code>Aşağıdaki CV maddelerini, "eylem + ne yaptım + sonuç" yapısında
yeniden yaz. Rakam uydurma; rakam gereken yerde bana soru sor.
[maddeleri yapıştır]</code></pre>

<h2 id="ats">4. ATS ve okunabilirlik için biçim</h2>
<ul>
<li><strong>Tek sütun, sade düzen.</strong> Çok sütunlu, ikonlu, tablolu tasarımlar bazı başvuru sistemlerinde karışık okunuyor.</li>
<li><strong>Standart başlıklar:</strong> \"Deneyim\", \"Eğitim\", \"Beceriler\". Yaratıcı başlıkları sistem tanımayabilir.</li>
<li><strong>Tek sayfa</strong> (deneyimin 10 yılı geçmiyorsa). Özet 3 cümleyi geçmesin.</li>
<li><strong>PDF olarak gönder</strong>, dosya adını düzgün koy: <code>Ad-Soyad-CV.pdf</code>.</li>
<li><strong>Dosya boyutu.</strong> Form \"en fazla 2 MB\" diyorsa ve fotoğraf eklediğin için büyüdüyse <a href="/pdf-sikistirma/">PDF sıkıştırma</a> ile küçült. Word yoksa ve CV'ni telefondan görsel olarak hazırladıysan <a href="/jpg-to-pdf/">JPG to PDF</a> ile çevirebilirsin.</li>
</ul>

<h2 id="on-yazi">5. Ön yazı (niyet mektubu)</h2>
<p>Ön yazı, CV'nin tekrarı değil; \"neden bu şirket, neden ben\" sorusunun kısa cevabı. 150-250 kelime yeterli.</p>
<pre><code>Aynı ilan ve CV'ye göre 180 kelimelik bir ön yazı yaz.
- İlk cümle şirketin ilanındaki somut bir ihtiyaca değinsin.
- CV'mden bu ihtiyaca en uygun 2 başarıyı rakamıyla anlat.
- Abartılı övgü, klişe ("dinamik", "takım oyuncusu", "tutkulu") kullanma.
- Samimi ama resmi bir Türkçe kullan, "Saygılarımla" ile bitir.</code></pre>
<p>Çıkan metni yüksek sesle oku. Senin ağzından çıkmayacak bir cümle varsa değiştir. Uzunluğunu <a href="/kelime-sayaci/">kelime sayacı</a> ile kontrol edebilirsin.</p>
${ad({ id: "egitim-ai" })}

<h2 id="linkedin">6. LinkedIn profili</h2>
<p>CV'ni aynı sohbette LinkedIn'e uyarlatabilirsin: başlık (headline) için 3 seçenek, \"Hakkında\" bölümü için birinci tekil şahıs ağzından kısa bir metin. LinkedIn'in Hakkında bölümünde karakter sınırı var (yaklaşık 2.600 karakter); metni yapıştırmadan önce <a href="/karakter-sayaci/">karakter sayacı</a> ile kontrol et. Profildeki tarihlerin ve unvanların CV'yle birebir aynı olmasına dikkat et; işe alımcılar karşılaştırıyor.</p>

<h2 id="mulakat">7. Mülakat provası</h2>
<pre><code>Bu ilan için mülakat yapan bir işe alım uzmanı ol.
Bana tek tek, toplam 8 soru sor: 3 deneyim, 3 durum ("bir keresinde..."),
2 teknik soru. Her cevabımdan sonra güçlü ve zayıf yanını söyle,
sonra bir sonraki soruya geç.</code></pre>
<p>Cevapları sesli vermek daha gerçekçi bir prova olur. Telefonda ChatGPT'nin sesli modunu kullanabilir ya da cevabını <a href="/sesi-yaziya-cevirme/">sesi yazıya çevirme</a> ile yazıya döküp yapıştırabilirsin. Durum sorularında \"Durum, Görev, Eylem, Sonuç\" sırasıyla anlatmak cevabı toplar.</p>

<h2 id="kontrol">Göndermeden önce 6 maddelik kontrol</h2>
${steps([
  { t: "Her rakam ve görev gerçek mi?", d: "Mülakatta sorulduğunda örnekle anlatabileceğin şeyler olmalı." },
  { t: "[BURAYA ...] işaretleri kaldı mı?", d: "Model eksik bilgiyi işaretlediyse hepsini doldur ya da sil." },
  { t: "Tarihler tutarlı mı?", d: "Boşluk varsa (askerlik, eğitim, bakım) kısa bir notla açıkla." },
  { t: "Şirket adı doğru mu?", d: "Ön yazıyı başka ilandan kopyalarken eski şirketin adı kalması en sık hata." },
  { t: "Dil doğal mı?", d: "\"Sinerji\", \"dinamik\", \"tutkulu\" gibi kalıpları ayıkla." },
  { t: "Yazım ve noktalama.", d: "Son kez bir arkadaşına okut ya da yapay zekâdan yalnızca yazım hatalarını işaretlemesini iste." },
])}
${cta({ eyebrow: "Eğitim · Yapay zekâ ile verimlilik", href: "/egitim/yapay-zeka-egitimi/", title: "Prompt yazmayı iş için öğren", text: "Rol, bağlam, görev, format ve sınırla yazılan prompt'lar. E-posta, rapor, Excel ve sunumu yapay zekâya devretmek için 4 haftalık program.", btn: "Eğitimi incele", wa: "Merhaba Ömer, yapay zekâ eğitimi hakkında bilgi almak istiyorum." })}
`,
  faq: [
    { q: "ChatGPT ile CV hazırlamak doğru mu?", a: "Doğru kullanıldığında evet. ChatGPT'yi bilgini düzenlemek, ilana uyarlamak ve cümleleri güçlendirmek için kullan; deneyim, rakam ya da beceri uydurmasına izin verme. Son metni satır satır kontrol etmek senin sorumluluğunda." },
    { q: "ChatGPT'ye CV için hangi prompt yazılmalı?", a: "Ona bir rol ver (insan kaynakları uzmanı), iş ilanını ve ham deneyim notlarını yapıştır, \"notlarımda olmayan bir şey ekleme, eksikleri işaretle\" kuralını yaz ve istediğin bölümleri, madde sayısını ve tek sayfa sınırını belirt." },
    { q: "Yapay zekâyla yazılan CV anlaşılır mı?", a: "Kalıp ifadelerle dolu, herkese uyan bir metin kolayca fark edilir. Gerçek rakamlar, somut işler ve senin konuşma tarzına yakın cümleler kullanırsan sorun olmaz. İşe alımcılar için önemli olan içeriğin doğru ve ilana uygun olmasıdır." },
    { q: "CV'ye fotoğraf ve kişisel bilgi eklenmeli mi?", a: "Türkiye'de fotoğraf isteğe bağlıdır; ilan istemiyorsa şart değil. TC kimlik numarası, açık adres, medeni durum gibi bilgileri CV'ye yazmak gerekmez. Ad-soyad, telefon, e-posta ve şehir yeterlidir." },
    { q: "ChatGPT ile ön yazı nasıl yazılır?", a: "İlanı ve CV'ni verip 150-250 kelimelik, şirketin ilandaki bir ihtiyacıyla başlayan, CV'nden iki somut başarıyı anlatan bir ön yazı iste. Klişe kelimeleri yasakla ve metni kendi ağzından çıkacak şekilde düzelt." },
    { q: "ATS uyumlu CV nedir?", a: "Başvuru takip sistemlerinin (ATS) kolayca okuyabildiği CV'dir: tek sütunlu sade düzen, standart başlıklar, ilandaki anahtar kelimelerin gerçek deneyimle örtüşen yerlerde kullanılması ve PDF ya da Word gibi metin içeren bir dosya formatı." },
  ],
  howto: {
    name: "ChatGPT ile CV nasıl hazırlanır?",
    time: "PT45M",
    tools: ["ChatGPT, Claude ya da Gemini", "İş ilanı metni"],
    steps: [
      { n: "Ham bilgileri topla", t: "Deneyim, sonuçlar, eğitim, beceriler ve hedefini düz bir not olarak yaz; kişisel kimlik bilgilerini ekleme.", anchor: "hazirlik" },
      { n: "İlana göre CV iste", t: "İlanı ve notlarını verip uydurma yapmamasını ve eksikleri işaretlemesini isteyen prompt'u kullan.", anchor: "ilana-gore" },
      { n: "Maddeleri güçlendir", t: "Görev cümlelerini eylem, iş ve ölçülebilir sonuç yapısına çevirt; rakamları sen ver.", anchor: "maddeler" },
      { n: "Biçimi düzenle", t: "Tek sütun, standart başlıklar ve tek sayfa olarak düzenle, PDF olarak kaydet.", anchor: "ats" },
      { n: "Ön yazı ve mülakat provası", t: "Aynı sohbette ilana özel ön yazı yazdır ve mülakat sorularıyla prova yap.", anchor: "on-yazi" },
      { n: "Kontrol et ve gönder", t: "Rakamları, tarihleri, şirket adını ve yazım hatalarını kontrol edip başvur.", anchor: "kontrol" },
    ],
  },
  related: ["chatgpt-ile-excel-formulu-yazdirma", "yapay-zeka-ile-para-kazanma", "sesli-yazma-nasil-yapilir"],
  linkFrom: ["chatgpt-ile-excel-formulu-yazdirma"],
  sideTool: { href: "/egitim/yapay-zeka-egitimi/", name: "Yapay zekâ eğitimi", desc: "İş için prompt yazmayı öğren", icon: "◆" },
  adSide: "egitim-ai",
  adCtx: "metin",
};
