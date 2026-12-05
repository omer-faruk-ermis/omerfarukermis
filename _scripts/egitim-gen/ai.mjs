import * as L from "./lib.mjs";

const P = "/egitim/yapay-zeka-egitimi/";
const COURSE = "Yapay Zekâ ile Verimlilik Eğitimi";
const n = (i, l) => `<span class="sec-num">[${String(i).padStart(2, "0")}] ${l}</span>`;

const tiers = [
  { key: "kayit", name: "Kayıt", for: "Kendi hızında ilerlemek isteyenler", price: 2900, was: 3900,
    feats: ["32 kayıtlı ders (7 sa 45 dk)", "Prompt şablonları ve araç karar tablosu", "12 ay erişim, güncellemeler dahil", "Dönem topluluğuna erişim", "14 gün koşulsuz iade"] },
  { key: "canli", name: "Canlı dönem", for: "Kendi işinden örneklerle, grupla çalışmak isteyenler", price: 5900, was: 7900, featured: true,
    feats: ["Kayıt paketindeki her şey", "+4 canlı ders (Perşembe 20:30)", "+Kendi işinden örneklerle canlı uygulama", "+Ödevlerine kişisel geri bildirim", "En fazla 20 kişilik grup", "Dijital katılım belgesi"] },
  { key: "ekip", name: "Ekip", per: "/ 5 kişi", for: "Ekibine yapay zekâ kullandırmak isteyen işletmeler", price: 23900, was: 29900,
    feats: ["5 kişiye kadar canlı dönem kaydı", "+Şirketine özel 2 saatlik kapalı oturum", "+Ekibin işlerine göre prompt kütüphanesi", "+Şirket içi yapay zekâ kullanım kuralları taslağı", "+30 gün sonra takip oturumu"] },
];

const mods = [
  { id: "M1", title: "Temeller ve araç seçimi", sub: "Hangi iş, hangi araç", out: "Kendi araç karar tablon ve veri gizliliği kuralların.",
    lessons: [["ChatGPT, Claude ve Gemini: güçlü ve zayıf yanları", 15], ["Ücretsiz ve ücretli planlar: neye para verilir", 12], ["Veri gizliliği: neyi asla paylaşmazsın", 12], ["Hesap ayarları, hafıza ve sohbet düzeni", 11]] },
  { id: "M2", title: "Prompt yazımı", sub: "Tek cümleden iş tarifine", out: "İşine özel ilk 10 prompt.",
    lessons: [["Rol, bağlam, görev, format, sınır", 16], ["Örnekle öğretmek", 15], ["Adım adım düşündürmek ve soru sordurmak", 14], ["Prompt'u yapay zekâya yazdırmak", 14], ["Kötü cevabı düzeltmek: üç hamle", 15], ["Kendi prompt kütüphaneni kurmak", 16]] },
  { id: "M3", title: "Belge, e-posta ve rapor", sub: "Yazı işinin yarısını devret", out: "Haftalık raporun için hazır iş akışı.",
    lessons: [["Uzun PDF ve sözleşmeyi özetletmek", 15], ["Teklif ve resmî yazı taslağı", 14], ["E-posta: ton, kısaltma, yanıt", 13], ["Toplantı notundan görev listesine", 14], ["Kendi yazı stilini öğretmek", 14]] },
  { id: "M4", title: "Excel ve veri", sub: "Formülü tarif et, tabloyu yazdır", out: "Kendi verinle hazırlanmış bir analiz tablosu.",
    lessons: [["Formül yazdırmak ve anlamak", 16], ["Dağınık tabloyu temizlemek", 16], ["Pivot tablo ve grafik", 16], ["CSV ve Excel dosyasını analiz ettirmek", 18], ["Google Sheets'te Gemini", 14]] },
  { id: "M5", title: "Sunum, görsel ve video", sub: "Boş slayttan ilk taslağa", out: "Kendi konunda 10 slaytlık sunum taslağı.",
    lessons: [["Sunum taslağı ve slayt metni", 15], ["Görsel üretim: marka renginde, yazısız", 16], ["Kısa video ve seslendirme araçları", 15], ["Telif ve etik sınırlar", 14]] },
  { id: "M6", title: "Araştırma ve doğrulama", sub: "Hızlı ama doğru", out: "Kaynaklı, doğrulanmış bir araştırma notu.",
    lessons: [["Derin araştırma modları", 14], ["Kaynak istemek ve kontrol etmek", 13], ["Uydurma bilgiyi yakalamak", 14], ["Pazar ve rakip araştırması", 14]] },
  { id: "M7", title: "Kendi asistanını kur", sub: "Bir kere kur, her gün kullan", out: "Her gün kullandığın 3 hazır asistan.",
    lessons: [["Custom GPT, Claude Projeleri ve Gemini Gem'leri", 16], ["Şirket bilgisiyle çalışan asistan", 16], ["Ekibe yaymak: kurallar ve şablonlar", 14], ["Haftalık yapay zekâ rutini", 14]] },
];

