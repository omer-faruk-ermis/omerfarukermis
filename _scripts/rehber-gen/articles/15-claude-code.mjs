import { cta, ad, note, steps, table } from "../lib.mjs";

export default {
  order: 15,
  featured: 4,
  slug: "claude-code-nedir",
  cat: "ai",
  keyword: "claude code nedir nasıl kullanılır",
  secondary: ["claude code kurulumu", "claude code türkçe", "claude code fiyat", "claude code windows kurulum", "yapay zeka ile kod yazdırma"],
  title: "Claude Code Nedir, Nasıl Kullanılır? Kurulum ve İlk Proje",
  desc: "Claude Code nedir, ne kadar tutar, Windows ve Mac'e nasıl kurulur? Her gün kullanan bir yazılımcıdan ilk proje, CLAUDE.md, plan modu ve 6 çalışma kuralı.",
  h1: "Claude Code nedir, nasıl kullanılır? Kurulumdan ilk projeye",
  crumb: "Claude Code nedir",
  cardText: "Terminalde çalışan kodlama ajanı: kurulum, fiyat, ilk proje ve benim 6 kuralım.",
  lead: "Bu sitedeki 80'den fazla aracın ve şirket içi CRM'in kodunun büyük kısmını Claude Code yazdı; kararları ben verdim. Ne olduğunu, nasıl kurulduğunu ve nerede işe yaradığını kendi kullanımımdan anlatıyorum.",
  short: `<p>Claude Code, Anthropic'in terminalde (ve VS Code gibi editörlerde) çalışan yapay zekâ kodlama ajanıdır. Proje klasörünü okur, dosyaları düzenler, komut çalıştırır ve her adımda senden izin ister. Ücretsiz planda yok; <strong>Claude Pro (aylık 20 $)</strong>, Max ya da API kredisiyle kullanılır. Kurup proje klasöründe <code>claude</code> yazman yeterli.</p>`,
  body: `
<h2 id="nedir">Claude Code nedir, ChatGPT'den farkı ne?</h2>
<p>ChatGPT ya da claude.ai'de kod istediğinde sana bir kod parçası verir; onu kopyalayıp dosyana yapıştıran, çalıştıran, hatayı geri götüren sensin. Claude Code bu döngüyü kendisi yapıyor. Bilgisayarındaki proje klasörünün içinde çalışıyor:</p>
<ul>
<li>Projedeki dosyaları okuyup yapıyı kendisi anlıyor.</li>
<li>Birden fazla dosyada değişiklik yapıyor ve sana farkı gösteriyor.</li>
<li>Testleri, derleme komutlarını, git'i çalıştırıyor; hatayı görüp düzeltiyor.</li>
<li>Dosya yazmadan ya da komut çalıştırmadan önce izin istiyor (bu ayarlanabilir).</li>
</ul>
<p>Bu yüzden ona \"sohbet botu\" yerine <strong>ajan</strong> deniyor. Benim için en doğru tarif şu: elinde çok hızlı ama bağlamı bilmeyen bir yazılımcı var. Ne istediğini, hangi kurala uyacağını, işin bittiğini nasıl anlayacağını sen söylüyorsun. Ben kendime bu yüzden \"operatör yazılımcı\" diyorum.</p>

<h2 id="fiyat">Ne kadar tutar?</h2>
${table(["Seçenek", "Fiyat (Kasım 2026)", "Kimin için"], [
  ["Ücretsiz Claude planı", "Claude Code dahil değil", "—"],
  ["Claude Pro", "Aylık 20 $ (yıllık ödemede daha düşük)", "Denemek, küçük projeler, günde birkaç saat"],
  ["Claude Max", "Aylık 100 $ ya da 200 $", "Her gün saatlerce kullananlar"],
  ["API (kullandıkça öde)", "Token başına", "Şirket hesapları, otomasyonlar"],
], "Fiyatlar Anthropic tarafından değiştirilebilir; satın almadan önce claude.com/pricing sayfasına bak.")}
<p>Pro'nun kullanım sınırı var; yoğun bir günde birkaç saat sonra limit dolabiliyor ve birkaç saat beklemen gerekiyor. Başlamak için Pro yeter. Her gün ana işin olarak kullanmaya başladığında Max'e geçmek mantıklı oluyor.</p>

<h2 id="kurulum">Kurulum: Windows, Mac ve Linux</h2>
<p>Resmî ve önerilen yol yerel (native) yükleyici. Node.js kurmana gerek yok ve kendini güncelliyor.</p>
<h3>macOS, Linux ve WSL</h3>
<pre><code>curl -fsSL https://claude.ai/install.sh | bash</code></pre>
<h3>Windows (PowerShell)</h3>
<pre><code>irm https://claude.ai/install.ps1 | iex</code></pre>
<p>Windows'ta Claude Code komutları çalıştırmak için Git Bash kullanıyor; önce <strong>Git for Windows</strong>'u kurmuş olman gerekiyor. Ben Windows 10'da bu şekilde kullanıyorum.</p>
<h3>npm ile (alternatif)</h3>
<pre><code>npm install -g @anthropic-ai/claude-code</code></pre>
<p>Node.js 18 ya da üstü gerekir. Zaten Node ile çalışıyorsan bu yol da olur.</p>
${steps([
  { t: "Terminali aç ve proje klasörüne gir.", d: "<code>cd C:\\projeler\\benim-sitem</code> gibi. Boş bir klasörle de başlayabilirsin." },
  { t: "<code>claude</code> yaz.", d: "İlk açılışta tarayıcı açılır ve Claude hesabınla giriş yaparsın (Pro/Max ya da API Console)." },
  { t: "Klasöre güven.", d: "Bu klasördeki dosyalara erişim izni sorar. Kendi projense onayla." },
  { t: "<code>/init</code> çalıştır.", d: "Projeyi tarar ve proje hakkında notların duracağı <strong>CLAUDE.md</strong> dosyasını oluşturur." },
])}
${cta({ eyebrow: "Eğitim · AI ile yazılım", href: "/egitim/ai-ile-yazilim-gelistirme/", title: "Claude Code'u gerçek bir projede öğren", text: "6 hafta, canlı ders: planla, yazdır, test et, yayına al. İki gerçek proje (araç sitesi + CRM). Kod bilen de bilmeyen de katılabilir.", btn: "Programı incele", wa: "Merhaba Ömer, Claude Code eğitimi hakkında bilgi almak istiyorum." })}

<h2 id="ilk-proje">İlk proje: 20 dakikada çalışan bir sayfa</h2>
<p>İlk denemede büyük bir şey isteme. Tek sayfalık, çalışıp çalışmadığını gözle görebileceğin bir iş seç. Örnek: kişisel bir bağlantı sayfası.</p>
<pre><code>Bu klasörde tek bir index.html oluştur: adım, kısa bir tanıtım
cümlesi ve 4 bağlantı (YouTube, Instagram, e-posta, WhatsApp).
Koyu tema, mobilde düzgün görünsün, harici kütüphane kullanma.
Önce ne yapacağını 5 madde halinde yaz, onay verince başla.</code></pre>
<p>Son cümle önemli: önce plan, sonra kod. Claude Code'da bunun bir de modu var. <kbd>Shift</kbd> + <kbd>Tab</kbd> ile <strong>plan moduna</strong> geçersen dosyalara dokunmadan önce ne yapacağını anlatır; onayladığında yazmaya başlar. Büyük her işte ben plan moduyla başlıyorum.</p>

<h2 id="komutlar">Sık kullandığım komutlar</h2>
${table(["Komut / kısayol", "Ne yapar"], [
  ["<code>/init</code>", "Projeyi tarar, CLAUDE.md oluşturur"],
  ["<kbd>Shift</kbd> + <kbd>Tab</kbd>", "İzin modları arasında geçer; plan modu burada"],
  ["<kbd>Esc</kbd>", "Çalışmayı durdurur; yanlış yöne gittiğini görünce hemen bas"],
  ["<code>/clear</code>", "Sohbeti sıfırlar; yeni bir işe geçerken kullan"],
  ["<code>/compact</code>", "Uzayan sohbeti özetleyip yer açar"],
  ["<code>/model</code>", "Kullanılan modeli değiştirir"],
  ["<code>/help</code>", "Tüm komutları listeler"],
])}

<h2 id="claude-md">CLAUDE.md: projenin hafızası</h2>
<p>Claude Code her oturuma sıfırdan başlar. Projenin kurallarını her seferinde anlatmamak için proje kökündeki <strong>CLAUDE.md</strong> dosyasını okur. Bu dosyaya ne yazdığın, aldığın kodun kalitesini doğrudan belirliyor. Benim bir projemdeki CLAUDE.md'den kısaltılmış bir örnek:</p>
<pre><code># Proje kuralları
- Tamamen statik site, build adımı yok. Her sayfa klasör/index.html.
- Tüm metinler Türkçe. Ortak stil assets/css/core.css, değiştirme.
- Harici kütüphane yalnız cdnjs, tam sürüm numarasıyla.
- İş bitince: node _scripts/build.mjs çalıştır, hata kalmasın.
- Commit atma, sadece dosya yaz.</code></pre>
<p>Kısa tut, madde madde yaz. Bir hatayı ikinci kez yaptığında oturumun sonunda \"bunu CLAUDE.md'ye kural olarak ekle\" de.</p>
${ad({ id: "egitim-claude-code" })}

<h2 id="kurallar">Kod yazdırırken uyduğum 6 kural</h2>
<ol>
<li><strong>Önce plan.</strong> 3 dosyadan fazlasına dokunacak her işte plan modu.</li>
<li><strong>Küçük parçalar.</strong> \"Bütün CRM'i yaz\" değil; \"müşteri listesi sayfası, arama ve sayfalama ile\".</li>
<li><strong>Bitti tanımı ver.</strong> \"Test geçince, sayfa hatasız açılınca bitti\" gibi ölçülebilir bir hedef yaz.</li>
<li><strong>Git kullan.</strong> Her çalışan adımda commit. Yanlış giden bir değişikliği geri almak böylece 5 saniye.</li>
<li><strong>Okumadan kabul etme.</strong> Özellikle veritabanı, ödeme ve yetki kodunda farkı satır satır oku.</li>
<li><strong>Gizli bilgiyi koda yazdırma.</strong> API anahtarı, şifre .env dosyasında dursun ve git'e girmesin.</li>
</ol>

<h2 id="nerede">Nerede çok iyi, nerede dikkat?</h2>
<p>Benim deneyimimde çok iyi olduğu işler: yeni bir sayfa ya da modül eklemek, tekrar eden işler (80'den fazla araç sayfasına aynı SEO yapısını kurmak gibi), hata ayıklama, test yazma, eski bir kodu anlamak. Dikkat istediği yerler: projenin genel mimarisi, güvenlik, ve iş kurallarının ince noktaları. Örneğin bir bordro hesabında 2026 vergi dilimlerini ona tahmin ettirmezsin; kaynağı sen verirsin. Bu sitedeki <a href="/brut-net-maas-hesaplama/">brüt net maaş hesaplama</a> aracı da böyle yapıldı: parametreleri ben araştırdım, kodu o yazdı, sonuçları ben kontrol ettim.</p>
<p>Kod bilmeden de bir yere kadar gidebilirsin; basit bir site ya da kendi işin için küçük bir araç yapabilirsin. Ama müşteriye teslim edilecek, para ve veri tutan bir sistemde kodu okuyabilen birinin karar vermesi şart. Böyle bir sistemi yaptırmak istersen <a href="/yazilim/">özel yazılım</a> sayfasında nasıl çalıştığımı anlattım.</p>
`,
  endCta: cta({ eyebrow: "Özel yazılım", href: "/yazilim/", title: "Öğrenmek yerine yaptırmak mı istiyorsun?", text: "CRM, panel, otomasyon, yapay zekâ entegrasyonu. 2 haftalık sprintler, kaynak kod sende.", btn: "Yazılım hizmetini incele", wa: "Merhaba Ömer, bir yazılım projesi için görüşmek istiyorum." }),
  faq: [
    { q: "Claude Code ücretsiz mi?", a: "Hayır. Ücretsiz Claude planında Claude Code yoktur. Claude Pro (aylık 20 $), Max (100 $ ya da 200 $) aboneliğiyle ya da API kredisiyle kullanılır. Güncel fiyatı claude.com/pricing sayfasından kontrol et." },
    { q: "Claude Code Windows'ta çalışır mı?", a: "Evet. PowerShell'de irm https://claude.ai/install.ps1 | iex komutuyla kurulur. Komut çalıştırmak için Git for Windows (Git Bash) kurulu olmalıdır. İstersen WSL içinde Linux gibi de kullanabilirsin." },
    { q: "Claude Code Türkçe anlıyor mu?", a: "Evet, Türkçe yazdığın talimatları anlar ve Türkçe cevap verir. Kod içindeki değişken adlarını hangi dilde istediğini CLAUDE.md'ye yazmak tutarlılık sağlar." },
    { q: "Kod bilmeden Claude Code kullanılır mı?", a: "Basit siteler ve kişisel araçlar için kullanılabilir. Para, kişisel veri ya da müşteri sistemi içeren projelerde kodu okuyup değerlendirebilen birinin sürece dahil olması gerekir." },
    { q: "CLAUDE.md dosyası ne işe yarar?", a: "Claude Code'un her oturumda okuduğu proje notlarıdır: kurallar, klasör yapısı, çalıştırılacak komutlar. /init komutu ilk sürümünü oluşturur; zamanla kendi kurallarınla güncellersin." },
    { q: "Claude Code ile Cursor arasındaki fark nedir?", a: "Cursor, yapay zekâ özellikli bir kod editörüdür. Claude Code ise terminalde çalışan bir ajandır; editör bağımsızdır, VS Code ve JetBrains eklentileriyle editör içinde de kullanılabilir. İkisi birlikte de kullanılabilir." },
  ],
  howto: {
    name: "Claude Code nasıl kurulur ve kullanılır?",
    time: "PT15M",
    tools: ["Terminal", "Claude Pro ya da Max aboneliği"],
    steps: [
      { n: "Yükleyiciyi çalıştır", t: "macOS/Linux'ta curl -fsSL https://claude.ai/install.sh | bash, Windows'ta PowerShell'de irm https://claude.ai/install.ps1 | iex komutunu çalıştır.", anchor: "kurulum" },
      { n: "Proje klasörüne gir", t: "Terminalde cd ile proje klasörüne geç.", anchor: "kurulum" },
      { n: "claude yazıp giriş yap", t: "claude komutunu çalıştır, tarayıcıda Claude hesabınla giriş yap.", anchor: "kurulum" },
      { n: "/init ile CLAUDE.md oluştur", t: "/init komutuyla proje notları dosyasını oluştur ve kurallarını ekle.", anchor: "claude-md" },
      { n: "Plan moduyla ilk işi ver", t: "Shift+Tab ile plan moduna geç, küçük bir görev tanımla, planı onaylayınca yazmasına izin ver.", anchor: "ilk-proje" },
    ],
  },
  related: ["chatgpt-ile-excel-formulu-yazdirma", "youtube-kanali-acma", "youtube-shorts-nasil-viral-olur"],
  sideTool: { href: "/egitim/ai-ile-yazilim-gelistirme/", name: "Claude Code eğitimi", desc: "6 hafta, iki gerçek proje", icon: ">_" },
  adSide: "yazilim",
  adCtx: "gelistirici",
};