const faq = [
  ["İlk dönem ne zaman başlıyor?","İlk dönemin hedefi Ocak 2027. Kesin tarih ön kayıt yapanlarla birlikte belirlenir ve en az 2 hafta önce duyurulur."],
  ["Ücretli ChatGPT ya da Claude aboneliği şart mı?", "Hayır. Programın büyük kısmı ücretsiz planlarla yapılabiliyor. Ücretli planın gerçekten fark yarattığı yerleri ayrıca gösteriyorum; karar senin."],
  ["Hiç teknik bilgim yok, takip edebilir miyim?", "Evet, program bunun için yazıldı. Bilgisayar kullanabiliyor ve e-posta yazabiliyorsan yeterli. Kod yok, terim yığını yok."],
  ["Şirket verilerimi yapay zekâya yüklemek güvenli mi?", "Duruma göre değişir ve programın ilk modülü tam olarak bu konu. Hangi verinin hiç paylaşılmaması gerektiğini, hangi ayarların veri kullanımını kapattığını ve kurumsal planların farkını anlatıyorum."],
  ["Ekibim için toplu kayıt yapabilir miyim?", "Evet. Ekip paketi 5 kişiye kadar kapsıyor ve şirketine özel kapalı bir oturum içeriyor. Daha büyük ekipler için WhatsApp'tan yazarsan teklif hazırlarım."],
  ["Hangi araçları öğreneceğim?", "Ağırlık ChatGPT, Claude ve Gemini'de. Bunların yanında görsel, sunum ve seslendirme için birkaç ücretsiz araç gösteriyorum. Araçlar sık değiştiği için kayıtlar güncelleniyor."],
  ["Canlı derse katılamazsam ne olur?", "Kayıt aynı gece yüklenir. Ödevini gönderirsen geri bildirimini yine alırsın."],
  ["İade nasıl işliyor?", "Ödemeden sonraki 14 gün içinde WhatsApp'tan ya da e-postayla yazman yeterli. Sebep sormam; ücretin tamamı en geç 7 iş günü içinde ödeme yaptığın yönteme iade edilir."],
  ["Ödemeyi nasıl yapıyorum, fatura kesiliyor mu?", "Kişisel ya da şirket adına fatura kesilir. Ödeme havale/EFT ya da kredi kartıyla yapılır; kartta taksit seçeneği ön kayıt görüşmesinde netleşir. Ekip paketinde fatura şirket adına kesilir. Önce programın sana uygun olup olmadığını konuşmak istiyorum."],
];

const cur = L.curriculum({ mods, num: n(4, "Müfredat"), sub: "Yedi modül, dört hafta. Her ders 11-18 dakika; izledikten sonra aynı şeyi kendi işinde yaparsın.", live: "4 canlı ders (canlı dönemde)" });

const visual = `<figure class="pa" aria-label="Örnek prompt: rol, bağlam, görev, format ve sınır parçalarıyla">
  <div class="pa-top"><span class="pa-tabs" aria-hidden="true"><b>ChatGPT</b><b>Claude</b><b>Gemini</b></span><span class="pa-note">aynı prompt · üç araç</span></div>
  <div class="pa-msg">
    <span class="pa-seg"><em>rol</em>Sen deneyimli bir muhasebe asistanısın.</span>
    <span class="pa-seg"><em>bağlam</em>Ekte bu ayın 214 satırlık gider tablosu var.</span>
    <span class="pa-seg"><em>görev</em>Giderleri kategorilere ayır, geçen aya göre artanları bul.</span>
    <span class="pa-seg"><em>format</em>5 maddelik özet ve bir tablo ver.</span>
    <span class="pa-seg pa-warn"><em>sınır</em>Emin olmadığın satırı uydurma, işaretle.</span>
    <span class="pa-file"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>gider-ekim.xlsx · 214 satır</span>
  </div>
  <div class="pa-ans" aria-hidden="true">
    <div class="pa-ans-h"><span>Yanıt</span><span>örnek çıktı</span></div>
    <div class="pa-bars">
      <div><span>Kira</span><i style="--v:.92"></i><b>=</b></div>
      <div><span>Yazılım</span><i style="--v:.58"></i><b class="up">↑</b></div>
      <div><span>Ulaşım</span><i style="--v:.44"></i><b class="up">↑</b></div>
      <div><span>Yemek</span><i style="--v:.31"></i><b>↓</b></div>
      <div><span>Diğer</span><i style="--v:.18"></i><b class="q">?</b></div>
    </div>
    <p class="pa-flag"><b>3 satır işaretlendi:</b> açıklaması eksik, kategori tahmin edilmedi.</p>
  </div>
</figure>`;

const style = `
.pa { margin: 0; border-radius: 20px; background: #0f1116; border: 1px solid rgba(244,241,234,.1); color: #f4f1ea; overflow: hidden; box-shadow: 0 50px 90px -50px rgba(124,199,255,.45); }
.pa-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 12px 14px; border-bottom: 1px solid rgba(244,241,234,.08); background: #15171c; }
.pa-tabs { display: flex; gap: 4px; }
.pa-tabs b { font: 600 11px/1 var(--f-mono); padding: 7px 9px; border-radius: 7px; color: #8a9099; animation: patab 6s infinite; }
.pa-tabs b:nth-child(2) { animation-delay: 2s; } .pa-tabs b:nth-child(3) { animation-delay: 4s; }
@keyframes patab { 0%, 30% { background: rgba(124,199,255,.16); color: #7cc7ff; } 34%, 100% { background: transparent; color: #8a9099; } }
.pa-note { font: 500 10.5px/1 var(--f-mono); color: #8a9099; text-transform: uppercase; letter-spacing: .06em; }
@media (max-width: 420px) { .pa-note { display: none; } }
.pa-msg { margin: 16px; padding: 16px; border-radius: 14px 14px 4px 14px; background: #1c1f26; font-size: 15px; line-height: 1.75; }
.pa-seg { border-radius: 4px; padding: 1px 2px; transition: background .3s; animation: paseg 7.5s infinite; }
.pa-seg em { font: 600 9.5px/1 var(--f-mono); font-style: normal; text-transform: uppercase; letter-spacing: .08em; color: #0f1116; background: #7cc7ff; padding: 3px 5px; border-radius: 4px; margin-right: 6px; vertical-align: 2px; }
.pa-warn em { background: #ffb547; }
.pa-seg:nth-child(2) { animation-delay: .9s; } .pa-seg:nth-child(3) { animation-delay: 1.8s; } .pa-seg:nth-child(4) { animation-delay: 2.7s; } .pa-seg:nth-child(5) { animation-delay: 3.6s; }
@keyframes paseg { 0%, 10% { background: rgba(124,199,255,.22); } 22%, 100% { background: transparent; } }
.pa-file { display: inline-flex; align-items: center; gap: 6px; margin-top: 10px; font: 500 11.5px/1 var(--f-mono); color: #c9c5bc; padding: 7px 9px; border: 1px solid rgba(244,241,234,.12); border-radius: 8px; }
.pa-file svg { width: 15px; height: 15px; color: #7cc7ff; }
.pa-ans { margin: 0 16px 16px; padding: 14px 16px; border-radius: 14px 14px 14px 4px; border: 1px solid rgba(124,199,255,.25); background: rgba(124,199,255,.05); }
.pa-ans-h { display: flex; justify-content: space-between; font: 500 10.5px/1 var(--f-mono); text-transform: uppercase; letter-spacing: .08em; color: #8a9099; margin-bottom: 12px; }
.pa-bars { display: grid; gap: 7px; }
.pa-bars div { display: grid; grid-template-columns: 64px 1fr 18px; gap: 10px; align-items: center; font: 500 11.5px/1 var(--f-mono); color: #c9c5bc; }
.pa-bars i { height: 8px; border-radius: 4px; background: linear-gradient(90deg, #7cc7ff calc(var(--v) * 100%), rgba(244,241,234,.07) 0); animation: pabar 1.6s .6s var(--ease) both; transform-origin: left; }
@keyframes pabar { from { transform: scaleX(0); } }
.pa-bars b { text-align: center; color: #8a9099; } .pa-bars b.up { color: #ff8a7a; } .pa-bars b.q { color: #ffb547; }
.pa-flag { margin: 12px 0 0; font-size: 12.5px; color: #c9c5bc; } .pa-flag b { color: #ffb547; font-weight: 600; }
.pg-ai .sec-num { letter-spacing: .04em; }
.need td:first-child { font-weight: 600; color: var(--text); white-space: nowrap; }
@media (prefers-reduced-motion: reduce) { .pa-seg, .pa-tabs b, .pa-bars i { animation: none; } }
`;

const shift = L.shiftSection({ num: n(1, "Sorun"), title: "Yapay zekâyı açıyorsun, sonra ne?", sub: "Araçlara erişim artık sorun değil. Sorun, onları gündelik işe bağlayan alışkanlıkların olmaması.", then: "4 hafta sonra",
  rows: [
    ["Tek cümle yazıp genel geçer bir cevap alıyorsun.", "Rol, bağlam, görev, format ve sınırla yazdığın prompt'lar işine özel sonuç veriyor."],
    ["Aynı e-postayı, aynı raporu her hafta sıfırdan yazıyorsun.", "Tekrar eden işler için kendi asistanın hazır bekliyor."],
    ["Bir Excel formülü için 20 dakika forum geziyorsun.", "Formülü, pivotu ve grafiği tarif edip yazdırıyorsun; nasıl çalıştığını da anlıyorsun."],
    ["Uzun PDF'leri ve sözleşmeleri okumaya vakit bulamıyorsun.", "Özetletip kritik maddeleri sorgulatıyorsun, kaynağı kontrol ederek."],
    ["Yapay zekânın uydurduğu bilgiyi fark etmiyorsun.", "Kaynak isteme ve doğrulama alışkanlığın var; ne zaman güvenmeyeceğini biliyorsun."],
    ["Hangi aracın hangi işe iyi olduğunu bilmiyorsun.", "Hangi işte hangi aracı, ücretsiz mi ücretli mi kullanacağını gösteren bir tablon var."],
  ] });

const fit = L.fitSection({ num: n(2, "Kimin için"),
  yes: ["Masa başı iş yapıyorsun: e-posta, rapor, teklif, tablo, sunum.", "İşletme sahibisin ve ekibine yapay zekâyı nasıl kullandıracağını bilmek istiyorsun.", "ChatGPT'yi denedin ama “bu kadar mı?” dedin.", "Teknik bilgin yok ve olması da gerekmiyor.", "Haftada 3-4 saat ayırabilirsin."],
  no: ["Yapay zekâ modellerinin nasıl eğitildiğini ve matematiğini öğrenmek istiyorsan.", `Kod yazdırıp yazılım geliştirmek istiyorsan. Bunun için <a href="/egitim/ai-ile-yazilim-gelistirme/">Claude Code programı</a> var.`, "Hazır “1000 prompt” listesi arıyorsan. Kopyala-yapıştır listeler çalışmaz; kendi işine göre yazmayı öğretiyorum.", "Gizlilik kurallarını düşünmeden her veriyi yüklemek istiyorsan. İlk konuştuğumuz şey neyin paylaşılmayacağı."] });

const build = L.buildSection({ num: n(3, "Çıktılar"), title: "4 hafta sonunda masanda ne olacak?", sub: "Kendi işin için kurulmuş bir yapay zekâ çalışma düzeni.",
  text: `<p>Programın ilk gününde senden tekrar eden beş işini yazmanı istiyorum: haftalık rapor, müşteri e-postaları, teklif, toplantı notu, ne varsa. Dört hafta boyunca bu işleri tek tek yapay zekâya devrediyoruz ve her birinin önceki ve sonraki süresini not ediyorsun.</p><p>Sonunda elinde genel bir “ChatGPT kullanmayı öğrendim” hissi değil; kendi işine göre yazılmış prompt'lar, kurulmuş asistanlar ve süresini ölçtüğün iş akışları oluyor. Ekip paketi alan işletmelerde aynı düzeni ekibin tamamına yayıyoruz.</p>`,
  file: "masaustu/yapay-zeka · teslim listesi",
  items: [["Kişisel prompt kütüphanesi", "Kendi işine göre yazılmış en az 25 prompt"], ["Araç karar tablosu", "Hangi iş, hangi araç, ücretsiz mi ücretli mi"], ["3 hazır asistan", "Custom GPT, Claude Projesi ya da Gemini Gem"], ["Excel ve rapor kalıpları", "Formül, pivot, grafik yazdırma şablonları"], ["Sunum iş akışı", "Taslaktan slayta, görselleriyle"], ["Doğrulama kontrol listesi", "Uydurma bilgiyi yakalamak için 6 soru"], ["Veri gizliliği kuralları", "Neyi paylaşırsın, neyi asla"]] });

const week = L.weekSection({ num: n(5, "Format"), sub: "4 hafta, her hafta aynı ritim. İş saatlerinin dışında, akşam bir saatlik canlı oturumla.",
  days: [["Pazartesi", "Kayıt dersleri açılır", "Haftanın modülleri 11-18 dakikalık parçalar hâlinde. Öğle arasında bile izlenebilir."], ["Perşembe 20:30", "Canlı ders", "90 dakika. Katılımcıların gerçek işlerinden örneklerle ekranda birlikte çalışıyoruz."], ["Cumartesi", "Ödev", "O hafta devrettiğin iş: önceki ve sonraki süresiyle gruba yazarsın."], ["Pazar", "Geri bildirim", "Prompt'larına ve iş akışına somut düzeltme önerileri."]],
  incl: [["Canlı dersler", "4 hafta, haftada 1 canlı ders (Google Meet). Kaçırırsan kaydını izlersin."], ["Kayıtlar", "Tüm kayıtlara en az 12 ay erişim. Araçlar değiştikçe dersler güncellenir."], ["Topluluk", "Dönem grubu: prompt paylaş, başkalarının iş akışlarından fikir al."], ["Gereksinim", "Bilgisayar ve internet. Ücretsiz planlarla başlanabilir; ücretli plan şart değil."], ["Şablonlar", "Prompt kütüphanesi şablonu, araç karar tablosu, doğrulama listesi."], ["Belge", "Dijital katılım belgesi. Resmî ya da akredite değildir."]] });

const inst = L.instructor({ num: n(6, "Eğitmen"),
  lead: "Yazılımcıyım ve gün boyu yapay zekâyla çalışıyorum: kod, rapor, e-posta, araştırma, içerik. Kısa videolarımda anlattığım araçları önce kendi işimde deniyorum; işe yaramayanı anlatmıyorum.",
  body: "<p>Bu programı teknik olmayan insanlar için yazdım. Senin işinden örneklerle, ekranımı paylaşarak gösteriyorum ve aynı şeyi senin yapmanı istiyorum. Amaç yapay zekâ uzmanı olmak değil; pazartesi sabahı masana oturduğunda işi daha kısa sürede bitirmek.</p>" });

const prose = L.proseSection({ num: n(10, "Rehber"), title: "İşe yarayan prompt nasıl yazılır?", html: `
      <p>Yapay zekâdan aldığın cevabın kalitesi, büyük ölçüde ona verdiğin bilginin kalitesine bağlı. “Bana bir e-posta yaz” ile “Geciken ödeme için, ilişkiyi bozmadan, iki paragraflık, net bir tarih isteyen bir e-posta yaz” arasındaki fark, cevaba doğrudan yansır. Programda kullandığımız çerçeve beş parçadan oluşuyor.</p>
      <h3>Beş parça: rol, bağlam, görev, format, sınır</h3>
      <ul>
        <li><b>Rol:</b> Kimin gözüyle bakmasını istiyorsun? “Deneyimli bir muhasebe asistanı”, “titiz bir editör”.</li>
        <li><b>Bağlam:</b> Elindeki bilgi ne? Dosya, hedef kitle, şirketin durumu, önceki yazışma.</li>
        <li><b>Görev:</b> Tam olarak ne yapılacak? Tek bir fiil seç: özetle, karşılaştır, sınıflandır, taslak yaz.</li>
        <li><b>Format:</b> Sonuç nasıl görünecek? Madde sayısı, tablo, uzunluk, ton.</li>
        <li><b>Sınır:</b> Ne yapmamalı? “Emin olmadığını uydurma”, “rakam ekleme”, “resmî dil kullan”.</li>
      </ul>
      <p>Her prompt'ta beşine de gerek yok. Ama cevap beklediğin gibi gelmediğinde eksik parçayı bulmak için bu listeye bakmak, sohbeti baştan yazmaktan hızlıdır.</p>
      <h3>İşe göre prompt'ta mutlaka olması gerekenler</h3>
      <table class="need">
        <tr><th>İş</th><th>Prompt'ta mutlaka olsun</th></tr>
        <tr><td>E-posta yanıtı</td><td>Alıcı kim, ton ne, karşı taraftan istenen sonuç ne</td></tr>
        <tr><td>Rapor özeti</td><td>Kim okuyacak, kaç madde, hangi kararlar öne çıksın</td></tr>
        <tr><td>Excel formülü</td><td>Sütun adları, örnek bir satır, Excel'in dili (Türkçe/İngilizce)</td></tr>
        <tr><td>Araştırma</td><td>Kaynak isteği, tarih aralığı, bilmiyorsa “bilmiyorum” demesi</td></tr>
        <tr><td>Sunum</td><td>Hedef kitle, süre, slayt sayısı, tek cümlelik ana mesaj</td></tr>
      </table>
      <h3>Cevap kötü gelirse: üç hamle</h3>
      <p>Önce eksik bağlamı ekle. Olmadıysa iyi bir örnek göster (“şuna benzer olsun”). Hâlâ olmadıysa ona soru sordur: “Bu işi iyi yapabilmen için benden hangi bilgilere ihtiyacın var?” Çoğu zaman üçüncü hamlede istediğin sonuca gelirsin.</p>
      <p>Kısa ipuçlarını <a href="https://www.instagram.com/labfaruk" target="_blank" rel="noopener">Instagram'da @labfaruk</a> hesabında ücretsiz paylaşıyorum. Yapay zekâyla kod yazdırmak istersen <a href="/egitim/ai-ile-yazilim-gelistirme/">Claude Code programına</a>, içerik üretimini otomatiğe bağlamak istersen <a href="/egitim/ai-icerik-otomasyonu/">AI içerik otomasyonuna</a> bak. Tarayıcıda çalışan <a href="/hesap-makinesi/">ücretsiz araçlar</a> da işine yarayabilir.</p>` });

const crumbs = [["Ana sayfa", "/"], ["Eğitimler", "/egitim/"], ["Yapay Zekâ ile Verimlilik", P]];
const desc = "Yapay zekâ eğitimi: ChatGPT, Claude ve Gemini ile prompt yazımı, belge, Excel, sunum ve araştırma. Profesyoneller ve işletmeler için 4 hafta, canlı ders.";
const html = L.head({
  title: "Yapay Zekâ Eğitimi: ChatGPT, Claude ve Gemini ile Verimlilik", desc, path: P,
  og: { slug: "egitim-yapay-zeka", title: "Yapay Zekâ ile Verimlilik Eğitimi — 4 hafta", desc: "ChatGPT, Claude ve Gemini'yi sohbet için değil iş için kullan: e-posta, rapor, Excel, sunum ve araştırma." },
  jsonld: [L.courseLd({ name: COURSE, desc, path: P, teaches: ["Prompt yazımı", "ChatGPT, Claude ve Gemini kullanımı", "Yapay zekâ ile belge, e-posta ve rapor", "Yapay zekâ ile Excel ve veri analizi", "Sunum ve görsel üretimi", "Araştırma ve bilgi doğrulama", "Kişisel yapay zekâ asistanı kurma"], level: "Beginner", prereq: "Bilgisayar ve internet. Teknik bilgi gerekmez.", weeks: 4, liveHours: 6, mins: cur.mins, tiers }), L.crumbsLd(crumbs), L.faqLd(faq)],
  style,
}) + `<main id="main" class="edu pg-ai">
${L.heroSection({ crumbs, eyebrow: "Eğitim · 4 hafta · kayıt ya da canlı", kicker: "Yapay zekâ eğitimi", h1: 'Yapay zekâyı sohbet için değil, <span class="hl">iş için</span> kullan.',
  lead: "ChatGPT, Claude ve Gemini'yi açıp ne yazacağını bilmemek en yaygın sorun. 4 haftada her gün tekrar ettiğin işleri (e-posta, rapor, Excel, sunum, araştırma) yapay zekâya nasıl devredeceğini, kendi işin üzerinden çalışarak öğreniyorsun.",
  facts: [["Süre", "4 hafta"], ["Kayıt paketi", `${cur.lessons} ders · 2.900 TL`], ["Canlı dönem", "+4 canlı ders · 5.900 TL"], ["Çıktı", "25 prompt, 3 asistan"]],
  ctaMsg: `Merhaba Ömer, ${COURSE} için ön kayıt / bilgi almak istiyorum.`, mailSubj: `${COURSE} hakkında`, visual })}
${shift}
${fit}
${build}
${cur.html}
${week}
${inst}
${L.pricing({ course: COURSE, tiers, num: n(7, "Fiyat"), sub: "Bireysel iki paket aynı müfredatı içerir. Ekip paketi, işletmeler için şirkete özel oturum ekler.", note: "Fiyatlar Türk lirasıdır; kişisel ya da şirket adına fatura kesilir. Ödeme havale/EFT ya da kredi kartıyla, taksit seçeneği ön kayıt görüşmesinde netleşir. İlk dönem fiyatı programın ilk kez açılmasından kaynaklanıyor; ikinci dönemden itibaren kartlarda yazan fiyat uygulanır. 5 kişiden büyük ekipler için WhatsApp'tan teklif iste." })}
${L.guarantee()}
${L.prereg({ course: COURSE, tiers, levels: ["Hiç kullanmadım", "Ara sıra kullanıyorum", "Her gün kullanıyorum"], goalPh: "Ör. Haftalık raporu yarım saatte bitirmek, ekibime yapay zekâ kullandırmak, Excel işini hızlandırmak...", num: n(8, "Ön kayıt") })}
${L.socialStrip("Her gün bir yapay zekâ ipucu, ücretsiz bir site ya da kısa bir taktik paylaşıyorum. Kaydet, sonra dene. Programdaki yaklaşımı merak ediyorsan önce oradan başla; işine yarıyorsa burada derinleşiriz.", n(9, "Ücretsiz"))}
${prose}
${L.faqHtml(faq, "sss", "Sık sorulan sorular", n(11, "SSS"))}
${L.others("ai")}
</main>
${L.sticky({ name: "Yapay Zekâ ile Verimlilik", from: 2900, live: 5900, course: COURSE })}
` + L.foot();

L.write("egitim/yapay-zeka-egitimi/index.html", html);
