// Merkez uzak paneli — statik kabuk (omerfarukermis.com/merkez). İçinde veri yok: şifreyle köprüye (Apps Script) girilir,
// içerik kartları köprünün Drive "Merkez" klasöründeki durum.json dosyasından okunur, komutlar köprüde sıraya girer, Merkez işler.
// Birim = içerik (parçalar + platform durumları). Bölümler: Yapılacak · Onay · Depo (yayına hazır) · Kurgu. Geçmiş yok.
// Medya Drive bağlantılarıyla gösterilir (video: Drive önizleme iframe, görsel: Drive küçük resmi).
import { markaLogo, markaAnahtar } from "./marka.js"; // marka rengi + resmî logo (Merkez public/marka.js ile aynı dosya)

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const say = (n) => (n ?? 0).toLocaleString("tr-TR");
const LS = {
  al: (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch { return v; } },
  yaz: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  sil: (k) => localStorage.removeItem(k),
};

// ---------- ikonlar (24px, çizgi) ----------
const P = {
  video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10.5 9.2 4.5 2.8-4.5 2.8z" fill="currentColor"/>',
  shorts: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor"/>',
  uzun: '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor"/>',
  foto: '<rect x="3" y="4.5" width="18" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 8.5"/>',
  metin: '<path d="M6 3.5h8l4.5 4.5v12.5H6z"/><path d="M14 3.5V8h4.5M9 12.5h6M9 16h6"/>',
  baslik: '<path d="M5 6h14M12 6v13"/>',
  aciklama: '<path d="M4 6h16M4 10.5h16M4 15h10"/>',
  kapak: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 15h8M8 18h5"/><circle cx="12" cy="9" r="2.5"/>',
  yap: '<path d="M9 6.5h11M9 12h11M9 17.5h11"/><path d="m3.5 6.5 1.3 1.3 2.2-2.6M3.5 12l1.3 1.3 2.2-2.6"/><circle cx="5" cy="17.5" r="1.2"/>',
  onay: '<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16.3 9.5"/>',
  depo: '<path d="M3.5 8.5 12 4l8.5 4.5v9L12 22l-8.5-4.5z"/><path d="m3.5 8.5 8.5 4.5 8.5-4.5M12 13v9"/>',
  kurgu: '<circle cx="6.5" cy="7" r="2.5"/><circle cx="6.5" cy="17" r="2.5"/><path d="M8.6 8.4 20 17M8.6 15.6 20 7"/>',
  sistem: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  sponsor: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.4 1.4 0 0 1 0 2l-6.7 6.7a1.4 1.4 0 0 1-2 0z"/><circle cx="8.3" cy="8.3" r="1.6"/>',
  trend: '<path d="m3.5 16.5 5.5-5.5 4 4 7.5-7.5"/><path d="M15 7.5h5.5V13"/>',
  gonder: '<path d="M4 12 20 4.5 13.5 20l-2.3-6.2z"/><path d="m11.2 13.8 3.8-3.8"/>',
  kapat: '<path d="M6 6l12 12M18 6 6 18"/>',
  evet: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  hayir: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  revize: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
  oynat: '<path d="M8 5v14l11-7z" fill="currentColor"/>',
  saat: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  takvim: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  yarim: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  calis: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  basla: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z" fill="currentColor"/>',
  is: '<rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7"/>',
  soru: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  kumsaat: '<path d="M7 3.5h10M7 20.5h10M8 3.5c0 5 8 5 8 8.5s-8 3.5-8 8.5M16 3.5c0 5-8 5-8 8.5s8 3.5 8 8.5"/>',
  hepsi: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  kanal: '<circle cx="12" cy="12" r="2"/><path d="M7.5 16.5a6.4 6.4 0 0 1 0-9M16.5 7.5a6.4 6.4 0 0 1 0 9"/>',
  gecmis: '<path d="M3.5 12a8.5 8.5 0 1 0 2.5-6"/><path d="M3.5 4v4.5H8M12 8v4.5l3 1.5"/>',
  olcer: '<path d="M4.2 17a8.5 8.5 0 1 1 15.6 0"/><path d="m12 13 3.8-4.3"/><circle cx="12" cy="13" r="1.2"/>',
  dikey: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/>',
  yatay: '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/>',
  kalem: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  baglan: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.1-3.1a4.5 4.5 0 0 0-6.4-6.4L11.5 6"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.1 3.1a4.5 4.5 0 0 0 6.4 6.4l1.6-1.5"/>',
  asagi: '<path d="m6 9 6 6 6-6"/>',
  kilit: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  anahtar: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l2.5 2.5M14.5 8.5 17 11"/>',
  cikis: '<path d="M14 4h4.5a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 1-1.5 1.5H14M10 16l-4-4 4-4M6 12h10"/>',
  yasak: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  goz: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  arsiv: '<rect x="3.5" y="4" width="17" height="4.5" rx="1.2"/><path d="M5 8.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5M10 12.5h4"/>',
  dis: '<path d="M14 4h6v6M20 4l-9 9M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>',
  bekle: '<rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/>',
  sohbet: '<path d="M4.5 5.5h15v10h-9l-4.5 4z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/>',
  atac: '<path d="M20 11.5 12.2 19.3a5 5 0 0 1-7.1-7.1l8.2-8.2a3.4 3.4 0 0 1 4.8 4.8l-8 8a1.7 1.7 0 0 1-2.4-2.4l7.3-7.3"/>',
  mikrofon: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  kamera: '<rect x="2.5" y="6.5" width="13" height="11" rx="2.5"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/>',
  senaryo: '<path d="M6 3.5h12v17H6z"/><path d="M9 8h6M9 11.5h6M9 15h3.5"/>',
  telefon: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  daha: '<circle cx="5.5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="18.5" cy="12" r="1.6" fill="currentColor"/>',
  sira: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="M4 4.5h1.5V8M4 8h3"/><path d="M4 13.5c.3-.9 1-1.4 1.8-1.4.9 0 1.5.6 1.5 1.3 0 1.2-3.3 1.8-3.3 3.6h3.4"/>',
  yukari: '<path d="m6 15 6-6 6 6"/>',
  tutamak: '<circle cx="9" cy="6" r="1.2" fill="currentColor"/><circle cx="15" cy="6" r="1.2" fill="currentColor"/><circle cx="9" cy="12" r="1.2" fill="currentColor"/><circle cx="15" cy="12" r="1.2" fill="currentColor"/><circle cx="9" cy="18" r="1.2" fill="currentColor"/><circle cx="15" cy="18" r="1.2" fill="currentColor"/>',
  dur: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  ekle: '<path d="M12 5v14M5 12h14"/>',
  yayin: '<circle cx="12" cy="12" r="2"/><path d="M7.5 16.5a6.4 6.4 0 0 1 0-9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.6 19.4a10.5 10.5 0 0 1 0-14.8M19.4 4.6a10.5 10.5 0 0 1 0 14.8"/>',
};
// "Aynı ifade 2 kez yazılmasın" (kullanıcı 2026-12-06): boşluk/noktalama/… farkı yok sayılarak biri ötekinin başıysa aynı metindir
const metinNorm = (s) => String(s || "").toLocaleLowerCase("tr").replace(/[\s\p{P}\p{S}]+/gu, "");
const ayniMetin = (a, b) => { const x = metinNorm(a), y = metinNorm(b); return !!x && !!y && (x.startsWith(y) || y.startsWith(x)); };
// İkinci satır yalnız birinciyi tekrar etmiyorsa
const farkli = (ana, ikinci) => (ikinci && !ayniMetin(ana, ikinci) ? ikinci : "");
const ik = (ad, cls = "") => `<svg class="ik ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[ad] || ""}</svg>`;
const TUR_IK = { shorts: "shorts", uzun: "uzun", video: "video", foto: "foto", metin: "metin", senaryo: "senaryo", is: "is", karar: "soru" };

// Platformlar: renk + kısa glif
const PL = {
  youtube: ["#ff3b30", '<rect x="2.5" y="6" width="19" height="12" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor"/>'],
  youtube_shorts: ["#ff3b30", '<rect x="7" y="2.5" width="10" height="19" rx="3"/><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor"/>'],
  youtube_gonderi: ["#ff3b30", '<rect x="3.5" y="4" width="17" height="16" rx="3"/><path d="M7.5 9h9M7.5 13h6"/>'],
  instagram: ["#e1306c", '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".8" fill="currentColor"/>'],
  tiktok: ["#25f4ee", '<path d="M14 3.5v11a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3.5c.4 2.5 2.2 4.2 5 4.5"/>'],
  x: ["#a1a1aa", '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="m8.5 8 7 8M15.5 8l-7 8" stroke-width="2.2"/>'],
  threads: ["#a1a1aa", '<path d="M16.5 10.5c-.6-3-3-4-5-3.6-2.6.5-3.3 3.6-1.6 5 1.5 1.3 5 .8 5.3-2.5.4-4.6-3.5-6-6.4-5.3C5.3 4.9 3.5 8 3.5 12c0 5 3.3 8.5 8.5 8.5 3.4 0 6-1.7 6.7-4.7"/>'],
  linkedin: ["#3e9cf0", '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5v6M8 7.5v.01M11.5 16.5v-6M11.5 13c0-1.5 1-2.5 2.5-2.5s2 1 2 2.5v3.5"/>'],
  facebook: ["#3e7cf0", '<path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .4-1.7 1.8-1.7H18V2.8c-.5-.1-1.6-.3-2.8-.3-2.8 0-4.5 1.6-4.5 4.6v2.4H7.5V13h3.2v8"/>'],
};
// Simge nötr renkte (kapaklarla yarışmaz); durum rengi yanındaki rozette.
const pik = (p) => `<svg class="ik pl" viewBox="0 0 24 24" aria-hidden="true">${(PL[p] || ["", P.kanal])[1]}</svg>`;
const PL_AD = { youtube: "YouTube", youtube_shorts: "Shorts", youtube_gonderi: "YT gönderi", instagram: "Instagram", tiktok: "TikTok", x: "X", threads: "Threads", linkedin: "LinkedIn", facebook: "Facebook" };
const plAd = (p) => PL_AD[p] || p;
const TUR_AD = { shorts: "Shorts", uzun: "Uzun video", video: "Video", foto: "Foto", metin: "Metin", senaryo: "Senaryo", is: "İş", karar: "Karar" };
const KANAL_KISA = { omer: "Ömer", veda: "Veda", panora: "Panora", silah: "Silah", hayvan: "Hayvan" };

// ---------- köprü bağdaştırıcısı ----------
// Köprü = kullanıcının Google Apps Script web uygulaması (…/exec). Adres gizli değil; şifre olmadan hiçbir şey dönmez.
const KOPRU = "https://script.google.com/macros/s/AKfycbw-pr7kUligIgx0uZ_-VHqSaMe9CoIGfuqYCNUHgXUsZQNZlTLCE27JN4hxR0vzjTJY/exec";
// Yerel testte (127.0.0.1) ?kopru=<adres> ile taklit köprü kullanılır; yayındaki sitede adres değiştirilemez.
function kopruAdresi() {
  const q = new URLSearchParams(location.search).get("kopru");
  if (q && /^(127\.0\.0\.1|localhost)$/.test(location.hostname)) return q;
  return KOPRU;
}
const oturum = {
  al: () => { const o = LS.al("mz-oturum", null); return o && o.bitis > Date.now() ? o : null; },
  yaz: (o) => LS.yaz("mz-oturum", { belirtec: o.belirtec, bitis: o.bitis }),
  sil: () => LS.sil("mz-oturum"),
};
function kopruDepo(url) {
  const cagir = async (islem, govde = {}) => {
    // text/plain: ön kontrol olmadan gider; Apps Script'in 302 → googleusercontent yönlendirmesini fetch izler.
    const r = await fetch(url, { method: "POST", headers: { "content-type": "text/plain;charset=utf-8" }, body: JSON.stringify({ islem, belirtec: oturum.al()?.belirtec, ...govde }), redirect: "follow", cache: "no-store" });
    const j = await r.json().catch(() => ({ ok: false, hata: "HTTP " + r.status }));
    if (!j.ok) {
      if (j.hata === "oturum") { oturum.sil(); girisEkrani(); }
      throw new Error(j.hata || "köprü");
    }
    return j;
  };
  let medya = { video: "", gorsel: "" };
  return {
    cagir,
    durum: async () => { const j = await cagir("durum"); if (j.medya) medya = j.medya; return j; },
    oku: async (ad) => (await cagir("oku", { ad })).icerik,
    metin: async (id) => (await cagir("metin", { id })).icerik,
    komut: async (k) => (await cagir("komut", { komut: k })).id,
    komutDurum: (idler) => cagir("komut_durum", { idler }),
    videoUrl: (id) => medya.video.replace("{id}", encodeURIComponent(id)),
    gorselUrl: (id) => medya.gorsel.replace("{id}", encodeURIComponent(id)),
    // Doğrudan akış (yerel <video> için): köprü verirse onu, yoksa Drive'ın indirme bağlantısı (dosyalar "bağlantıya sahip
    // olan herkes" paylaşımlı). Oynamazsa oynatıcı Drive önizlemesine (iframe) düşer.
    // Doğrudan akış yalnız köprü medya.akis verirse (Drive API + DRIVE_ANAHTAR); drive.usercontent başka sitede oynamaz (CORP same-site)
    akisUrl: (id) => (medya.akis || "").replace("{id}", encodeURIComponent(id)),
  };
}
let depo = null;

// ---------- durum ----------
const S = {
  shVar: {},
  sekme: (location.hash.slice(1) || "onay").split("?")[0],
  durum: null,
  sonGorulme: 0,
  parca: {},
  yerel: LS.al("mz-yerel", {}), // gönderilen kararların iyimser görüntüsü: içerik → karar (yeni durum gelene kadar)
  komutlar: LS.al("mz-komut", []),
  filtre: LS.al("mz-filtre", {}),
  kanal: LS.al("mz-kanal", ""),
  istendi: {},
  sinir: 60,
  calis: LS.al("mz-calis", null), // "Çalış" anahtarı {d, z} (köprüden)
  cikan: {}, // panelden kayıttan çıkarılan kurgu tarzları (Merkez işleyene kadar gizli)
  kurguRv: {}, // gönderilen kurgu revizeleri (iyimser)
  plSec: {}, // Şimdi paylaş seçimi: içerik → { platform: false } (varsayılan hepsi seçili)
};
const SEKMELER = [["sohbet", "Sohbet"], ["yap", "Yapılacak"], ["sira", "Sıra"], ["onay", "Onay"], ["depo", "Depo"], ["kurgu", "Kurgu"], ["sponsor", "Sponsorluk"], ["sistem", "Sistem"]];
// Kanal seçicisi ve sayı rozeti olmayan bölümler (kendi galerileri var)
const KANALSIZ = ["kurgu", "sohbet", "sponsor", "sistem"];
const kart = (id) => (S.durum?.icerik || []).find((x) => x.id === id);

function kanal(k) {
  return S.durum?.kanallar?.[k] || { ad: k || "?", renk: "#71717a" };
}
const kanalKisa = (k) => KANAL_KISA[k] || String(kanal(k).ad || k || "?").trim().split(/\s+/)[0];
// Kanal = renkli nokta + kısa ad (tek harf rozeti yerine; renk kodu ezberlenmez)
const rozet = (k) => { const x = kanal(k); return `<span class="kn" style="--r:${esc(x.renk)}" title="${esc(x.ad)}"><i></i>${esc(kanalKisa(k))}</span>`; };
const zaman = (iso) => {
  if (!iso) return "";
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "şimdi";
  if (s < 3600) return Math.floor(s / 60) + " dk";
  if (s < 86400) return Math.floor(s / 3600) + " sa";
  return Math.floor(s / 86400) + " g";
};
const gunAy = (t) => {
  if (!t) return "";
  const d = new Date(t.slice(0, 10) + "T12:00");
  return isNaN(d) ? t : d.toLocaleDateString("tr-TR", { day: "numeric", month: "short" }) + (t.length > 10 ? " " + t.slice(11, 16) : "");
};

// ---------- yükleme ----------
async function yukle() {
  try {
    const j = await depo.durum();
    S.sonGorulme = j.son_gorulme || S.sonGorulme;
    calisAl(j);
    if (j.durum && j.durum.zaman !== S.durum?.zaman) {
      const once = S.durum;
      S.durum = j.durum;
      // Yeni durum: kararı Merkez'e işlenmiş içeriklerin iyimser görüntüsü düşer
      // (başlık seçimi Merkez'e ulaşana kadar — en çok 3 dk — kalır: kart başlığı geri zıplamasın)
      if (once) { S.yerel = Object.fromEntries(Object.entries(S.yerel).filter(([k, v]) => yerelKalsin(k, v))); LS.yaz("mz-yerel", S.yerel); S.kurguRv = {}; for (const id of Object.keys(S.cikan)) if (!kurguBul(id) || Date.now() - S.cikan[id] > 864e5) delete S.cikan[id]; }
    }
    S.hata = "";
  } catch (e) {
    S.hata = e.message;
  }
  ciz();
}
const acik = () => S.sonGorulme && Date.now() - S.sonGorulme < 120e3;

// ---------- "Çalış" anahtarı ----------
// Açık: panelden gelen onay / revize / not / iş Merkez'de ajanı başlatır. Kapalı (Beklet): hepsi kaydedilir, ajan başlamaz;
// açılınca birikenler işlenir. Bilgisayarın açık olmasından bağımsız: değer köprüde durur. Eski köprüde alan yok → Merkez'in değeri.
function calisAl(j) {
  if (!("calis" in j)) return;
  S.kopruCalis = true;
  if (j.calis && (!S.calis || Number(j.calis.z) >= Number(S.calis.z || 0))) { S.calis = j.calis; LS.yaz("mz-calis", S.calis); }
}
const calisD = () => (S.calis ? S.calis.d !== false : S.durum?.calis ? S.durum.calis.d !== false : true);
const BEK_TUR = ["karar", "not", "metin", "calis", "plan", "platform-ekle"];
// Kayıt alınmış ama anahtarı bekleyen iş: Merkez'in saydıkları + Merkez'e henüz ulaşmamış komutlar
const bekleyenSay = () => (calisD() ? 0 : (S.durum?.calis?.bk || 0) + S.komutlar.filter((k) => !k.sonuc && BEK_TUR.includes(k.tur)).length + (S.bek || []).filter((b) => BEK_TUR.includes(b.tur)).length);
const bekliyorMu = (x) => !!x.bk || (!calisD() && (!!S.yerel[x.id] || S.komutlar.some((k) => k.ic === x.id && !k.sonuc) || (S.bek || []).some((b) => b.govde?.icerik === x.id)));
function calisHtml() {
  const a = calisD();
  const n = bekleyenSay();
  const ipucu = a ? "Çalış açık: iş sırası baştan akar. Dokun: beklet" : `Bekletiliyor: işler sıraya kaydedilir, ajan başlamaz${n ? ` (${n} iş sırada)` : ""}. Dokun: çalıştır`;
  return `<button class="calis-sw ${a ? "acik" : "kapali"}" data-e="calis" role="switch" aria-checked="${a}" title="${ipucu}" aria-label="${a ? "Çalış açık" : "Bekletiliyor"}">${ik(a ? "basla" : "bekle", "sw-ik")}<span class="sw-ad">${a ? "Çalış" : "Beklet"}</span>${n ? `<b class="sw-say">${n > 99 ? "99+" : n}</b>` : ""}<span class="sw" aria-hidden="true"><i></i></span></button>`;
}
function calisCiz() {
  const h = calisHtml();
  for (const el of $$("[data-calis]")) if (el.dataset.son !== h) { el.innerHTML = h; el.dataset.son = h; }
}
async function calisDegistir() {
  const yeni = !calisD();
  const once = S.calis;
  S.calis = { d: yeni, z: Date.now() }; // iyimser
  calisCiz();
  try {
    const j = await depo.cagir("calis_yaz", { calis: yeni });
    if (j.calis) { S.calis = j.calis; LS.yaz("mz-calis", S.calis); }
    tost(yeni ? ik("basla") + "Çalışıyor" : ik("bekle") + "Bekletiliyor");
  } catch (e) {
    S.calis = once;
    tost(ik("hayir") + "Değişmedi", true, e.message === "islem" ? "Köprü güncellemesi gerekiyor" : e.message);
  }
  ciz();
}

// Küçük kapaklar: k-<ilk hane>.json parçaları (durum.parca → sürüm)
const parcaYukleniyor = {};
async function kapak(key) {
  if (!key) return "";
  const c = key[0];
  const v = S.durum?.parca?.[c];
  if (!v) return "";
  if (S.parca[c]?.v !== v) {
    const once = LS.al(`mz-parca:${c}`, null); // telefonda tekrar indirmemek için yerelde tutulur
    if (once?.v === v) S.parca[c] = once;
    else {
      parcaYukleniyor[c] ||= depo.oku(`k-${c}.json`).then((s) => {
        S.parca[c] = { v, j: JSON.parse(s || "{}") };
        LS.yaz(`mz-parca:${c}`, S.parca[c]);
        delete parcaYukleniyor[c];
      }).catch(() => delete parcaYukleniyor[c]);
      await parcaYukleniyor[c];
    }
  }
  const b = S.parca[c]?.j?.[key];
  return b ? "data:image/jpeg;base64," + b : "";
}
const gozlem = new IntersectionObserver((ler) => {
  for (const g of ler) {
    if (!g.isIntersecting) continue;
    const el = g.target;
    gozlem.unobserve(el);
    kapak(el.dataset.k).then((u) => {
      // Parça henüz gelmediyse (köprü yavaş/kapalı) birkaç kez yeniden dene; yoksa kapak boş kalıyordu
      if (!u) { const n = +(el.dataset.dene || 0); if (n < 4 && el.isConnected) { el.dataset.dene = n + 1; setTimeout(() => el.isConnected && gozlem.observe(el), 6000 * (n + 1)); } return; }
      el.style.backgroundImage = `url("${u}")`;
      el.classList.add("dolu");
      const oy = el.closest(".oynatici");
      if (oy && !oy.dataset.oran) { const im = new Image(); im.onload = () => im.naturalWidth && oy.style.setProperty("--oran", im.naturalWidth / im.naturalHeight); im.src = u; }
    });
  }
}, { rootMargin: "300px" });
function kapaklariBagla(kok = document) {
  for (const el of $$(".kp[data-k]:not(.dolu)", kok)) gozlem.observe(el);
}
const kp = (m, tur = "video", ek = "") => `<div class="kp ${ek}" ${m ? `data-k="${esc(m)}"` : ""}><span class="kp-ik">${ik(TUR_IK[tur] || "video")}</span></div>`;

// ---------- komutlar ----------
// Tek dokunuş + Geri al (kullanıcı 2026-12-06: "emin misiniz sorusunu sistemde sürekli sorma, onun yerine her işlemde geri al /
// geri çek seçeneği olsun; benim hızlı seçimimi engelleme"): işlem hemen (iyimser) görünür; komut GERI_MS panelde bekler — bu
// sürede "Geri al" onu hiç göndermez. Sonra köprüye gider (geliş sırasıyla); gittikten sonra "Geri çek" Merkez'e
// {tur: "geri", hedef: kid} yollar, Merkez komuttan önceki kaydı aynen geri yazar. İyimser izler işlem kaydında (iz) durur.
const GERI_MS = 8000;
const GERI_TUR = ["esas", "yonlendirme-one", "kademe", "karar", "plan", "platform-ekle", "simdi", "baslik-sec", "sira-tasi", "sira-calistir", "sira-cikar", "sira-durdur", "durdur", "devam", "istemiyorum", "istemiyorum-geri", "kurgu-cikar", "kurgu-geri", "kurgu-revize", "not"];
S.bek = LS.al("mz-bek", []); // gönderilmeyi bekleyen: {lid, tur, govde, ozet, gz}
S.islem = LS.al("mz-islem", []); // son işlemler: {lid, kid?, tur, ad, ic, iz: {yerel[], cikan, kurguRv, sira}, z, geri?}
const lidYeni = () => "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function islemYaz() {
  S.islem = S.islem.slice(0, 60);
  LS.yaz("mz-bek", S.bek);
  LS.yaz("mz-islem", S.islem);
}
function komut(tur, govde, ozet, o = {}) {
  if (o.hemen || !GERI_TUR.includes(tur)) return gonder(tur, govde, ozet);
  const lid = lidYeni();
  S.bek.push({ lid, tur, govde, ozet: String(ozet || "").slice(0, 140), gz: Date.now() + GERI_MS });
  S.islem.unshift({ lid, tur, ad: String(o.ad || ozet || tur).slice(0, 140), ic: govde.icerik || undefined, iz: {}, z: Date.now() });
  islemYaz();
  bekZamanla();
  komutCipCiz();
  return lid;
}
let bekZ = null;
let bekHata = 0;
function bekZamanla(ms) {
  clearTimeout(bekZ);
  if (!S.bek.length) return;
  const t = ms ?? Math.max(150, Math.min(...S.bek.map((b) => b.gz)) - Date.now());
  bekZ = setTimeout(() => bekGonder(), t);
}
let bekSuruyor = false;
async function bekGonder(hepsi = false) {
  if (bekSuruyor || !depo) return;
  bekSuruyor = true;
  let hata = false;
  try {
    for (const b of [...S.bek].sort((x, y) => x.gz - y.gz)) {
      if (!hepsi && b.gz > Date.now()) break;
      b.ucusta = true;
      try {
        const kid = await gonder(b.tur, b.govde, b.ozet);
        S.bek = S.bek.filter((x) => x.lid !== b.lid);
        const i = S.islem.find((x) => x.lid === b.lid);
        if (i) i.kid = kid;
        for (const o of S.siraOps) if (o.lid === b.lid) o.kid = kid;
        LS.yaz("mz-sira-ops", S.siraOps);
        islemYaz();
        // Gönderilirken geri alındıysa: hemen ters komut
        if (b.iptal && i) await gonder("geri", { hedef: kid }, "↺ " + i.ad).catch(() => {});
      } catch {
        b.ucusta = false;
        hata = true;
        break; // bağlantı yok: sıra bozulmasın, sonra yeniden
      }
    }
  } finally {
    bekSuruyor = false;
    bekHata = hata ? Math.min(bekHata + 1, 6) : 0;
    bekZamanla(hata ? 5000 * bekHata : undefined);
  }
}
// Sayfa gizlenince bekleyenler hemen gider (8 sn dolmadan kapatılırsa kaybolmasın; yine Geri çek ile geri alınır)
document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && S.bek.length && bekGonder(true));
addEventListener("pagehide", () => S.bek.length && bekGonder(true));
const islemBul = (lid) => S.islem.find((x) => x.lid === lid);
// Kartın / çekmecenin son geri alınabilir işlemi (24 saat)
const sonIslem = (ic) => S.islem.find((x) => x.ic === ic && !x.geri && Date.now() - x.z < 864e5 && x.tur !== "not");
function izGeri(i) {
  const iz = i.iz || {};
  for (const k of iz.yerel || []) delete S.yerel[k];
  LS.yaz("mz-yerel", S.yerel);
  if (iz.cikan) delete S.cikan[iz.cikan];
  if (iz.kurguRv) delete S.kurguRv[iz.kurguRv];
  S.siraOps = S.siraOps.filter((o) => o.lid !== i.lid);
  LS.yaz("mz-sira-ops", S.siraOps);
}
// Geri al / Geri çek: gönderilmediyse kuyruktan düşer; gittiyse Merkez'e ters komut. Aynı anda verilen işlemler (grup) birlikte.
async function geriAl(lid) {
  const i = islemBul(lid);
  if (!i || i.geri) return;
  const grup = S.islem.filter((x) => x.lid === lid || (i.grup && x.grup === i.grup));
  try {
    for (const g of grup.reverse()) {
      if (g.geri) continue;
      const b = S.bek.find((x) => x.lid === g.lid);
      if (b && !b.ucusta) S.bek = S.bek.filter((x) => x !== b);
      else if (b) b.iptal = true;
      else if (g.kid) await gonder("geri", { hedef: g.kid }, "↺ " + g.ad);
      g.geri = Date.now();
      izGeri(g);
    }
  } catch (e) {
    return tost(ik("hayir") + "Geri alınamadı", true, e.message);
  } finally {
    islemYaz();
  }
  for (const t of $$(`.tost[data-lid="${lid}"]`)) t.remove();
  tost(ik("revize") + "Geri alındı", false, i.ad);
  ciz();
  if (S.acik && !String(S.acik).startsWith("sira:") && kart(S.acik)) icerikAc(S.acik);
}
// İşlem bildirimi: kısa ad + Geri al (GERI_MS + 1 sn). Art arda işlemlerde her biri kendi Geri al'ını tutar (en çok 3 görünür; öncekiler Geçmiş › Geri çek).
function geriTost(lid, html, iz = {}) {
  const i = islemBul(lid);
  if (i) (i.iz = { ...i.iz, ...iz }), islemYaz();
  const kap = $("#tostlar");
  if (!kap) return;
  const eski = $$(".tost.geri-al", kap);
  if (eski.length >= 3) eski[0].remove();
  const t = document.createElement("div");
  t.className = "tost geri-al";
  t.dataset.lid = lid;
  t.innerHTML = `${html}<button class="tost-btn" data-e="geri" data-lid="${esc(lid)}">${ik("revize")}Geri al</button>`;
  kap.append(t);
  setTimeout(() => t.remove(), GERI_MS + 1000);
}
const geriCekBtn = (i, mini = false) => (i ? `<button class="${mini ? "geri-mini" : "geri-cek"}" data-e="geri" data-lid="${esc(i.lid)}" title="Geri çek: ${esc(i.ad)}" aria-label="Geri çek">${ik("revize")}${mini ? "" : "<span>Geri çek</span>"}</button>` : "");
async function gonder(tur, govde, ozet) {
  const id = await depo.komut({ tur, ...govde, zaman: new Date().toISOString() });
  S.komutlar.unshift({ id, tur, ic: govde.icerik || undefined, ozet: String(ozet || "").slice(0, 140), zaman: new Date().toISOString() });
  S.komutlar = S.komutlar.slice(0, 60);
  LS.yaz("mz-komut", S.komutlar);
  komutCipCiz();
  clearTimeout(yoklaZ);
  yoklaZ = setTimeout(sonucYokla, 4000);
  return id;
}
let yoklaZ = null;
async function sonucYokla() {
  clearTimeout(yoklaZ);
  const bek = S.komutlar.filter((k) => !k.sonuc);
  try {
    const j = await depo.komutDurum(bek.slice(0, 40).map((k) => k.id));
    S.sonGorulme = j.son_gorulme || S.sonGorulme;
    calisAl(j);
    let yenile = false;
    for (const k of bek) {
      const s = j.sonuclar?.[k.id];
      if (!s) continue;
      k.sonuc = s.yok ? { ok: false, hata: "kayıp" } : s.sonuc || { ok: true };
      k.islendi = s.islendi;
      k.sz = new Date().toISOString();
      tost(!k.sonuc.ok ? ik("hayir") + "İşlenemedi" : k.sonuc.bekliyor ? ik("kumsaat") + "Kaydedildi · Bekliyor" : ik("evet") + "İşlendi", !k.sonuc.ok, k.sonuc.hata);
      if (!["calis", "metin"].includes(k.tur)) yenile = true;
    }
    LS.yaz("mz-komut", S.komutlar);
    if (yenile) setTimeout(yukle, 2500);
  } catch {}
  ustCiz();
  komutCipCiz();
  yoklaZ = setTimeout(sonucYokla, S.komutlar.some((k) => !k.sonuc) ? 8000 : 20000);
}
function tost(html, hata = false, ipucu = "") {
  const t = document.createElement("div");
  t.className = "tost" + (hata ? " hata" : "");
  t.innerHTML = html + (ipucu ? `<span>${esc(ipucu)}</span>` : "");
  $("#tostlar")?.append(t);
  setTimeout(() => t.remove(), hata ? 6000 : 2200);
}

// ---------- iskelet ----------
// Telefon: üst çubuk (başlık + kanal + geçmiş) · dock (komut + sekme çubuğu). ≥760 px: sol menü (bölümler, kanallar, toplam, geçmiş, bağlantı, çıkış).
function iskelet() {
  $("#uyg").innerHTML = `
  <aside class="yan" aria-label="Menü">
    <div class="yan-marka"><span class="marka">ÖF</span>Merkez</div>
    <div class="calis-yer" data-calis></div>
    <nav class="gez" data-nav aria-label="Bölümler"></nav>
    <div class="yan-ayrac"></div>
    <div class="kanallar-yan" id="kanallar" role="group" aria-label="Kanal"></div>
    <button class="stok" data-e="sayac" id="stok" title="Kanal başına toplam"></button>
    <div class="yan-alt">
      <button class="yan-btn kul" data-e="kullanim" data-kul></button>
      <div class="hs-yan" data-hs hidden></div>
      <button class="yan-btn" data-e="gecmis">${ik("gecmis")}<span>Geçmiş</span><i class="say-rozet komut-say"></i></button>
      <span id="nabiz" class="baglanti"></span>
      <button class="yan-btn" data-e="cikis">${ik("cikis")}<span>Çıkış</span></button>
    </div>
  </aside>
  <header class="ust">
    <span class="marka" title="Merkez">ÖF<i id="nabiz-nokta"></i></span>
    <h1 id="baslik"></h1>
    <span class="calis-yer" data-calis></span>
    <button class="kul" data-e="kullanim" data-kul></button>
    <button class="kanal-btn" data-e="sayac" id="kanal-btn" aria-label="Kanal seç"></button>
    <button class="ib" data-e="gecmis" title="Geçmiş" aria-label="Geçmiş">${ik("gecmis")}<i class="say-rozet komut-say"></i></button>
  </header>
  <main class="ana"><div id="sayfa"></div></main>
  <div class="dock" id="dock">
    <form class="komut" id="komut-form" autocomplete="off">
      <div class="ek-satir" id="ek-satir" hidden></div>
      <div class="komut-kutu">
        <button type="button" class="ek-btn" data-e="foto-sec" title="Fotoğraf" aria-label="Fotoğraf ekle">${ik("atac")}</button>
        <textarea id="komut" rows="1" placeholder="Merkez'e yaz" enterkeyhint="send" aria-label="Merkez'e yaz"></textarea>
        <button type="button" class="ek-btn" data-e="ses-bas" title="Ses kaydı" aria-label="Ses kaydı">${ik("mikrofon")}</button>
        <button class="gonder" title="Gönder" aria-label="Gönder">${ik("gonder")}</button>
      </div>
      <div class="kayit" id="kayit" hidden></div>
      <input type="file" id="foto-girdi" accept="image/*" multiple hidden>
    </form>
    <nav class="alt-gez" data-nav aria-label="Bölümler"></nav>
  </div>
  <div id="perde" class="perde"></div>
  <aside id="cekmece" class="cekmece" aria-hidden="true" role="dialog" aria-modal="true"></aside>
  <div id="tostlar" role="status" aria-live="polite"></div>`;
  // İçerik dock'un altında kalmasın: dock yüksekliği (komut kutusu büyüdükçe) değişkene yazılır
  const dock = $("#dock");
  new ResizeObserver(() => document.documentElement.style.setProperty("--dock", dock.offsetHeight + "px")).observe(dock);
  // Sohbet akışı üst çubuğun hemen altından başlar
  const ust = $("header.ust");
  // offsetTop + offsetHeight: klavyede başlığa verilen translate (html.vv) ölçüye girmesin
  new ResizeObserver(() => document.documentElement.style.setProperty("--ust", Math.round(ust.offsetTop + ust.offsetHeight) + "px")).observe(ust);
  const ta = $("#komut");
  ta.value = LS.al("mz-taslak", "");
  boyutla(ta);
  ta.addEventListener("input", () => { LS.yaz("mz-taslak", ta.value); boyutla(ta); });
  ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !matchMedia("(pointer:coarse)").matches) { e.preventDefault(); $("#komut-form").requestSubmit(); } });
  // Yazı kutusu her bölümde; dokununca Sohbet'e geçer (kullanıcı 2026-12-05: "direkt bir chat ekranı görülmeli")
  const sohbeteGec = () => { if (S.sekme !== "sohbet") location.hash = "#sohbet"; };
  ta.addEventListener("focus", sohbeteGec);
  ta.addEventListener("pointerdown", sohbeteGec);
  ta.addEventListener("click", sohbeteGec);
  $("#foto-girdi").addEventListener("change", (e) => fotoEkle(e.target.files).finally(() => (e.target.value = "")));
  $("#komut-form").addEventListener("submit", (e) => { e.preventDefault(); mesajGonder(); });
  klavyeIzle();
}
const boyutla = (ta) => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 160) + "px"; };

const bolumdekiler = (bl) => (S.durum?.icerik || []).filter((x) => x.bl === bl && !gizli(x));
// Kararı verilmiş içerik Onay'dan hemen düşer (kullanıcı 2026-12-06: "1 tane video onayladım ve 416'dan 407'ye düştü … gerçekten
// kaç taneyse o yazılmalı"): 1 karar = sayı tam 1 azalır, Geri al = 1 artar. Revize kararı Onay'da "Revize" etiketiyle kalır.
const gizli = (x) => ["asla", "ist"].includes(S.yerel[x.id]) || (x.bl === "onay" && S.yerel[x.id] === "onay");
// Yeni durum geldiğinde iyimser görüntü, Merkez işleyene kadar (en çok 3 dk) korunur: sayı / başlık geri zıplamasın
const yeniIslem = (id) => S.islem.some((i) => i.ic === id && !i.geri && Date.now() - i.z < 180e3);
function yerelKalsin(k, v) {
  if (k.endsWith("|b")) return Date.now() - (v?.z || 0) < 180e3 && kart(k.slice(0, -2))?.bsec !== v.b;
  if (k.includes("|") || !yeniIslem(k)) return false;
  const x = kart(k);
  if (["onay", "asla", "ist"].includes(v)) return x?.bl === "onay";
  if (v === "revize") return !!x && !x.r;
  return false;
}
// Bölümdeki öğe sayısı (kanal verilirse yalnız o kanal)
function sekmeSayisi(sek, k = "") {
  if (!S.durum) return 0;
  if (sek === "kurgu") return (S.durum.kurgu || []).length;
  if (sek === "sponsor") return (S.durum.sponsor?.ref || []).length;
  if (sek === "sistem") return 0;
  if (sek === "sira") return siraIsler().filter((x) => x.d === "sirada" && (!k || x.k === k)).length;
  const l = bolumdekiler(sek).filter((x) => !k || x.k === k).length;
  return sek === "yap" ? l + (S.durum.uretim || []).filter((g) => !k || g.u.some((u) => u.k === k)).length : l;
}
const baglantiIpucu = () => S.sonGorulme ? "Merkez son görülme: " + new Date(S.sonGorulme).toLocaleString("tr-TR") : "";
const baglantiIc = () => `<i></i>${acik() ? "Merkez bağlı" : "Merkez kapalı"}${!acik() && S.sonGorulme ? `<small>${zaman(new Date(S.sonGorulme).toISOString())}</small>` : ""}`;
const baglantiHtml = () => `<span class="baglanti ${acik() ? "acik" : "kapali"}" title="${esc(baglantiIpucu())}">${baglantiIc()}</span>`;
const sekmeAdi = () => (SEKMELER.find((s) => s[0] === S.sekme) || ["onay", "Onay"])[1];

// Claude haftalık kullanım (kullanıcı 2026-12-08): Merkez 15 dk'da bir ölçer, durum.cl = { h: %, hr: sıfırlanma ms, s / sr: 5 saatlik
// pencere, z: ölçüm ms }. 1 saatten eski ya da yoksa "—" (tahmin yok). Renk yalnız eşikte (≥80 sarı, ≥95 kırmızı).
const kulVeri = () => { const c = S.durum?.cl; return c && c.z && Date.now() - c.z < 36e5 ? c : null; };
const kulDeger = (c) => (typeof c?.h === "number" ? "%" + c.h : "—");
const kulSaat = (ms, gun) => {
  const d = new Date(ms);
  const sa = d.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
  return gun ? d.toLocaleDateString("tr-TR", { day: "numeric", month: "short", weekday: "short" }) + " " + sa : sa;
};
const kulDetay = (c) => [
  c?.hr ? "Sıfırlanma " + kulSaat(c.hr, true) : "",
  typeof c?.s === "number" ? `5 saat %${c.s}${c.sr ? " · " + kulSaat(c.sr) : ""}` : "",
  c?.z ? "Ölçüm " + kulSaat(c.z) : "",
].filter(Boolean).join(" · ");
function kulCiz() {
  const c = kulVeri();
  const h = c?.h;
  const ipucu = `Claude haftalık ${kulDeger(c)}${c ? "\n" + kulDetay(c).replace(/ · (?=\d+ saat|Ölçüm)/g, "\n") : ""}`;
  for (const el of $$("[data-kul]")) {
    const html = `${ik("olcer")}${el.classList.contains("yan-btn") ? "<span>Claude</span>" : ""}<b>${kulDeger(c)}</b>`;
    if (el.dataset.son !== html) { el.innerHTML = html; el.dataset.son = html; }
    el.title = ipucu;
    el.setAttribute("aria-label", "Claude haftalık kullanım " + kulDeger(c));
    el.classList.toggle("kul-sari", h >= 80 && h < 95);
    el.classList.toggle("kul-kirmizi", h >= 95);
  }
  hsCiz();
}

// Hesap listesi (kullanıcı 2026-12-13: "Telefonda da hesap listesi göster"): durum.hs = [{ a ad, t tür, d durum, y / yr haftalık %
// + sıfırlanma ms, s / sr 5 saat, lb limit bitişi, b / bb kalan kredi, z ölçüm ms }]. Salt okunur; anahtar/e-posta hiç gelmez.
// Telefonda üst çubuktaki Claude %NN dokununca çekmece; geniş ekranda sol menü altında satırlar. Renk yalnız eşikte / sorunlu durumda.
const HS_AD = { hazir: "Hazır", giris: "Giriş gerekli", limit: "Limitte", kapali: "Kapalı", "anahtar-yok": "Anahtar yok", hata: "Hata", bilinmiyor: "—", "kredi-bitti": "Kredi bitti", "ucretli-kapali": "Ücretli kapalı", tavan: "Tavan doldu", desteklenmiyor: "Desteklenmiyor" };
const hsVeri = () => (Array.isArray(S.durum?.hs) ? S.durum.hs : []);
const hsEsik = (v) => (typeof v === "number" ? (v >= 95 ? "hs-kirmizi" : v >= 80 ? "hs-sari" : "") : "");
const hsDurumSinif = (h) => {
  const m = Math.max(typeof h.y === "number" ? h.y : -1, typeof h.s === "number" ? h.s : -1, typeof h.g === "number" && !h.gt ? h.g : -1);
  if (["limit", "hata", "kredi-bitti", "desteklenmiyor"].includes(h.d) || m >= 95) return "kirmizi";
  if (["giris", "anahtar-yok", "tavan"].includes(h.d) || m >= 80) return "sari";
  if (h.d !== "hazir") return "bos";
  return "";
};
const hsKredi = (h) => (typeof h.b === "number" ? (h.bb && h.bb !== "USD" ? h.b + " " + h.bb : "$" + h.b) : "");
const hsYuzde = (v) => (typeof v === "number" ? "%" + v : "—");
// Kısa saat: bugün/24 sa içinde yalnız saat, değilse "17 Ara 09:47"
const hsSaat = (ms) => { const d = new Date(ms); const sa = d.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }); return Math.abs(ms - Date.now()) < 864e5 && d.getDate() === new Date().getDate() ? sa : d.toLocaleDateString("tr-TR", { day: "numeric", month: "short" }) + " " + sa; };
const hsEski = (h) => h.z && Date.now() - h.z > 36e5;
// Sol menü satırı: nokta + ad + haftalık (yoksa kredi / durum) + 5 saat
function hsSatir(h, i) {
  // 2026-12-13: Gemini'nin limiti günlük (g; gt = Merkez sayacından tahmin, "~")
  const ana = typeof h.y === "number" ? `<b class="${hsEsik(h.y)}">${hsYuzde(h.y)}</b>` : typeof h.g === "number" ? `<b class="${hsEsik(h.g)}" title="Günlük">${h.gt ? "~" : ""}${hsYuzde(h.g)}</b>` : hsKredi(h) ? `<b>${esc(hsKredi(h))}</b>` : `<b>${h.d === "hazir" ? "—" : esc(HS_AD[h.d] || "—")}</b>`;
  const ikinci = typeof h.s === "number" ? `<small class="${hsEsik(h.s)}" title="5 saat">${hsYuzde(h.s)}</small>` : "";
  const ipucu = [h.a, HS_AD[h.d] || "", typeof h.y === "number" ? "Hafta " + hsYuzde(h.y) : "", typeof h.s === "number" ? "5 saat " + hsYuzde(h.s) : "", typeof h.g === "number" ? "Günlük " + (h.gt ? "~" : "") + hsYuzde(h.g) + (h.gt ? " (tahmin)" : "") : "", hsKredi(h) ? "Kalan " + hsKredi(h) : "", h.z ? "Ölçüm " + kulSaat(h.z, Date.now() - h.z > 864e5) : ""].filter(Boolean).join("\n");
  return `<button class="hs-satir${hsEski(h) ? " eski" : ""}" data-e="hesaplar" data-i="${i}" title="${esc(ipucu)}"><i class="hs-n ${hsDurumSinif(h)}"></i><span>${esc(h.a)}</span>${ana}${ikinci}</button>`;
}
function hsCiz() {
  const l = hsVeri();
  const html = l.length ? `<h3>${ik("olcer")}Hesaplar</h3>` + l.map(hsSatir).join("") : "";
  for (const el of $$("[data-hs]")) {
    if (el.dataset.son !== html) { el.innerHTML = html; el.dataset.son = html; }
    el.hidden = !l.length;
  }
  document.documentElement.classList.toggle("hs-var", l.length > 0);
}
// Çekmece: hesap başına ölçer çubukları (Hafta, 5 saat), kalan kredi, sorunlu durum; sıfırlanma ve ölçüm saati küçük
const hsCubuk = (ad, v, sifir) => `<div class="hs-olc ${hsEsik(v)}"><span>${ad}</span><i style="--y:${typeof v === "number" ? Math.max(0, Math.min(100, v)) : 0}%"></i><b>${hsYuzde(v)}</b>${sifir ? `<small title="Sıfırlanma">${ik("gecmis")}${esc(hsSaat(sifir))}</small>` : "<small></small>"}</div>`;
function hesaplarHtml() {
  const l = hsVeri();
  const kartlar = l.map((h) => {
    const tur = h.t && !String(h.a).toLocaleLowerCase("tr").includes(String(h.t).toLocaleLowerCase("tr")) ? `<span class="hs-tur">${esc(h.t)}</span>` : "";
    const durum = h.d !== "hazir" ? `<span class="hs-durum ${hsDurumSinif(h)}">${esc(HS_AD[h.d] || h.d)}${h.lb ? " · " + esc(hsSaat(h.lb)) : ""}</span>` : "";
    const abonelik = ["Claude", "Codex"].includes(h.t);
    const olc = [typeof h.y === "number" ? hsCubuk("Hafta", h.y, h.yr) : abonelik && h.d !== "kapali" ? hsCubuk("Hafta", null) : "", typeof h.s === "number" ? hsCubuk("5 saat", h.s, h.sr) : abonelik && h.d !== "kapali" ? hsCubuk("5 saat", null) : "", typeof h.g === "number" ? hsCubuk(h.gt ? "Gün ~" : "Gün", h.g, h.gr) : ""].join("");
    const kredi = hsKredi(h) ? `<div class="hs-olc"><span>Kalan</span><b class="hs-kredi">${esc(hsKredi(h))}</b></div>` : "";
    const bosOlc = !olc && !kredi && !durum ? `<div class="hs-olc"><span>Limit</span><b>—</b></div>` : "";
    const zmn = h.z ? `<small class="hs-z${hsEski(h) ? " eski" : ""}" title="Ölçüm">${ik("olcer")}${esc(hsSaat(h.z))}</small>` : "";
    return `<div class="hs-kart"><div class="hs-bas"><i class="hs-n ${hsDurumSinif(h)}"></i><b>${esc(h.a)}</b>${tur}${durum}${zmn}</div>${olc}${kredi}${bosOlc}</div>`;
  }).join("");
  return cekmeceBas(ik("olcer") + "Hesaplar") + `<div class="hs-liste">${kartlar || bos("olcer", "Hesap yok")}</div>`;
}
const hesaplarAc = () => cekmeceAc(hesaplarHtml(), () => { const ic = $("#cekmece .cekmece-ic"); const h = hesaplarHtml(); if (ic && ic.dataset.son !== h) { ic.innerHTML = h; ic.dataset.son = h; } }, "hs-cekmece");

// Başlık + bağlantı + toplam (seçili kanal ya da hepsi için video / foto / metin)
function ustCiz() {
  kulCiz();
  const d = S.durum;
  const n = $("#nabiz");
  if (!n) return;
  const a = acik();
  n.className = "baglanti " + (a ? "acik" : "kapali");
  n.title = baglantiIpucu();
  n.innerHTML = baglantiIc();
  $("#nabiz-nokta").className = a ? "acik" : "";
  $("#nabiz-nokta").title = a ? "Merkez bağlı" : "Merkez kapalı";
  $("#baslik").innerHTML = S.sekme === "sohbet" ? `Sohbet${S.sh.ad ? `<small class="sh-ad" title="Merkez sohbeti">${esc(S.sh.ad)}</small>` : ""}` : `${sekmeAdi()}${d && !KANALSIZ.includes(S.sekme) ? `<span>${say(sekmeSayisi(S.sekme, S.kanal))}</span>` : ""}`;
  const kb = $("#kanal-btn");
  kb.hidden = !d || KANALSIZ.includes(S.sekme);
  kb.innerHTML = (S.kanal ? rozet(S.kanal) : "Hepsi") + ik("asagi");
  if (d?.sayac) {
    const ks = S.kanal ? [S.kanal] : Object.keys(d.sayac);
    const top = (t) => ks.reduce((s, k) => s + (d.sayac[k]?.[t] || 0), 0);
    $("#stok").innerHTML = `<h3>${S.kanal ? esc(kanalKisa(S.kanal)) + " toplam" : "Toplam"}</h3>` + [["video", "Video"], ["foto", "Foto"], ["metin", "Metin"]].map(([t, ad]) => `<span>${ad}</span><b>${say(top(t))}</b>`).join("");
  }
}
// Telefonda alt çubukta en çok 5 öğe: Depo, Kurgu ve Sponsorluk "Daha" altında (seçiliyse Daha onun adını alır)
const DAHA = ["depo", "kurgu", "sponsor", "sistem"];
function navCiz() {
  const oge = ([id, ad]) => {
    const n = KANALSIZ.includes(id) ? 0 : sekmeSayisi(id, S.kanal);
    const ak = S.sekme === id;
    // Sıra: çalışan sayısı (yeşil) + sıradaki sayısı; Sohbet: yanıt bekleyen mesaj
    const cal = id === "sira" ? siraIsler().filter((x) => CALISAN_D.includes(x.d)).length + digerler().filter((r) => !r.d).length : 0;
    const shN = id === "sohbet" ? shBekleyen().length : 0;
    return `<a href="#${id}" class="${ak ? "aktif" : ""} ${cal ? "cal-var" : ""}" ${ak ? 'aria-current="page"' : ""} ${id === "sira" ? `title="Çalışan ${cal} · sırada ${n}"` : ""}>${ik(id)}<span>${ad}</span>${cal ? `<i class="cal">${say(cal)}</i>` : ""}${n ? `<i>${n > 999 ? "999+" : say(n)}</i>` : ""}${shN ? `<i class="cal">${shN}</i>` : ""}</a>`;
  };
  const tam = SEKMELER.map(oge).join("");
  const dahaAk = DAHA.includes(S.sekme);
  const dahaAd = dahaAk ? SEKMELER.find((s) => s[0] === S.sekme) : null;
  const alt = SEKMELER.filter(([id]) => !DAHA.includes(id)).map(oge).join("") +
    `<a href="#${dahaAk ? S.sekme : "daha"}" data-e="daha" class="${dahaAk ? "aktif" : ""}" aria-haspopup="dialog">${ik(dahaAk ? S.sekme : "daha")}<span>${dahaAd ? dahaAd[1] : "Daha"}</span></a>`;
  for (const el of $$("[data-nav]")) { const h = el.classList.contains("alt-gez") ? alt : tam; if (el.dataset.son !== h) { el.innerHTML = h; el.dataset.son = h; } }
}
function dahaAc() {
  cekmeceAc(`${cekmeceBas("Daha")}<div class="liste">${DAHA.map((id) => { const ad = SEKMELER.find((s) => s[0] === id)[1]; const n = KANALSIZ.includes(id) ? sekmeSayisi(id) : sekmeSayisi(id, S.kanal); return `<a class="satir ince" href="#${id}" data-e="kapat">${ik(id)}<span class="gov"><b>${ad}</b></span><small>${say(n)}</small></a>`; }).join("")}</div>`);
}
// Sol menüdeki kanal listesi (telefonda aynı seçim kanal düğmesinin açtığı tabloda)
function kanalCiz() {
  const el = $("#kanallar");
  if (!el || !S.durum) return;
  el.hidden = KANALSIZ.includes(S.sekme);
  const sat = (k, ic, ad, uzun) => { const n = sekmeSayisi(S.sekme, k); return `<button class="kanal-satir ${S.kanal === k ? "aktif" : ""} ${n ? "" : "sifir"}" data-e="kanal" data-v="${k}" aria-pressed="${S.kanal === k}" title="${esc(uzun)}">${ic}<span>${ad}</span><b>${say(n)}</b></button>`; };
  el.innerHTML = sat("", ik("hepsi"), "Hepsi", "Tüm kanallar") + Object.keys(S.durum.kanallar).map((k) => sat(k, `<i class="nokta" style="--r:${esc(kanal(k).renk)}"></i>`, esc(kanalKisa(k)), kanal(k).ad)).join("");
}
function komutCipCiz() {
  calisCiz();
  const b = S.komutlar.filter((k) => !k.sonuc).length + (S.bek || []).length;
  for (const el of $$(".komut-say")) { el.textContent = b || ""; el.classList.toggle("var", !!b); el.title = b ? `${b} komut bekliyor` : ""; }
}

function ciz() {
  if (!$("#uyg .ust")) iskelet();
  ustCiz();
  navCiz();
  kanalCiz();
  komutCipCiz();
  document.title = "Merkez · " + sekmeAdi();
  if (!S.durum) {
    $("#sayfa").innerHTML = S.hata ? `<div class="bos">${ik("baglan")}<b>Köprüye ulaşılamadı</b><button class="btn" data-e="yenile">${ik("revize")}Tekrar dene</button></div>` : `<div class="bos"><span class="yukleniyor"></span></div>`;
    $("#sayfa").dataset.son = "";
    return;
  }
  const f = { sohbet: shSayfa, yap: yapCiz, sira: siraCiz, onay: onayCiz, depo: depoCiz, kurgu: kurguCiz, sponsor: sponsorCiz, sistem: sistemCiz }[S.sekme] || onayCiz;
  document.documentElement.classList.toggle("sh-sayfa", S.sekme === "sohbet");
  const html = f();
  if ($("#sayfa").dataset.son !== html && !S.surukle) {
    $("#sayfa").innerHTML = html;
    $("#sayfa").dataset.son = html;
    kapaklariBagla($("#sayfa"));
  }
  siraSecimCiz();
  if (S.sekme === "sohbet") { shCiz(); if (!S.sh.sonOku) shYukle(); }
  if ($("#cekmece").classList.contains("acik") && cekmeceYenile) cekmeceYenile();
}

// ---------- kart parçaları ----------
const bos = (ikon, yazi, eylem = "") => `<div class="bos">${ik(ikon)}<b>${esc(yazi)}</b>${eylem}</div>`;
// Boş liste: kanal seçiliyse "Tüm kanallar" ile çıkış yolu
const bosBolum = (ikon, yazi) => bos(ikon, yazi, S.kanal ? `<button class="btn" data-e="kanal" data-v="">${ik("hepsi")}Tüm kanallar</button>` : "");
// Sekme çubuğu: ad + sayı, alt çizgi seçili
const filtreCip = (ad, deger, secenekler) => `<div class="sekmeler" role="tablist">${secenekler.map(([v, etiket, n]) => `<button class="sekme ${deger === v ? "aktif" : ""}" role="tab" aria-selected="${deger === v}" data-e="filtre" data-ad="${ad}" data-v="${v}">${etiket}${n !== undefined ? `<b>${say(n)}</b>` : ""}</button>`).join("")}</div>`;
// Platform durumu: paylaşıldı ✓ · planlı (tarih) · onay ? · revize ↻ · asla ✕
const PL_D = { paylasildi: ["evet", "yesil"], planli: ["takvim", "mavi"], onaylandi: ["evet", "mavi"], onay: ["soru", "sari"], revize: ["revize", "turuncu"], asla: ["hayir", "gri"], gecti: ["saat", "gri"] };
const PL_D_AD = { paylasildi: "Paylaşıldı", planli: "Planlı", onaylandi: "Onaylandı", onay: "Onay bekliyor", revize: "Revize", asla: "Paylaşılmayacak", gecti: "Tarihi geçti" };
// Yerel (iyimser) durum: tarih isteği `${id}|${p}` · şimdi paylaş `${id}|${p}|h` · panelden eklenen platform `${id}|+${p}`
function plDurum(x, p) {
  const y = S.yerel[x.id];
  const v = x.pl?.[p] || (S.yerel[`${x.id}|+${p}`] ? { d: "onaylandi", e: 1 } : {});
  if (v.z || ["paylasildi", "asla"].includes(v.d)) return v; // platform gerçeği
  if (S.yerel[`${x.id}|${p}|h`] && !v.g) return { ...v, d: "onaylandi", h: 1, o: 0, i: 0 };
  const t = S.yerel[`${x.id}|${p}`];
  if (t !== undefined) return { ...v, d: "planli", t, i: 1, o: 0 };
  if (y === "onay" && ["onay", "revize"].includes(v.d)) return { ...v, d: "onaylandi" };
  if (y === "revize") return { ...v, d: "revize" };
  return v;
}
// Kartın platformları (panelden yeni eklenenler dahil)
const plKeys = (x) => [...new Set([...Object.keys(x.pl || {}), ...Object.keys(S.yerel).filter((k) => k.startsWith(x.id + "|+")).map((k) => k.slice(x.id.length + 2))])];
// Görünen durum (kullanıcı 2026-12-06: platformda ZAMANLANMIŞ = takvim ikonu + saat; bizim ÖNERİMİZ = "Öneri", soluk)
function plGor(v) {
  if (v.d === "planli" && v.z) return { i: "takvim", c: "mavi", ad: "Zamanlandı" };
  if (v.d === "onaylandi" && v.h) return { i: "yayin", c: "mavi", ad: "Şimdi" };
  if (v.d === "onaylandi" && v.g) return { i: "calis", c: "mavi", ad: "Paylaşılıyor" };
  if (v.d === "onaylandi" || (v.d === "planli" && v.o)) return { i: "kumsaat", c: "mavi", ad: "Paylaşılacak" };
  if (v.d === "planli") return { i: "saat", c: "mavi", ad: v.i ? "Tarihin" : "Planda" };
  const [i, c] = PL_D[v.d] || ["saat", "gri"];
  return { i, c, ad: PL_D_AD[v.d] || v.d || "Bekliyor" };
}
// Tarih yazısı: öneriyse "Öneri" ibaresiyle (soluk), değilse "6 Ara 19:52"
const plTarih = (v, kisa = false) => v.t && !v.h && !["paylasildi", "asla", "onay", "revize"].includes(v.d) ? `<em class="${v.o ? "oneri" : v.z ? "zaman" : ""}" title="${v.o ? "Önerimiz" : v.z ? "Platformda zamanlandı" : "Plan"}">${v.o ? (kisa ? "Öneri " : "Öneri · ") : ""}${esc(gunAy(v.t))}</em>` : "";
const drz = (d, i2) => { const [i, c] = i2 || PL_D[d] || ["saat", "gri"]; return `<span class="drz ${c}">${ik(i)}</span>`; };
const plSatir = (x, tarihli = false) => plKeys(x).length ? `<span class="pler">${plKeys(x).map((p) => {
  const v = plDurum(x, p);
  const g = plGor(v);
  return `<span class="plc ${g.c}" title="${esc(plAd(p))}: ${esc(g.ad)}${v.t ? " " + esc(gunAy(v.t)) : ""}">${pik(p)}${drz(v.d, [g.i, g.c])}${tarihli ? plTarih(v, true) : ""}</span>`;
}).join("")}</span>` : "";
// Platform ekle (kullanıcı 2026-12-06): türe uygun platformlar ∩ kanalın aktif hesapları (Merkez gönderir)
// Senaryo bir videonun aşamasıdır: hiçbir platform eklenmez (kullanıcı 2026-12-06). Uzun video yalnız YouTube; "YT gönderi"
// seçeneği uzun videoda DUYURU gönderisini (ayrı metin içeriği) açar. Kısa gönderi = YT gönderi, X, Threads, LinkedIn.
const TUR_PL = { video: ["youtube_shorts", "instagram", "tiktok", "facebook", "x"], uzun: ["youtube", "youtube_gonderi"], metin: ["youtube_gonderi", "x", "threads", "linkedin"], foto: ["instagram", "facebook", "x", "threads", "youtube_gonderi"], senaryo: [] };
const KARAKTER = { x: 280, threads: 500, instagram: 2200, tiktok: 2200, linkedin: 3000, youtube_gonderi: 5000 };
const ekleAd = (x, p) => (x.t === "uzun" && p === "youtube_gonderi" ? "Duyuru gönderisi" : plAd(p));
const eklenebilir = (x) => {
  const hs = S.durum?.kanallar?.[x.k]?.pl;
  if (!hs || x.bl === "yap" || x.d === "karar" || x.t === "senaryo") return [];
  const var_ = new Set(plKeys(x).filter((p) => plDurum(x, p).d !== "asla"));
  return (TUR_PL[x.t === "shorts" ? "video" : x.t] || TUR_PL.video).filter((p) => hs.includes(p) && !var_.has(p));
};
const karakterUyari = (x, p) => { const n = String(x.x || "").length; return x.x && KARAKTER[p] && n > KARAKTER[p] ? `${n}/${KARAKTER[p]}` : ""; };
// Şimdi paylaşılabilir: yayınlanmamış, zamanlanmamış, paylaşımı başlamamış, karar verilmiş (onay/revize bekleyen değil)
const simdiOlur = (v) => ["onaylandi", "planli", "gecti"].includes(v.d) && !v.z && !v.g;
// Platformun alışılmış saati (Merkez: plan dosyalarındaki en sık saat)
const VARS_SAAT = { x: "19:52", youtube_shorts: "19:00", youtube: "19:00", instagram: "20:00", tiktok: "21:00", threads: "20:30", linkedin: "09:30", facebook: "20:00", youtube_gonderi: "18:00" };
const plSaat = (k, p) => S.durum?.kanallar?.[k]?.sa?.[p] || VARS_SAAT[p] || "19:00";
// Başlık seçimi (kullanıcı 2026-12-06: "Başlık seçimi de izin verilmeli artık"): seçilen = panelin iyimser seçimi ya da Merkez'deki
// kayıt (x.bsec); seçilmemişse 1. aday varsayılan, kartta "Başlık seç". Kart / çekmece başlığı seçilen başlıktır.
const bYerel = (x) => S.yerel[`${x.id}|b`]?.b || "";
const bSecili = (x) => bYerel(x) || x.bsec || "";
const bAd = (x) => bYerel(x) || x.b;
const videoMu = (x) => ["shorts", "uzun"].includes(x.t);
// Adaylar: metadata başlıkları; yoksa plan dosyalarındaki başlık uzunluğundaki platform metinleri
const bAdaylar = (x) => (x.bs?.length ? x.bs : [...new Set(Object.values(x.pb || {}))].filter((t) => t.length <= 110)).slice(0, 10);
// Parçalar: video · kapak · senaryo · başlık · açıklama (var / aday var / yok)
const PARCA_AD = { video: "Video", kapak: "Kapak", metin: "Senaryo", baslik: "Başlık", aciklama: "Açıklama" };
// Aşama şeridi (kullanıcı 2026-12-06: "senaryo ise bu bir uzun video için senaryo olur, videonun adımları vardır"):
// Senaryo → Çekim/Ses → Kurgu → Kapak → Başlık → Yayın. x.as: aşama başına b (bitti) | a (şimdiki) | - ; x.sa: cekim | ses;
// x.hp: hedef platform(lar) (uzun = YouTube tek). Biten ✓, şimdiki vurgulu.
function asamaSerit(x) {
  if (!x.as) return "";
  const hp = x.hp || [];
  const A = [["senaryo", "senaryo", "Senaryo"], x.sa === "cekim" ? ["ses", "kamera", "Çekim"] : ["ses", "mikrofon", "Ses"], ["kurgu", "kurgu", "Kurgu"], ["kapak", "kapak", "Kapak"], ["baslik", "baslik", "Başlık"], ["yayin", "yayin", hp.length === 1 ? plAd(hp[0]) : "Yayın"]];
  return `<ol class="asama" aria-label="Aşamalar">${A.map(([k, ikon, ad], i) => {
    const d = x.as[i];
    const ipucu = `${k === "baslik" ? "Başlık + açıklama" : k === "yayin" && hp.length ? "Yayın: " + hp.map(plAd).join(", ") : ad}: ${d === "b" ? "bitti" : d === "a" ? "şimdiki aşama" : "sırada"}`;
    const sim = k === "yayin" && hp.length === 1 ? pik(hp[0]) : ik(ikon);
    return `<li class="${d === "b" ? "bitti" : d === "a" ? "simdi" : ""}" title="${esc(ipucu)}" ${d === "a" ? 'aria-current="step"' : ""}><i>${d === "b" ? ik("evet") : sim}</i><span>${esc(ad)}</span></li>`;
  }).join("")}</ol>`;
}
function parcalar(x) {
  const p = [];
  if (x.t === "senaryo") return p; // senaryonun parçaları aşama şeridinde + metinlerde
  if (["shorts", "uzun", "video"].includes(x.t) || x.vk || x.va) p.push(["video", x.vk || x.v ? (x.va?.length ? "aday" : "var") : x.va?.length ? "aday" : "yok", x.va?.length]);
  if (x.t !== "metin" || x.kp || x.ka) p.push(["kapak", x.ka?.length ? "aday" : x.kp || x.m ? "var" : "yok", x.ka?.length]);
  if (x.mt?.length) p.push(["metin", x.mt.some((t) => t.on) ? "aday" : "var", x.mt.length]);
  if (x.bs?.length || x.pb) p.push(["baslik", x.bs?.length > 1 && !bSecili(x) ? "aday" : "var", x.bs?.length]);
  if (x.ac) p.push(["aciklama", "var"]);
  return p;
}
// Kartta yalnız istisna: seçilecek aday ya da eksik parça
const parcaIstisna = (x) => parcalar(x).filter(([, d]) => d !== "var").slice(0, 2).map(([a, d]) => `<span class="e-${d}"><i></i>${PARCA_AD[a]} ${d === "aday" ? "seç" : "yok"}</span>`).join("");
const KARAR_ET = { onay: ["e-onay", "evet", "Onaylandı"], revize: ["e-revize", "revize", "Revize"], asla: ["e-asla", "hayir", "Hayır"] };
function kartHtml(x, tarihli = false) {
  const metinKart = !x.m && (x.x || x.t === "metin");
  const y = S.yerel[x.id];
  const ust = [];
  if (y && KARAR_ET[y]) { const [c, i, a] = KARAR_ET[y]; ust.push(`<span class="${c}">${ik(i)}${a}${geriCekBtn(sonIslem(x.id), true)}</span>`); }
  else if (x.r) ust.push(`<span class="e-revize">${ik("revize")}Revize</span>`);
  if (bekliyorMu(x)) ust.push(`<span class="e-bek" title="Kaydedildi; Çalış açılınca işlenecek">${ik("kumsaat")}Bekliyor</span>`);
  if (!metinKart && x.t && x.t !== "shorts") ust.push(`<span>${ik(TUR_IK[x.t] || "video")}${TUR_AD[x.t] || x.t}${x.t === "senaryo" && x.h ? ` · ${TUR_AD[x.h] || x.h}` : ""}</span>`);
  const alt = metinKart ? "" : parcaIstisna(x);
  return `<div class="kart ${metinKart ? "metinli" : ""} ${y ? "y-" + y : ""} ${bekliyorMu(x) ? "bek" : ""}" data-e="ic-ac" data-id="${esc(x.id)}" role="button" tabindex="0" aria-label="${esc(bAd(x))}">
    <div class="kart-yuz">
      ${metinKart ? `<div class="kart-metin ${ust.length ? "etiketli" : ""}">${esc(x.x || x.b)}</div>` : kp(x.m, x.t)}
      ${ust.length ? `<span class="etk ust-sol">${ust.join("")}</span>` : ""}
      ${alt ? `<span class="etk alt-sol">${alt}</span>` : ""}
    </div>
    ${metinKart ? "" : `<b class="kart-b" title="${esc(bAd(x))}">${esc(bAd(x))}</b>`}
    <div class="kart-meta">${S.kanal ? "" : rozet(x.k)}${plSatir(x, tarihli)}</div>
  </div>`;
}
const kanaldan = (l) => l.filter((x) => !S.kanal || x.k === S.kanal);
function izgara(l, tarihli = false) {
  const g = l.slice(0, S.sinir);
  return `<div class="izgara">${g.map((x) => kartHtml(x, tarihli)).join("")}</div>${l.length > g.length ? `<button class="btn daha" data-e="daha">${ik("asagi")}Daha fazla<b>${say(l.length - g.length)}</b></button>` : ""}`;
}

// ---------- bölümler ----------
// Onaylı senaryonun sıradaki aşaması (Yapılacak): Çekim bekliyor (Ömer uzun) / Seslendirme / Kurgu …
const DURUM_IK = { cekim: ["kamera", "sari"], ses: ["mikrofon", "sari"], kurgu: ["kurgu", "sari"], kapak: ["kapak", "sari"], baslik: ["baslik", "sari"], yayin: ["yayin", "sari"], yapilacak: ["saat", "sari"], yarim: ["yarim", "turuncu"], uretimde: ["calis", "mavi doner"], calisiyor: ["calis", "mavi doner"], basliyor: ["calis", "mavi doner"], bekliyor: ["soru", "sari"], tamamlandi: ["evet", "yesil"], iptal: ["hayir", "gri"] };
const DURUM_AD = { cekim: "Çekim bekliyor", ses: "Seslendirme", kurgu: "Kurgu", kapak: "Kapak", baslik: "Başlık", yayin: "Yayın", yapilacak: "Sırada", yarim: "Yarım", uretimde: "Üretimde", calisiyor: "Çalışıyor", basliyor: "Başlıyor", bekliyor: "Bekliyor", tamamlandi: "Bitti", iptal: "İptal" };
const dik = (d) => { const [a, c] = DURUM_IK[d] || ["saat", "gri"]; return `<span class="dik ${c}" title="${esc(DURUM_AD[d] || d)}">${ik(a)}</span>`; };
// Durum = ikon + kelime (renk tek başına anlam taşımaz)
const durumEt = (d) => { const [a, c] = DURUM_IK[d] || ["saat", "gri"]; return `<span class="durum ${c.replace(" doner", "")}">${ik(a, c.includes("doner") ? "doner" : "")}${esc(DURUM_AD[d] || d || "")}</span>`; };
function yapCiz() {
  const uretim = (S.durum.uretim || []).filter((g) => !S.kanal || g.u.some((u) => u.k === S.kanal));
  const l = kanaldan(bolumdekiler("yap")).sort((a, b) => (a.d === "uretimde" ? -1 : 0) - (b.d === "uretimde" ? -1 : 0) || (a.o ?? 9) - (b.o ?? 9));
  if (!uretim.length && !l.length) return bosBolum("yap", "Yapılacak iş yok");
  const calisan = l.filter((y) => ["uretimde", "calisiyor", "basliyor"].includes(y.d));
  const sirada = l.filter((y) => !calisan.includes(y));
  const satir = (y) => `
    <button class="satir" data-e="ic-ac" data-id="${esc(y.id)}">
      <span class="tur" title="${esc(TUR_AD[y.t] || "")}">${ik(TUR_IK[y.t] || "is")}</span>
      <span class="gov"><b>${esc(y.b)}</b><span class="satir-meta">${S.kanal ? "" : rozet(y.k)}${durumEt(y.d)}</span>${farkli(y.b, y.n) ? `<small>${esc(y.n)}</small>` : ""}</span>
      ${ik("asagi", "sag-ok")}
    </button>`;
  const gorev = (g) => {
    const u = g.u[0] || {};
    const son = g.u.map((x) => x.s).find(Boolean);
    return `<button class="satir gorev canli" data-e="gorev" data-id="${esc(g.id)}">
      <span class="ajan">${esc(u.i || "•")}</span>
      <span class="gov"><b>${esc(g.b)}</b><span class="satir-meta">${S.kanal ? "" : rozet(u.k)}${durumEt("calisiyor")}${g.u.length > 1 ? `<span class="gri">${g.u.length} ajan</span>` : ""}</span>${farkli(g.b, son) ? `<small>${esc(son)}</small>` : ""}</span>
    </button>`;
  };
  const n1 = uretim.length + calisan.length;
  return `${n1 ? `<h2 class="grup-bas">Çalışıyor<span>${n1}</span></h2><div class="liste">${uretim.map(gorev).join("")}${calisan.map(satir).join("")}</div>` : ""}
    ${sirada.length ? `<h2 class="grup-bas">Sırada<span>${sirada.length}</span></h2><div class="liste">${sirada.map(satir).join("")}</div>` : ""}`;
}
const ONAY_F = [["", "Tümü"], ["video", "Video"], ["kapak", "Kapak"], ["senaryo", "Senaryo"], ["metin", "Metin"], ["karar", "Karar"]];
const onayTur = (x) => (x.d === "karar" ? "karar" : x.t === "senaryo" ? "senaryo" : x.t === "metin" || x.t === "foto" ? (x.mt?.length && !x.x ? "metin" : "metin") : x.ka?.length && !x.vk && !x.va ? "kapak" : "video");
function onayCiz() {
  const hepsi = kanaldan(bolumdekiler("onay"));
  const f = S.filtre.onay || "";
  const say2 = (t) => hepsi.filter((x) => !t || onayTur(x) === t).length;
  const l = hepsi.filter((x) => !f || onayTur(x) === f);
  return (hepsi.length ? filtreCip("onay", f, ONAY_F.filter(([v]) => !v || say2(v) || v === f).map(([v, a]) => [v, a, say2(v)])) : "") + (l.length ? izgara(l) : bosBolum("onay", "Onay bekleyen yok"));
}
function depoCiz() {
  const l = kanaldan(bolumdekiler("depo"));
  // en yakın plan tarihi önce
  const ilk = (x) => plKeys(x).map((p) => plDurum(x, p).t || "9").sort()[0] || "9";
  return l.length ? izgara([...l].sort((a, b) => ilk(a).localeCompare(ilk(b))), true) : bosBolum("depo", "Yayına hazır içerik yok");
}
// Kurgu galerisi (kullanıcı 2026-12-05: "bir sürü kurgu yöntemi almıştık, hiçbiri yok orada … kurgu kısmını doldur"):
// Merkez'deki Kurgu sayfasının tamamı. Sekmeler: Shorts · Uzun · liste başlıkları (Instagram Reels, Yeni Uzun…) · Referanslar.
const REF_D = { bekliyor: ["saat", "gri", "Sırada"], cikarildi: ["calis", "mavi", "İnceleniyor"], analiz: ["calis", "mavi", "Tarza ekleniyor"], tarzda: ["evet", "yesil", "Tarzda"] };
const kurgular = () => (S.durum.kurgu || []).filter((s) => !S.cikan[s.id]);
const kurguBul = (id) => (S.durum.kurgu || []).find((s) => s.id === id);
const refBul = (id) => (S.durum.kref || []).find((r) => r.id === id);
const benzer = (s) => (s.kn || []).map((ad, i) => `${ad}${s.ka?.[i] > 1 ? " ×" + s.ka[i] : ""}`).join(", ");
function kurguKart(s) {
  const atanan = (S.durum.atama || []).some((a) => a.kurgu_id === s.id);
  const rv = s.rv || S.kurguRv[s.id];
  const ust = [atanan ? `<span class="e-onay">${ik("evet")}Atandı</span>` : "", rv ? `<span class="e-revize">${ik("revize")}Revize bekliyor</span>` : ""].filter(Boolean);
  return `<div class="kart" data-e="kurgu-ac" data-id="${esc(s.id)}" role="button" tabindex="0" aria-label="${esc(s.ad)}">
      <div class="kart-yuz">${kp(s.m, "video")}${ust.length ? `<span class="etk ust-sol">${ust.join("")}</span>` : ""}</div>
      <b class="kart-b" title="${esc(s.ad)}">${esc(s.ad)}</b>${s.kn?.length ? `<small class="alt-yazi" title="Benzediği: ${esc(benzer(s))}">${esc(benzer(s))}</small>` : ""}
    </div>`;
}
function refKart(r) {
  const tarz = (r.tz || []).map(kurguBul).filter(Boolean);
  const [i, c, a] = REF_D[r.d] || REF_D.bekliyor;
  return `<div class="kart" data-e="ref-ac" data-id="${esc(r.id)}" role="button" tabindex="0" aria-label="${esc(r.b || r.k || r.id)}">
      <div class="kart-yuz">${kp(r.m, "video")}</div>
      <b class="kart-b" title="${esc(r.b || "")}">${esc(r.b || r.id)}</b>
      <small class="alt-yazi ref-durum ${tarz.length ? "" : c}">${tarz.length ? esc(tarz.map((x) => x.ad).join(", ")) : ik(i, "mini") + a}</small>
    </div>`;
}
const kurguIzgara = (l, tur) => (l.length ? `<div class="izgara ${tur === "uzun" ? "yatay" : ""}">${l.map((x) => (x.u ? refKart(x) : kurguKart(x))).join("")}</div>` : "");
function kurguCiz() {
  const hepsi = kurgular();
  const refs = S.durum.kref || [];
  const listeler = S.durum.klist || [];
  const f = S.filtre.kurgu || "shorts";
  const sek = [["shorts", "Shorts", hepsi.filter((s) => s.tur === "shorts").length], ["uzun", "Uzun", hepsi.filter((s) => s.tur === "uzun").length], ...listeler.map((l) => ["l:" + l, l, hepsi.filter((s) => (s.ls || []).includes(l)).length]), ...(refs.length ? [["ref", "Referanslar", refs.length]] : [])];
  const ust = filtreCip("kurgu", f, sek);
  if (f === "ref") {
    const gruplar = new Map();
    for (const r of refs) gruplar.set(r.k || "Kanal bekleniyor", [...(gruplar.get(r.k || "Kanal bekleniyor") || []), r]);
    return ust + [...gruplar.entries()].sort((a, b) => b[1].length - a[1].length).map(([k, l]) => `<h2 class="grup-bas">${esc(k)}<span>${l.length}</span></h2>${kurguIzgara(l.filter((r) => r.t !== "uzun"), "shorts")}${kurguIzgara(l.filter((r) => r.t === "uzun"), "uzun")}`).join("");
  }
  if (f.startsWith("l:")) {
    const ad = f.slice(2);
    const st = hepsi.filter((s) => (s.ls || []).includes(ad));
    const rl = refs.filter((r) => r.l === ad);
    return ust + (st.length ? `<h2 class="grup-bas">Tarzlar<span>${st.length}</span></h2>${kurguIzgara(st.filter((s) => s.tur === "shorts"), "shorts")}${kurguIzgara(st.filter((s) => s.tur === "uzun"), "uzun")}` : "") +
      (rl.length ? `<h2 class="grup-bas">Referanslar<span>${rl.filter((r) => r.d === "tarzda").length}/${rl.length}</span></h2>${kurguIzgara(rl.filter((r) => r.t !== "uzun"), "shorts")}${kurguIzgara(rl.filter((r) => r.t === "uzun"), "uzun")}` : "") || bos("kurgu", "Tarz yok");
  }
  const l = hepsi.filter((s) => s.tur === f);
  return ust + (l.length ? kurguIzgara(l, f) : bos("kurgu", "Tarz yok"));
}

// Sistem (kullanıcı 2026-12-13: "mobil arayüzde de birebir"): Organizasyon şeması özeti (rol → şu anki model, yedek sayısı,
// canlı iş; role dokun → adaylar → tek dokunuş öne al + Geri al), Disk büyükleri (salt okunur), Sınav sonuçları. Veri durum.org / dk / svz.
const ORG_K = { sohbet: "Sohbet", yonetim: "Yönetim", calisan: "Çalışanlar", servis: "Üretim" };
const orgM = (id) => (S.durum?.org?.m || []).find((m) => m.i === id);
const orgMAd = (id) => { const m = orgM(String(id).split("|")[0]); return m ? (m.g === "claude" ? "Claude · " + m.t : m.a + (m.t && m.g !== "servis" ? " · " + m.t : "")) : String(id).split("|")[0]; };
const orgSinif = (m) => (m ? hsDurumSinif({ d: m.d === "web" ? "hazir" : m.d, y: m.l?.h, s: m.l?.s, g: m.l?.g }) : "bos");
// Model markası (2026-12-13: "her llm/servis kendi logosunun renginde, gerçek logolar … telefonda/panelde de aynı")
const orgMk = (m) => (m ? m.mk || markaAnahtar({ grup: m.g, id: m.i, ad: m.a }) : "notr");
const orgLogo = (m) => `<span class="org-lg" style="--fc:var(--marka-${orgMk(m)})">${markaLogo(orgMk(m), m?.a || "")}</span>`;
const orgDur = { hazir: "yesil", web: "", limit: "kirmizi", giris: "sari", "kurulu-degil": "gri", kapali: "gri", hata: "kirmizi", "kredi-bitti": "kirmizi" };
// Efor rozeti (2026-12-13, salt okunur): rolün şu an otomatik seçilen eforu (durum.org.r[].e) — L/M/H/X tonu
const EF_K = { low: "L", medium: "M", high: "H", xhigh: "X", max: "X+" };
const EF_A = { low: "Düşük", medium: "Orta", high: "Yüksek", xhigh: "Çok yüksek", max: "En yüksek" };
const efRoz = (e) => (EF_K[e] ? `<em class="ef-roz ef-${e}" title="Efor: ${EF_A[e]}">${EF_K[e]}</em>` : "");
function orgOlc(m) {
  const l = m?.l || {};
  if (l.b) return `<small class="org-b">${esc(l.b)}</small>`;
  const c = (ad, v) => (typeof v === "number" ? `<span class="org-c ${hsEsik(v)}"><em>${ad}</em><i style="--y:${Math.min(100, v)}%"></i></span>` : "");
  return c("5s", l.s) + c("H", l.h) + c("Gün", l.g);
}
function orgRolAc(id) {
  const r = (S.durum.org?.r || []).find((x) => x.i === id);
  if (!r) return;
  const secili = r.yerel ?? r.s ?? 0;
  cekmeceAc(`${cekmeceBas(esc(r.a))}<div class="liste">${(r.c || []).map((c, i) => { const p = String(c).split("|"); const m = orgM(p[0]); return `<button class="satir ince org-aday${i === secili ? " secili" : ""}" style="--fc:var(--marka-${orgMk(m)})" data-e="org-one" data-rol="${esc(r.i)}" data-s="${i}" data-ad="${esc(r.a + ": " + orgMAd(c))}" ${i === 0 ? "disabled" : ""}><span class="dik">${orgLogo(m)}<i class="hs-n ${orgSinif(m)}"></i></span><span class="gov"><b>${esc(orgMAd(c))}</b>${p[1] ? `<small>${esc(p.slice(1).join(" · "))}</small>` : ""}</span>${i === secili ? '<small class="yesil">Şu an</small>' : i === 0 ? "" : `<small>${ik("yukari")}Öne al</small>`}</button>`; }).join("")}</div>`);
}
function sistemCiz() {
  const f = S.filtre.sistem || "org";
  const sek = filtreCip("sistem", f, [["org", "Modeller"], ["disk", "Disk"], ["sil", "Silinecek"], ["sinav", "Sınav"]]);
  let gov = "";
  if (f === "org") {
    const o = S.durum.org;
    if (!o) gov = bos("kumsaat", "Merkez güncellemesi bekleniyor");
    else gov = Object.entries(ORG_K).map(([k, ad]) => { const rl = o.r.filter((r) => r.k === k); if (!rl.length) return ""; return `<h2 class="grup-bas">${ad}</h2><div class="liste">${rl.map((r) => { const sec = r.yerel ?? r.s ?? 0; const d = String((r.c || [])[sec] || r.d).split("|")[0]; const m = orgM(d); return `<button class="satir ince org-satir" style="--fc:var(--marka-${orgMk(m)})" data-e="org-rol" data-id="${esc(r.i)}"><span class="dik">${orgLogo(m)}<i class="hs-n ${orgSinif(m)}"></i></span><span class="gov"><b>${esc(r.a)}</b><small>${esc(orgMAd(d))}${sec === (r.s ?? 0) ? efRoz(r.e) : ""}${r.n > 1 ? " · +" + (r.n - 1) : ""}</small></span>${r.y ? `<i class="cal">${r.y}</i>` : ""}${orgOlc(m)}</button>`; }).join("")}</div>`; }).join("") + `<button class="btn" data-e="hesaplar">${ik("olcer")}Hesaplar</button>`;
  } else if (f === "disk") {
    const d = S.durum.dk;
    const sat = (x, i) => `<div class="satir ince"><span class="dik">${i + 1}</span><span class="gov"><b>${esc(x.a)}</b>${x.p ? `<small>${esc(x.p)}</small>` : ""}</span><small class="mono">${x.b} GB</small></div>`;
    gov = !d ? bos("depo", "Disk taraması yok") : `<h2 class="grup-bas">Oyunlar ve uygulamalar</h2><div class="liste">${d.u.map(sat).join("")}</div><h2 class="grup-bas">Büyük dosyalar</h2><div class="liste">${d.f.map(sat).join("")}</div>`;
  } else if (f === "sil") {
    // Silinecekler (kullanıcı 2026-12-13): tekrar eden içerik + Drive'da doğrulananlar, silinebilir fazlalığa göre; salt okunur
    // (açma ve işaretleme Merkez'de). durum.sil = { k kazanç GB, kp kopya GB, d Drive GB, n satır, r: [{a, t v|k|d, b GB, y yol, dr ok|bk}] }
    const s = S.durum.sil;
    const g = (x) => Number(x || 0).toLocaleString("tr-TR", { maximumFractionDigits: 1 });
    const sat = (x, i) => `<div class="satir ince"><span class="dik">${i + 1}</span><span class="gov"><b>${esc(x.a)}</b>${x.y && farkli(x.y, x.a) ? `<small>${esc(x.y)}</small>` : ""}</span>${x.dr === "ok" ? `<small class="yesil">${ik("evet")}Drive</small>` : x.dr === "bk" ? `<small>${ik("kumsaat")}Drive</small>` : ""}<small class="mono">${g(x.b)} GB</small></div>`;
    gov = !s ? bos("depo", "Merkez güncellemesi bekleniyor") : `<h2 class="grup-bas">${g(s.k)} GB${s.d ? ` · Drive'da ${g(s.d)} GB` : ""} · ${Number(s.n).toLocaleString("tr-TR")} satır</h2><div class="liste">${s.r.map(sat).join("")}</div>`;
  } else {
    const l = S.durum.svz || [];
    const D = { gecti: ["evet", "yesil", "Geçti"], kaldi: ["hayir", "kirmizi", "Kaldı"], calisiyor: ["calis", "", "Sınavda"], bekliyor: ["kumsaat", "sari", "Bekliyor"] };
    gov = l.length ? `<div class="liste">${l.map((x) => { const [i, c, a] = D[x.d] || ["soru", "gri", x.d || "—"]; return `<div class="satir ince"><span class="dik ${c}">${ik(i)}</span><span class="gov"><b>${esc(x.a)}</b></span><small>${esc(a)}${typeof x.p === "number" ? " · %" + x.p : ""}</small></div>`; }).join("")}</div>` : bos("evet", "Sınav yok");
  }
  return sek + gov;
}
// Sponsorluk (kullanıcı 2026-12-09: "Bu şekilde bana burada sponsorluk kısmına o alanı ayır"): MailerFind iş birliği.
// Sekmeler: Referanslar (kart = kapak; çekmecede video, Türkçe hook, ekran yazısı, neden tutuyor, uyarlama; EN orijinal katlanır) ·
// Senaryolar (içerik modelindeki senaryo kartı: aynı çekmece, aynı komutlar; Onay sayısına ayrıca girmez) · Trend (hook kalıpları).
// Merkez katalog dosyasını okuyamadıysa (yok / yarım) "Hazırlanıyor".
const spV = () => S.durum?.sponsor || null;
const spRef = (id) => (spV()?.ref || []).find((r) => r.id === id);
const spBas = (r) => r.b || r.hk || r.id;
const SP_SEN_D = { onay: ["soru", "sari", "Onay bekliyor"], onaylandi: ["evet", "yesil", "Onaylandı"], revize: ["revize", "turuncu", "Revize"], hayir: ["hayir", "gri", "Hayır"] };
// Senaryo durumu: içerik kartı (iyimser karar dahil) esastır; kart yoksa katalogdaki durum
function spSenDurum(s) {
  const x = s.ic ? kart(s.ic) : null;
  const y = s.ic ? S.yerel[s.ic] : "";
  if (y === "onay" || x?.bl === "yap") return "onaylandi";
  if (y === "revize" || x?.r) return "revize";
  if (["asla", "ist"].includes(y)) return "hayir";
  if (x?.bl === "onay") return "onay";
  return s.d === "onaylandi" ? "onaylandi" : "onay";
}
const spSenEt = (d) => { const [i, c, a] = SP_SEN_D[d] || SP_SEN_D.onay; return `<span class="durum ${c}">${ik(i)}${a}</span>`; };
function spRefKart(r) {
  const yok = !r.vk && r.x;
  return `<div class="kart" data-e="sp-ref" data-id="${esc(r.id)}" role="button" tabindex="0" aria-label="${esc(spBas(r))}">
      <div class="kart-yuz">${kp(r.m, "video")}<span class="etk ust-sol">${r.p ? `<span title="${esc(plAd(r.p))}">${pik(r.p)}</span>` : ""}${yok ? `<span class="e-yok" title="${esc(r.x)}"><i></i>Video yok</span>` : ""}</span></div>
      <b class="kart-b" title="${esc(r.b || r.hk || "")}">${esc(spBas(r))}</b>${r.h ? `<small class="alt-yazi">${esc(r.h)}</small>` : ""}
    </div>`;
}
const spMiniRef = (ids) => (ids || []).map(spRef).filter(Boolean).map((r) => `<button class="sp-mini" data-e="sp-ref" data-id="${esc(r.id)}" title="${esc(spBas(r))}" aria-label="${esc(spBas(r))}">${kp(r.m, "video", "mini")}</button>`).join("");
function sponsorCiz() {
  const v = spV();
  if (!v || v.d !== "hazir") return bos("kumsaat", "Hazırlanıyor");
  const f = S.filtre.sponsor || "ref";
  const ust = `<div class="sp-ust">${filtreCip("sponsor", f, [["ref", "Referanslar", v.ref.length], ["sen", "Senaryolar", v.sn.length], ["trend", "Trend"]])}${v.u ? `<a class="ib sp-kaynak" href="${esc(v.u)}" target="_blank" rel="noopener noreferrer" title="Notion" aria-label="Notion">${ik("dis")}</a>` : ""}</div>`;
  if (f === "sen") {
    if (!v.sn.length) return ust + bos("senaryo", "Senaryo yok");
    return ust + `<div class="liste">${v.sn.map((s) => {
      const x = s.ic ? kart(s.ic) : null;
      const b = x ? bAd(x) : s.b;
      const oku = s.mt?.[0];
      return `<div class="satir sp-sen" data-e="sp-sen" data-id="${esc(s.id)}" role="button" tabindex="0">
        <span class="tur">${ik("senaryo")}</span>
        <span class="gov"><b>${esc(b)}</b><span class="satir-meta">${spSenEt(spSenDurum(s))}${s.rf?.length ? `<span class="sp-refler">${spMiniRef(s.rf)}</span>` : ""}</span></span>
        ${oku ? `<button class="btn" data-e="metin-ac" data-yol="${esc(oku.yol)}">${ik("goz")}<span>Oku</span></button>` : ""}
      </div>`;
    }).join("")}</div>`;
  }
  if (f === "trend") {
    const t = v.tr || {};
    if (t.d !== "hazir") return ust + bos("kumsaat", "Hazırlanıyor");
    if (!t.b?.length) return ust + bos("trend", "Trend yok");
    return ust + t.b.map((g) => `<h2 class="grup-bas">${esc(g.b)}<span>${g.l.length}</span></h2><div class="liste">${g.l.map((m) => `<div class="satir ince sp-madde"><span class="gov">${m.e ? `<small class="sp-e">${esc(m.e)}</small>` : ""}<b>${esc(m.t)}</b>${farkli(m.t, m.a) ? `<small>${esc(m.a)}</small>` : ""}${farkli(m.t, m.o) && farkli(m.a, m.o) ? `<small class="sp-uy" title="Uyarlama">${ik("kalem")}${esc(m.o)}</small>` : ""}</span>${m.rf?.length ? `<span class="sp-refler">${spMiniRef(m.rf)}</span>` : ""}</div>`).join("")}</div>`).join("");
  }
  if (!v.ref.length) return ust + bos("kumsaat", "Hazırlanıyor");
  // Bölümlere göre (katalog sırası); bölümü bilinmeyenler sonda
  const ad = new Map((v.bl || []).map((b) => [b.id, b.ad]));
  const gruplar = new Map();
  for (const r of v.ref) { const k = ad.has(r.bl) ? r.bl : ""; gruplar.set(k, [...(gruplar.get(k) || []), r]); }
  const sira = [...(v.bl || []).map((b) => b.id).filter((id) => gruplar.has(id)), ...(gruplar.has("") ? [""] : [])];
  return ust + sira.map((k) => `${sira.length > 1 || k ? `<h2 class="grup-bas">${esc(ad.get(k) || "Diğer")}<span>${gruplar.get(k).length}</span></h2>` : ""}<div class="izgara">${gruplar.get(k).map(spRefKart).join("")}</div>`).join("");
}
function spRefAc(id) {
  const r = spRef(id);
  if (!r) return;
  const bas = spBas(r);
  const bl = (spV()?.bl || []).find((b) => b.id === r.bl)?.ad;
  const sat = (ad, t) => (t ? `<dt>${ad}</dt><dd>${esc(t)}</dd>` : "");
  const en = r.en || {};
  const enHtml = [sat("Başlık", farkli(r.b, en.b)), sat("Hook", en.hk), sat("Ekran yazısı", en.ek), sat("Açıklama", en.ac)].join("");
  const senler = (spV()?.sn || []).filter((s) => (s.rf || []).includes(r.id));
  cekmeceAc(`<div class="sp-oyn">${oynatici({ v: r.v, vk: r.vk, yk: r.yk, m: r.m })}</div>
    <div class="baslik-satir"><b>${esc(bas)}</b><div class="ic-meta">${r.p ? `<span class="tur-et">${pik(r.p)}${esc(plAd(r.p))}</span>` : ""}${r.h ? `<span class="tur-et">${esc(r.h)}</span>` : ""}${bl ? `<span class="tur-et">${ik("trend")}${esc(bl)}</span>` : ""}${r.ay ? `<span class="tur-et">${ik("takvim")}${esc(r.ay)}</span>` : ""}${!r.vk && r.x ? `<span class="tur-et bek" title="${esc(r.x)}">${ik("yasak")}Video yok</span>` : ""}</div></div>
    ${r.hk && farkli(bas, r.hk) ? `<p class="sp-hook">${esc(r.hk)}</p>` : ""}
    <dl class="kurgu-oz sp-oz">${sat("Ekran yazısı", farkli(r.hk, r.ek))}${sat("Açıklama", farkli(r.hk, r.ac))}${sat("Neden tutuyor", r.ne)}${sat("Uyarlama", r.ou)}</dl>
    ${r.tt ? `<details class="parca"><summary>${ik("aciklama")}<b>Transkript</b></summary><p class="pre">${esc(r.tt)}</p></details>` : ""}
    ${enHtml || en.tt ? `<details class="parca"><summary>${ik("metin")}<b>İngilizce</b><em>EN</em></summary>${enHtml ? `<dl class="kurgu-oz sp-oz">${enHtml}</dl>` : ""}${en.tt ? `<p class="pre">${esc(en.tt)}</p>` : ""}</details>` : ""}
    ${senler.length ? `<div class="liste">${senler.map((s) => `<button class="satir ince" data-e="sp-sen" data-id="${esc(s.id)}">${ik("senaryo")}<span class="gov"><small>Senaryo</small><b>${esc(s.ic && kart(s.ic) ? bAd(kart(s.ic)) : s.b)}</b></span>${ik("asagi", "sag-ok")}</button>`).join("")}</div>` : ""}
    ${r.u ? `<div class="liste"><a class="satir ince" href="${esc(r.u)}" target="_blank" rel="noopener noreferrer">${ik("dis")}<span class="gov"><b>Orijinal</b></span>${r.p ? pik(r.p) : ""}</a></div>` : ""}`, null, "genis");
}
// Senaryo: içerik kartı varsa onun çekmecesi (Oku · Onayla · Revize · Notlar — senaryo içerik akışının kendisi); yoksa okuma
function spSenAc(id) {
  const s = (spV()?.sn || []).find((x) => x.id === id);
  if (!s) return;
  if (s.ic && kart(s.ic)) return icerikAc(s.ic);
  if (s.mt?.[0]) return metinAc(s.mt[0].yol);
  tost(ik("kumsaat") + "Hazırlanıyor");
}

// ---------- Sohbet (kullanıcı 2026-12-05: "Direkt bir chat ekranı görülmeli … fotoğraf falan da ekleyebilmeliyim, hatta ses kaydı
// da yapabilmeliyim" · "Konuşmanın geçmişini bu arayüzde göremiyorum") ----------
// Merkez'in aktif sohbetinin aynası: sohbet.json (son 30 mesaj, yazıyor) + sohbet-p<k>.json (eski sayfalar, yukarı kaydırınca).
// Mesaj "calis" komutuyla gider (Çalış açıkken doğrudan sohbete, Beklet'te iş sırasına); ekler önce köprüye (gelen_yukle).
S.sh = { m: new Map(), s: "", n: 0, ad: "", yz: 0, h: "", yok: false, sonOku: 0, sayfaYuk: false };
S.ekler = [];
const shBekleyen = () => S.komutlar.filter((k) => k.tur === "calis" && k.shGoster && !k.shGoruldu && Date.now() - new Date(k.zaman).getTime() < 6 * 3600e3);
async function shYukle(zorla = false) {
  if (!depo || (S.sh.yukleniyor && !zorla)) return;
  S.sh.yukleniyor = true;
  try {
    const s = await depo.oku("sohbet.json");
    S.sh.sonOku = Date.now();
    if (!s) { S.sh.yok = "bos"; return shCiz(); }
    const j = JSON.parse(s);
    S.sh.yok = false;
    if (j.h === S.sh.h && !zorla) return;
    if (j.s !== S.sh.s) S.sh.m = new Map(), shDugum.clear(), (S.sh.altaKay = true);
    Object.assign(S.sh, { s: j.s, n: j.n, ad: j.ad, yz: j.yz, h: j.h, sayfa: j.sayfa || 30 });
    for (const x of j.m) S.sh.m.set(x.i, x);
    shCiz();
    ustCiz();
  } catch (e) {
    S.sh.yok = e.message === "ad" ? "kopru" : "hata";
    shCiz();
  } finally { S.sh.yukleniyor = false; }
}
async function shEskiYukle() {
  const ilk = Math.min(...S.sh.m.keys());
  if (S.sh.sayfaYuk || !isFinite(ilk) || ilk <= 0) return;
  S.sh.sayfaYuk = true;
  const akis = $("#sh-akis");
  const once = akis.scrollHeight - akis.scrollTop;
  try {
    // Her seferinde en az ~30 eski mesaj (sayfa sınırı ortaya denk gelirse bir önceki sayfa da)
    let eklenen = 0;
    for (let tur = 0; tur < 2 && eklenen < 25; tur++) {
      const en = Math.min(...S.sh.m.keys());
      if (en <= 0) break;
      const j = JSON.parse((await depo.oku(`sohbet-p${Math.floor((en - 1) / (S.sh.sayfa || 30))}.json`)) || "null");
      if (j?.s !== S.sh.s) break;
      for (const x of j.m) if (!S.sh.m.has(x.i)) S.sh.m.set(x.i, x), eklenen++;
    }
    shCiz(false);
    akis.scrollTop = akis.scrollHeight - once; // okuduğun yer kaymasın
  } catch {} finally { S.sh.sayfaYuk = false; }
}
// Sade markdown: başlık, madde, tablo, kalın/eğik/kod, bağlantı, kod bloğu; ```rapor mini kart; ```onay / ```metin bağlantı; görseller küçük
function shMd(s) {
  const satirIc = (t) => esc(t)
    .replace(/!\[([^\]]*)\]\((d|g):([\w-]*)\)/g, (x, alt, tur, id) => tur === "d" && id ? `<img class="sh-gorsel" src="${esc(depo.gorselUrl(id))}" alt="${alt}" loading="lazy" referrerpolicy="no-referrer" data-e="sh-gorsel" data-id="${id}">` : `<span class="sh-gorsel yer">${ik("foto")}</span>`)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<i>$2</i>").replace(/`([^`]+)`/g, "<code>$1</code>");
  const blok = (dil, govde) => {
    const ilk = () => { try { return JSON.parse(govde.trim().split("\n")[0] || govde); } catch { return null; } };
    if (dil === "rapor") {
      let j = null;
      try { j = JSON.parse(govde); } catch {}
      if (!j) return `<pre class="sh-kod">${esc(govde)}</pre>`;
      const say2 = Object.entries(j.sayilar || {}).slice(0, 6);
      return `<div class="sh-rapor"><b>${esc(j.baslik || "Rapor")}</b>${(j.ozet || []).length ? `<ul>${j.ozet.slice(0, 5).map((o) => `<li>${esc(typeof o === "string" ? o : o.metin || JSON.stringify(o))}</li>`).join("")}</ul>` : ""}${say2.length ? `<div class="sh-sayilar">${say2.map(([k, v]) => `<span><b>${esc(typeof v === "object" ? v.deger ?? JSON.stringify(v) : v)}</b>${esc(k)}</span>`).join("")}</div>` : ""}</div>`;
    }
    if (dil === "onay") { const j = ilk(); return j ? `<button class="sh-bag" data-e="sh-onay">${ik(j.not ? "kalem" : "onay")}<span>${j.not ? "Not listesi" : "Onay listesi"}: <b>${esc(j.b || "")}</b></span>${ik("asagi", "sag-ok")}</button>` : ""; }
    if (dil === "metin") { const j = ilk(); return j ? `<button class="sh-bag" data-e="sh-metin" data-yol="${esc(j.dosya || "")}">${ik("metin")}<span>Metin: <b>${esc(j.b || "")}</b></span>${ik("asagi", "sag-ok")}</button>` : ""; }
    return `<pre class="sh-kod">${esc(govde)}</pre>`;
  };
  let h = "";
  const parca = String(s || "").replace(/\r/g, "").split(/```(\w*)[ \t]*\n?([\s\S]*?)```/);
  for (let i = 0; i < parca.length; i++) {
    if (i % 3 === 1) { h += blok(parca[i], parca[i + 1] || ""); i++; continue; }
    const satirlar = parca[i].split("\n");
    let liste = "", tablo = [];
    const tabloBitir = () => {
      if (!tablo.length) return;
      const sat = tablo.filter((r) => !/^\s*\|?\s*:?-{2,}/.test(r)).map((r) => r.replace(/^\s*\|/, "").replace(/\|\s*$/, "").split("|"));
      h += `<div class="sh-tablo"><table>${sat.map((r, k) => `<tr>${r.map((c) => (k ? `<td>${satirIc(c.trim())}</td>` : `<th>${satirIc(c.trim())}</th>`)).join("")}</tr>`).join("")}</table></div>`;
      tablo = [];
    };
    const listeBitir = () => { if (liste) (h += `</${liste}>`), (liste = ""); };
    for (const l of satirlar) {
      if (/^\s*\|.*\|\s*$/.test(l)) { listeBitir(); tablo.push(l); continue; }
      tabloBitir();
      const b = l.match(/^(#{1,4})\s+(.*)/);
      const mad = l.match(/^\s*[-*•]\s+(.*)/);
      const num = l.match(/^\s*\d+[.)]\s+(.*)/);
      if (mad || num) {
        const t = mad ? "ul" : "ol";
        if (liste !== t) listeBitir(), (h += `<${t}>`), (liste = t);
        h += `<li>${satirIc((mad || num)[1])}</li>`;
        continue;
      }
      listeBitir();
      if (b) h += `<h${Math.min(6, b[1].length + 2)}>${satirIc(b[2])}</h${Math.min(6, b[1].length + 2)}>`;
      else if (l.trim()) h += `<p>${satirIc(l)}</p>`;
    }
    tabloBitir();
    listeBitir();
  }
  return h;
}
const shSaat = (z) => (z ? new Date(z).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }) : "");
// Model etiketi (2026-12-13): l LLM · m model · h hesap · f efor; k kademe; x yedek
const KADEME = { basit: "Hızlı", orta: "Orta", agir: "Derin" };
const yonAd = (y) => (y ? [y.l, y.m, y.h, y.f].filter(Boolean).join(" · ") : "");
function shYonAc(id) {
  const x = S.sh.m && [...S.sh.m.values()].find((m) => m.id === id);
  if (!x) return;
  const y = x.y || {};
  const sec = (S.durum?.yh || []).map((o) => `<button class="btn${o.ok ? "" : " soluk"}" data-e="sh-yeniden" data-id="${esc(id)}" data-h="${esc(o.i)}" data-m="${esc(o.m)}" ${o.ok ? "" : "disabled"}>${esc(o.a)}</button>`).join("");
  cekmeceAc(`${cekmeceBas(ik("sohbet") + esc(yonAd(y) || "Model"))}<div class="liste">
    ${y.k ? `<div class="satir ince"><span class="gov"><b>Kademe</b></span><small>${esc(KADEME[y.k] || y.k)}</small></div>` : ""}
    ${y.x ? `<div class="satir ince"><span class="gov"><b>↷ Yedek</b></span><small>Öndeki model hata/limit verdi</small></div>` : ""}</div>
    <h2 class="grup-bas">${ik("revize")}Yeniden cevapla</h2><div class="sh-yeni">${sec || bos("olcer", "Seçenek yok")}</div>`);
}
function shMesajHtml(x) {
  if (x.r === "o") return `<div class="sh-oto" title="${esc(x.t)}">${ik("calis", "mini")}${esc(String(x.t).replace(/^\[Merkez bildirimi\]\s*/, "").split("\n")[0].slice(0, 120))}</div>`;
  if (x.r === "c") {
    // Varyant: yerel seçim (S.shVar) ya da esas; esastan farklıysa onun metni + "Esas yap"
    const vl = x.v && x.v.length > 1 ? x.v : null;
    const sec = vl ? (S.shVar[x.id] || x.e || "v0") : "";
    const gv = vl ? vl.find((v) => v.i === sec) || vl[0] : null;
    const fark = gv && gv.i !== (x.e || "v0") ? gv : null;
    const y = fark ? fark.y : x.y;
    const govde = fark ? (fark.c ? '<span class="sh-yaziyor" aria-label="Yazıyor"><i></i><i></i><i></i></span>' : fark.h ? `<p class="kirmizi">${esc(fark.h)}</p>` : shMd(fark.t || "")) : shMd(x.t);
    const cip = vl ? `<div class="sh-var">${vl.map((v) => `<button class="sh-var-cip${v.i === gv.i ? " acik" : ""}${v.h ? " hata" : ""}" data-e="sh-var" data-id="${esc(x.id)}" data-v="${esc(v.i)}">${v.c ? ik("calis", "mini doner") : v.i === (x.e || "v0") ? ik("evet", "mini") : ""}${esc(yonAd(v.y))}</button>`).join("")}${fark && !fark.c && !fark.h ? `<button class="sh-var-esas" data-e="sh-esas" data-id="${esc(x.id)}" data-v="${esc(fark.i)}">Esas yap</button>` : ""}</div>` : "";
    const et = y && x.id && !x.c ? `<button class="sh-yon" data-e="sh-yon" data-id="${esc(x.id)}" aria-label="Model: ${esc(yonAd(y))}">${y.x ? '<b class="sari">↷</b>' : ""}${esc(yonAd(y))}${y.k ? ` <i>${esc(KADEME[y.k] || y.k)}</i>` : ""}</button>` : "";
    return `<div class="sh-m sh-o">${cip}${govde}${x.c ? '<span class="sh-yaziyor" aria-label="Yazıyor"><i></i><i></i><i></i></span>' : ""}<small>${shSaat(x.z)}${et}</small></div>`;
  }
  let t = x.r === "u" ? String(x.t).replace(/^\[uzak\]\s*/, "") : x.t;
  // Ses mesajı: etiket + dosya satırı yerine "Ses 0:10" çipi, altında döküm
  let ses = "";
  t = t.replace(/\[uzak · ses(?: (\d+) sn)?\]\s*/g, (m, sn) => ((ses = `<span class="sh-ek">${ik("mikrofon", "mini")}Ses${sn ? " " + sure(+sn) : ""}</span>`), "")).replace(/^\(ses: [^)\n]+\)\s*$/gm, "");
  return `<div class="sh-m sh-sen ${x.r === "u" ? "uzak" : ""}">${ses}${shMd(t)}<small>${x.r === "u" ? ik("telefon", "mini") : ""}${shSaat(x.z)}${x.a === "sirada" ? " · sırada" : ""}</small></div>`;
}
// Gönderilen, henüz sohbette görünmeyen mesajlar (gönderiliyor / bekliyor / döküm)
function shBekleyenHtml(k) {
  const s = k.sonuc;
  const d = !s ? (acik() ? ["calis", "doner", "Gönderiliyor"] : ["kumsaat", "", "Merkez açılınca gidecek"]) : !s.ok ? ["hayir", "kirmizi", s.hata || "Gitmedi"] : s.bekliyor ? ["kumsaat", "sari", "Bekliyor"] : ["evet", "", "İletildi"];
  return `<div class="sh-m sh-sen bekleyen">${k.metin ? `<p>${esc(k.metin)}</p>` : ""}${(k.ekOzet || []).map((e) => `<span class="sh-ek">${ik(e.tur === "ses" ? "mikrofon" : "foto", "mini")}${esc(e.ad)}</span>`).join("")}${(s?.dokum || []).map((t) => `<p class="sh-dokum">${ik("mikrofon", "mini")}${esc(t || "…")}</p>`).join("")}<small class="${d[1] === "doner" ? "" : d[1]}">${ik(d[0], "mini " + d[1])}${esc(d[2])}</small></div>`;
}
const shDugum = new Map();
function shCiz(kaydir = true) {
  const akis = $("#sh-akis");
  if (!akis) return;
  const altta = akis.scrollHeight - akis.scrollTop - akis.clientHeight < 160;
  const l = [...S.sh.m.values()].sort((a, b) => a.i - b.i);
  // Gönderdiğin mesaj sohbette göründüyse bekleyenden düşer
  for (const k of shBekleyen()) {
    const z = new Date(k.zaman).getTime() - 120e3;
    const parca = String(k.metin || "").slice(0, 40);
    if (l.some((x) => x.r === "u" && new Date(x.z).getTime() >= z && (parca ? x.t.includes(parca) : /\[uzak · ses|!\[foto/.test(x.t)))) k.shGoruldu = true;
  }
  LS.yaz("mz-komut", S.komutlar);
  const ust = S.sh.yok === "kopru" ? bos("baglan", "Köprü güncellemesi gerekiyor") : S.sh.yok === "bos" ? bos("sohbet", "Sohbet henüz gelmedi") : !l.length ? `<div class="bos"><span class="yukleniyor"></span></div>` : "";
  const enEski = l[0]?.i ?? 0;
  const html = [`<div class="sh-bas">${enEski > 0 ? `<button class="btn" data-e="sh-eski">${ik("yukari")}<span>Önceki mesajlar</span><b class="say">${enEski}</b></button>` : ust}</div>`];
  const yeni = [];
  for (const x of l) {
    const anah = x.i + "|" + x.t.length + "|" + (x.c || "") + "|" + (x.a || "") + "|" + x.t.slice(-40) + "|" + JSON.stringify([x.y, x.e, S.shVar[x.id], (x.v || []).map((v) => [v.c, (v.t || "").length, v.h])]);
    let d = shDugum.get(x.i);
    if (!d || d.anah !== anah) {
      const el = document.createElement("div");
      el.innerHTML = shMesajHtml(x);
      d = { anah, el: el.firstElementChild };
      shDugum.set(x.i, d);
    }
    yeni.push(d.el);
  }
  const bek = shBekleyen().slice().reverse();
  const sonC = l.at(-1);
  const bekleyor = bek.some((k) => k.sonuc?.ok && !k.sonuc.bekliyor) && !(sonC?.r === "c" && sonC.c);
  // DOM: üst + mesaj düğümleri (değişmeyen düğüme dokunulmaz) + bekleyenler
  akis.querySelector(".sh-bas")?.remove();
  akis.querySelector(".sh-son")?.remove();
  const bas = document.createElement("div");
  bas.innerHTML = html[0];
  akis.prepend(bas.firstElementChild);
  const mevcut = [...akis.children].filter((c) => !c.classList.contains("sh-bas"));
  if (mevcut.length !== yeni.length || mevcut.some((c, i) => c !== yeni[i])) {
    for (const c of mevcut) c.remove();
    akis.append(...yeni);
  }
  const son = document.createElement("div");
  son.className = "sh-son";
  son.innerHTML = bek.map(shBekleyenHtml).join("") + (bekleyor || (S.sh.yz && !(sonC?.c)) ? '<div class="sh-m sh-o"><span class="sh-yaziyor" aria-label="Yazıyor"><i></i><i></i><i></i></span></div>' : "");
  akis.append(son);
  if (kaydir && (altta || S.sh.altaKay)) { akis.scrollTop = akis.scrollHeight; S.sh.altaKay = false; }
  navCiz();
}
function shSayfa() {
  return `<div class="sh" id="sh"><div class="sh-akis" id="sh-akis" aria-live="polite"></div></div>`;
}
// Sohbet açıkken yoklama: cevap yazılırken / bekleyen mesaj varken 4 sn, değilse 12 sn
setInterval(() => {
  if (S.sekme !== "sohbet" || document.hidden || !oturum.al() || !depo) return;
  const sik = S.sh.yz || shBekleyen().length;
  if (Date.now() - S.sh.sonOku > (sik ? 4e3 : 12e3)) shYukle();
}, 2000);

// Mesaj gönder: önce ekler köprüye (base64, foto ≤ 1600 px jpg, ses ≤ 10 dk), sonra tek "calis" komutu
const b64 = (blob) => new Promise((coz, red) => { const r = new FileReader(); r.onload = () => coz(String(r.result).split(",")[1] || ""); r.onerror = red; r.readAsDataURL(blob); });
let gonderiyor = false;
async function mesajGonder() {
  const ta = $("#komut");
  const m = ta.value.trim();
  if (S.kayit) return tost(ik("mikrofon") + "Önce kaydı bitir", true);
  if (!m && !S.ekler.length) return ta.focus();
  if (gonderiyor) return;
  gonderiyor = true;
  const btn = $("#komut-form .gonder");
  btn.classList.add("bekle");
  try {
    const yuk = [];
    for (const e of S.ekler) {
      e.durum = "yukleniyor";
      ekCiz();
      const j = await depo.cagir("gelen_yukle", { ad: e.ad, mime: e.mime, veri: await b64(e.blob) });
      yuk.push({ id: j.id, tur: e.tur, mime: e.mime, ...(e.sure ? { sure: Math.round(e.sure) } : {}) });
      e.durum = "tamam";
    }
    const ekOzet = S.ekler.map((e) => ({ tur: e.tur, ad: e.tur === "ses" ? `Ses ${sure(e.sure)}` : "Foto" }));
    await komut("calis", { metin: m, ...(yuk.length ? { ekler: yuk } : {}) }, m || ekOzet.map((e) => e.ad).join(", "));
    Object.assign(S.komutlar[0], { metin: m, ekOzet, shGoster: 1 });
    LS.yaz("mz-komut", S.komutlar);
    for (const e of S.ekler) if (e.url) URL.revokeObjectURL(e.url);
    S.ekler = [];
    ekCiz();
    ta.value = "";
    LS.sil("mz-taslak");
    boyutla(ta);
    if (S.sekme !== "sohbet") location.hash = "#sohbet";
    S.sh.altaKay = true;
    shCiz();
    setTimeout(() => shYukle(), 3000);
  } catch (x) {
    for (const e of S.ekler) if (e.durum === "yukleniyor") e.durum = "";
    ekCiz();
    tost(ik("hayir") + "Gönderilemedi", true, x.message === "islem" ? "Köprü güncellemesi gerekiyor" : x.message);
  } finally {
    gonderiyor = false;
    btn.classList.remove("bekle");
  }
}
const sure = (sn) => { sn = Math.round(sn || 0); return `${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, "0")}`; };
function ekCiz() {
  const el = $("#ek-satir");
  if (!el) return;
  el.hidden = !S.ekler.length;
  el.innerHTML = S.ekler.map((e, i) => `<span class="ek ${e.tur} ${e.durum || ""}">${e.tur === "foto" ? `<img src="${e.url}" alt="">` : `${ik("mikrofon")}<b>${sure(e.sure)}</b>`}${e.durum === "yukleniyor" ? '<span class="yukleniyor"></span>' : `<button type="button" class="ek-sil" data-e="ek-sil" data-i="${i}" aria-label="Kaldır">${ik("kapat")}</button>`}</span>`).join("");
}
// Foto: ≤ 1600 px, jpeg 0.85 (telefon fotoğrafı köprüye hızlı gider)
async function fotoKucult(f) {
  let w, h, kaynak;
  try { kaynak = await createImageBitmap(f, { imageOrientation: "from-image" }); w = kaynak.width; h = kaynak.height; }
  catch { kaynak = await new Promise((coz, red) => { const im = new Image(); im.onload = () => coz(im); im.onerror = red; im.src = URL.createObjectURL(f); }); w = kaynak.naturalWidth; h = kaynak.naturalHeight; }
  const o = Math.min(1, 1600 / Math.max(w, h));
  const c = document.createElement("canvas");
  c.width = Math.round(w * o);
  c.height = Math.round(h * o);
  c.getContext("2d").drawImage(kaynak, 0, 0, c.width, c.height);
  return new Promise((coz) => c.toBlob(coz, "image/jpeg", 0.85));
}
async function fotoEkle(dosyalar) {
  for (const f of [...(dosyalar || [])].slice(0, 6 - S.ekler.length)) {
    if (!/^image\//.test(f.type)) continue;
    try {
      const blob = await fotoKucult(f);
      S.ekler.push({ tur: "foto", blob, mime: "image/jpeg", ad: `foto-${Date.now()}.jpg`, url: URL.createObjectURL(blob) });
    } catch { tost(ik("hayir") + "Foto açılamadı", true); }
  }
  ekCiz();
  $("#komut")?.focus({ preventScroll: true });
}
// Ses kaydı: dokun başlat / Bitti; en çok 10 dk; webm/opus (iOS'ta mp4/aac), 32 kbps
async function sesBasla() {
  if (S.kayit) return;
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return tost(ik("hayir") + "Ses kaydı yok", true, "Tarayıcı desteklemiyor");
  let akim;
  try { akim = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
  catch { return tost(ik("hayir") + "Mikrofon izni yok", true); }
  const tip = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg;codecs=opus"].find((t) => MediaRecorder.isTypeSupported?.(t)) || "";
  const r = new MediaRecorder(akim, { ...(tip ? { mimeType: tip } : {}), audioBitsPerSecond: 32000 });
  const k = { r, akim, bas: Date.now(), parca: [], iptal: false };
  r.ondataavailable = (e) => e.data?.size && k.parca.push(e.data);
  r.onstop = () => {
    akim.getTracks().forEach((t) => t.stop());
    clearInterval(k.z);
    S.kayit = null;
    kayitCiz();
    if (k.iptal || !k.parca.length) return;
    const mime = (r.mimeType || tip || "audio/webm").split(";")[0];
    const blob = new Blob(k.parca, { type: mime });
    S.ekler.push({ tur: "ses", blob, mime, ad: `ses-${Date.now()}.${/mp4/.test(mime) ? "m4a" : /ogg/.test(mime) ? "ogg" : "webm"}`, sure: (Date.now() - k.bas) / 1000 });
    ekCiz();
  };
  S.kayit = k;
  r.start(1000);
  k.z = setInterval(() => { if ((Date.now() - k.bas) / 1000 >= 600) sesBitir(); else kayitCiz(); }, 250);
  kayitCiz();
}
function sesBitir(iptal = false) {
  if (!S.kayit) return;
  S.kayit.iptal = iptal;
  try { S.kayit.r.stop(); } catch { S.kayit = null; kayitCiz(); }
}
function kayitCiz() {
  const el = $("#kayit");
  if (!el) return;
  const k = S.kayit;
  $("#komut-form").classList.toggle("kayitta", !!k);
  el.hidden = !k;
  if (k) el.innerHTML = `<button type="button" class="btn" data-e="ses-iptal" aria-label="Kaydı sil">${ik("kapat")}</button><span class="kayit-sure"><i></i>${sure((Date.now() - k.bas) / 1000)}<small>/ 10:00</small></span><button type="button" class="btn ana" data-e="ses-bitir">${ik("evet")}<span>Bitti</span></button>`;
}

// Klavye (kullanıcı 2026-12-05: "yazarken alt menü ekranın ortasına geliyor"): yazı kutusu klavyenin hemen üstünde, alt menü gizli.
// Kullanıcı 2026-12-06 (iPhone): "klavye görünüyor ama yazı kutusu görünmüyor". iOS Safari interactive-widget'ı desteklemez: düzen alanı
// küçülmez, klavye açılınca GÖRÜNÜR alan aşağı kayar (visualViewport.offsetTop > 0). position:fixed öğeler düzen alanına bağlı kaldığı için
// "bottom: klavye yüksekliği" kutuyu görünür alanın dışına itiyordu. Çözüm: yazı alanı odaktayken (html.vv) dock, başlık ve sohbet akışı
// doğrudan görünür alana göre konumlanır: --vvt (offsetTop) + --vvh (yükseklik). Android'de (resizes-content) offsetTop 0, vvh = innerHeight
// → aynı sonuç. Odak yokken klasik bottom:0 (iOS 26'da klavye kapanınca offsetTop'un 0'a dönmemesi hatası kutuyu havada bırakmasın).
function klavyeIzle() {
  const kok = document.documentElement;
  let oncekiAcik = false;
  const f = () => {
    const vv = window.visualViewport;
    if (!vv) return;
    const yazi = !!document.activeElement?.matches?.("textarea, input:not([type=checkbox]):not([type=file]):not([type=date]), [contenteditable=true]");
    const dokunma = matchMedia("(pointer:coarse)").matches;
    const gizlenen = window.innerHeight - vv.height; // iOS: klavye + form çubuğu (düzen alanı küçülmez)
    const acik = yazi && dokunma && (gizlenen > 80 || vv.height < window.screen.height * 0.75);
    // Yakınlaştırılmışken (scale > 1) izleme yok: kutu görünür alanın ölçeğiyle büyümez
    const izle = acik && vv.scale < 1.05;
    kok.classList.toggle("klavye", acik);
    kok.classList.toggle("vv", izle);
    if (izle) {
      kok.style.setProperty("--vvt", Math.max(0, Math.round(vv.offsetTop)) + "px");
      kok.style.setProperty("--vvh", Math.round(vv.height) + "px");
    }
    if (acik && S.sekme === "sohbet") {
      const a = $("#sh-akis");
      // Klavye ilk açıldığında akış en alta (son mesaj yazı kutusunun hemen üstünde); sonra yalnız alttaysa alta yapışık kalır
      if (a && (!oncekiAcik || a.scrollHeight - a.scrollTop - a.clientHeight < 240)) requestAnimationFrame(() => (a.scrollTop = a.scrollHeight));
    }
    // Çekmecedeki not kutusu yapışkan düğme çubuğunun arkasında kalmasın: klavye açılınca ortaya
    if (acik && !oncekiAcik) cekmeceOdakGoster();
    oncekiAcik = acik;
  };
  window.visualViewport?.addEventListener("resize", f);
  window.visualViewport?.addEventListener("scroll", f);
  document.addEventListener("focusin", () => { f(); setTimeout(f, 60); setTimeout(f, 350); if (kok.classList.contains("klavye")) setTimeout(cekmeceOdakGoster, 350); });
  document.addEventListener("focusout", () => setTimeout(() => {
    f();
    // iOS: klavye kapanınca kalan kaymayı sıfırla
    if (!kok.classList.contains("klavye") && S.sekme === "sohbet" && window.scrollY) window.scrollTo(0, 0);
  }, 60));
  // iOS: Sohbet'te belge kaymaz; Safari odakta düzen alanını kaydırırsa geri al (kutu zaten görünür alana göre konumlu)
  window.addEventListener("scroll", () => { if (kok.classList.contains("klavye") && S.sekme === "sohbet" && window.scrollY) { window.scrollTo(0, 0); f(); } });
  f();
}
function cekmeceOdakGoster() {
  const el = document.activeElement;
  if (el?.closest?.(".cekmece-ic") && el.matches("textarea, input")) requestAnimationFrame(() => el.scrollIntoView({ block: "center" }));
}

// ---------- İş sırası (kullanıcı 2026-12-05: "Çalış dediğimde neler çalışacak, hangi sırada görevler yapılacak … başka işi en öne
// ya da ilk 5 sıraya aldıracağım … 'şu 3 işi yap' diyebilmeliyim") ----------
// Veri Merkez'in iş sırası (durum.sira): çalışanlar, sıra (n = yer), çıkarılanlar, son bitenler + sıra dışı çalışan ajanlar (dg).
// Komutlar: sira-tasi {is, konum} · sira-calistir {ids} · sira-cikar/geri/durdur {is}. Merkez işleyene kadar (bilgisayar kapalıysa
// açılana kadar) iyimser görüntü: S.siraOps komutun sonucu + daha yeni durum gelene kadar uygulanır.
const CALISAN_D = ["calisiyor", "bekliyor-yanit"];
const SIRA_TUR = { revize: ["revize", "Revize"], paylasim: ["yayin", "Paylaşım"], yapilacak: ["is", "İş"], "kurgu-revize": ["kurgu", "Kurgu revize"], komut: ["gonder", "Mesaj"], not: ["kalem", "Not"], metin: ["metin", "Metin notu"], karar: ["soru", "Karar"] };
const SIRA_D = { sirada: ["saat", "gri", "Sırada"], calisiyor: ["calis", "mavi doner", "Çalışıyor"], iletildi: ["gonder", "mavi", "İletildi"], "bekliyor-yanit": ["soru", "sari", "Yanıt bekliyor"], bitti: ["evet", "yesil", "Bitti"], hata: ["hayir", "kirmizi", "Hata"], durduruldu: ["dur", "sari", "Durduruldu"], cikarildi: ["arsiv", "gri", "Çıkarıldı"], iptal: ["yasak", "kirmizi", "İstenmiyor"] };
S.siraOps = LS.al("mz-sira-ops", []);
S.siraSec = new Set(LS.al("mz-sira-sec", []));
const siraSecYaz = () => LS.yaz("mz-sira-sec", [...S.siraSec]);
// Merkez'in işlediği ve yeni durumda görünen işlemler düşer
function siraOpsTemizle() {
  const z = new Date(S.durum?.zaman || 0).getTime();
  const once = S.siraOps.length;
  S.siraOps = S.siraOps.filter((o) => {
    if (!o.kid && S.bek.some((b) => b.lid === o.lid)) return true; // henüz gönderilmedi
    const k = S.komutlar.find((x) => x.id === o.kid);
    if (!k) return Date.now() - o.z < 864e5;
    if (!k.sonuc) return true;
    return k.sonuc.ok && z <= new Date(k.islendi || k.sz || 0).getTime();
  });
  if (S.siraOps.length !== once) LS.yaz("mz-sira-ops", S.siraOps);
}
function siraIsler() {
  const l = (S.durum?.sira?.is || []).map((x) => ({ ...x }));
  const bul = (id) => l.find((x) => x.id === String(id));
  for (const o of S.siraOps) {
    if (o.ic && o.op === "istemiyorum") for (const y of l) if (y.ic === o.ic && !y.il) (y.d = "iptal"), (y.yb = 1);
    const x = bul(o.is);
    if (o.op === "calistir") { for (const id of o.ids || []) { const y = bul(id); if (y?.d === "sirada") (y.tek = 1), (y.yb = 1); } continue; }
    if (!x) continue;
    x.yb = 1;
    if (o.op === "tasi" && x.d === "sirada") {
      const sira = l.filter((y) => y.d === "sirada" && y !== x);
      const k = Math.max(1, Math.min(sira.length + 1, o.konum));
      l.splice(l.indexOf(x), 1);
      const hedef = sira[k - 1];
      l.splice(hedef ? l.indexOf(hedef) : l.length, 0, x);
    } else if (o.op === "cikar" && x.d === "sirada") x.d = "cikarildi";
    else if (o.op === "geri" && x.d === "cikarildi") x.d = "sirada";
    else if (o.op === "geri" && ["hata", "durduruldu", "bekliyor-yanit"].includes(x.d)) { x.d = "sirada"; l.splice(l.indexOf(x), 1); l.push(x); }
    else if (o.op === "durdur" && CALISAN_D.includes(x.d)) x.d = "durduruldu";
    else if (o.op === "devam" && x.d === "durduruldu") x.d = "calisiyor";
    else if (o.op === "istemiyorum" && x.d !== "iptal") x.d = "iptal";
  }
  let n = 0;
  for (const x of l) if (x.d === "sirada") x.n = ++n;
  return l;
}
const siraBul = (id) => siraIsler().find((x) => x.id === String(id));
// Sıra işlemi: tek dokunuş, iyimser görüntü + Geri al (lid = panel işlem kimliği; köprüye gidince kid eklenir)
async function siraKomut(op, govde, ozet, html = "") {
  const tur = ["durdur", "devam", "istemiyorum", "istemiyorum-geri"].includes(op) ? op : "sira-" + op;
  const lid = await komut(tur, govde, ozet);
  S.siraOps.push({ lid, op, is: govde.is, c: govde.calisma, g: govde.gorev, ic: govde.icerik, konum: govde.konum, ids: govde.ids, z: Date.now() });
  LS.yaz("mz-sira-ops", S.siraOps);
  ciz();
  if (html && islemBul(lid)) geriTost(lid, html, { sira: 1 });
  return lid;
}
// Sıra dışı çalışan görevler (Merkez yöneticisinin açtıkları) + iyimser durdur / devam / istemiyorum
function digerler() {
  const l = (S.durum?.sira?.dg || []).map((r) => ({ ...r }));
  for (const o of S.siraOps) {
    const r = l.find((y) => (o.c && y.c === o.c) || (o.g && y.g === o.g));
    if (!r) continue;
    r.yb = 1;
    if (o.op === "durdur" && !r.d) r.d = "durduruldu";
    else if (o.op === "devam" && r.d === "durduruldu") r.d = "";
    else if (o.op === "istemiyorum") r.d = "iptal";
    else if (o.op === "istemiyorum-geri" && r.d === "iptal") r.d = "durduruldu";
  }
  return l.filter((r) => r.d !== "iptal");
}
// Durdur / Devam ettir / İstemiyorum düğmeleri — her yerde aynı ad ve ikon. h: { is } | { calisma } | { gorev } | { icerik }
const hAttr = (h) => Object.entries(h).filter(([, v]) => v).map(([k, v]) => `data-h-${k}="${esc(v)}"`).join(" ");
const durdurBtn = (h, cls = "") => `<button class="btn kirmizi ${cls}" data-e="is-durdur" ${hAttr(h)}>${ik("dur")}<span>Durdur</span></button>`;
const devamBtn = (h, cls = "ana") => `<button class="btn ${cls}" data-e="is-devam" ${hAttr(h)}>${ik("basla")}<span>Devam ettir</span></button>`;
const istBtn = (h, cls = "") => `<button class="btn kirmizi ist ${cls}" data-e="is-istemiyorum" ${hAttr(h)}>${ik("yasak")}<span>İstemiyorum</span></button>`;
const hAd = (h) => (h.is ? siraBul(h.is)?.b : h.calisma ? digerler().find((r) => r.c === h.calisma)?.b : h.gorev ? (S.durum?.uretim || []).find((g) => g.id === h.gorev)?.b : kart(h.icerik)?.b) || "İş";
const hOku = (ds) => Object.fromEntries(["is", "calisma", "gorev", "icerik"].filter((k) => ds["h" + k[0].toUpperCase() + k.slice(1)]).map((k) => [k, ds["h" + k[0].toUpperCase() + k.slice(1)]]));
const siraDurumEt = (x) => {
  const d = x.d === "calisiyor" && x.il ? "iletildi" : x.d;
  const [a, c, ad] = SIRA_D[d] || SIRA_D.sirada;
  return `<span class="durum ${c.replace(" doner", "")}">${ik(a, c.includes("doner") ? "doner" : "")}${ad}</span>`;
};
const siraKapak = (x) => {
  const c = x.ic && kart(x.ic);
  const kr = x.kr && kurguBul(x.kr);
  const [ti] = SIRA_TUR[x.t] || ["is"];
  return c?.m || kr?.m ? kp(c?.m || kr.m, c?.t || "video", "mini kare") : `<span class="tur kare" title="${esc((SIRA_TUR[x.t] || [, x.t])[1])}">${ik(ti)}</span>`;
};
function siraMeta(x) {
  const [ti, ta] = SIRA_TUR[x.t] || ["is", x.t];
  const p = [];
  if (!S.kanal && x.k) p.push(rozet(x.k));
  p.push(`<span class="tur-et">${ik(ti, "mini")}${esc(ta)}</span>`);
  if (x.v) p.push(`<span class="tur-et" title="Video ajanı: aynı anda en çok ${S.durum.sira?.sn?.gpu || 2}">${ik("video", "mini")}Video</span>`);
  if (x.pl?.length) p.push(`<span class="pler">${x.pl.map((q) => `<span class="plc" title="${esc(plAd(q))}">${pik(q)}</span>`).join("")}</span>`);
  if (x.h && x.d === "sirada") p.push(`<span class="tur-et sec-et" title="Şimdi paylaş: zamanlama yok, hemen yayınlanır">${ik("yayin", "mini")}Şimdi</span>`);
  if (x.tek && x.d === "sirada") p.push(`<span class="tur-et sec-et" title="Çalış kapalı olsa da başlar">${ik("basla", "mini")}Seçildi</span>`);
  if (x.bk === "revize") p.push(`<span class="tur-et" title="Önce revize bitmeli">${ik("revize", "mini")}Revize önce</span>`);
  if (x.yb) p.push(`<span class="tur-et bek" title="${acik() ? "Merkez işliyor" : "Merkez açılınca işlenecek"}">${ik("kumsaat", "mini")}Bekliyor</span>`);
  return p.join("");
}
// Çalışan / durdurulan satırda "ne zamandır" (başlangıç ya da durdurulma)
const suredir = (x) => (CALISAN_D.includes(x.d) && x.bz ? `<span class="sure" title="Başladı ${esc(new Date(x.bz).toLocaleString("tr-TR"))}">${ik("saat", "mini")}${zaman(x.bz)}</span>` : x.d === "durduruldu" && x.fz ? `<span class="sure" title="Durduruldu ${esc(new Date(x.fz).toLocaleString("tr-TR"))}">${ik("saat", "mini")}${zaman(x.fz)}</span>` : "");
// Satırda tek hızlı düğme: çalışırken Durdur (kare), durunca Devam (oynat); iki dokunuşla
const hizliBtn = (h, d) => (CALISAN_D.includes(d) || !d ? `<button class="ib hizli kirmizi" data-e="is-durdur" ${hAttr(h)} title="Durdur" aria-label="Durdur">${ik("dur")}</button>` : d === "durduruldu" ? `<button class="ib hizli" data-e="is-devam" ${hAttr(h)} title="Devam ettir" aria-label="Devam ettir">${ik("basla")}</button>` : "");
function siraSatir(x) {
  const sirada = x.d === "sirada";
  const secili = S.siraSec.has(x.id);
  const canli = CALISAN_D.includes(x.d) || x.d === "durduruldu";
  return `<div class="satir sira-satir ${secili ? "secili" : ""} ${x.yb ? "yb" : ""}" data-sira="${esc(x.id)}" ${sirada ? `data-n="${x.n}" draggable="true"` : ""}>
      ${sirada ? `<button class="sec-kutu ${secili ? "secili" : ""}" data-e="sira-sec" data-id="${esc(x.id)}" role="checkbox" aria-checked="${secili}" aria-label="Seç: ${esc(x.b)}">${ik("evet")}</button><span class="sira-no" title="Sıra ${x.n} · #${esc(x.id)}">${x.n}</span>` : ""}
      <button class="sira-ana" data-e="sira-ac" data-id="${esc(x.id)}">
        ${siraKapak(x)}
        <span class="gov"><b title="${esc(x.b)}">${esc(x.b || "#" + x.id)}</b><span class="satir-meta">${sirada ? "" : siraDurumEt(x)}${suredir(x)}${siraMeta(x)}</span>${farkli(x.b, x.s) && CALISAN_D.includes(x.d) ? `<small>${esc(x.s)}</small>` : ""}</span>
      </button>
      ${sirada ? `<span class="sira-ok" aria-hidden="true">${ik("tutamak")}</span>` : ""}
      ${canli && (CALISAN_D.includes(x.d) || x.ca) ? hizliBtn({ is: x.id }, x.d) : ""}
    </div>`;
}
function digerSatir(r) {
  const d = r.d || "calisiyor";
  return `<div class="satir sira-satir ${r.yb ? "yb" : ""}"><button class="sira-ana" data-e="sira-ac" data-dg="${esc(r.c)}">
      <span class="ajan kare">${esc(r.i || "•")}</span>
      <span class="gov"><b title="${esc(r.b)}">${esc(r.b)}</b><span class="satir-meta">${siraDurumEt({ d })}${suredir({ d, bz: r.bz, fz: r.fz })}${!S.kanal && r.k ? rozet(r.k) : ""}<span class="tur-et" title="Sıradan başlamadı">${ik("is", "mini")}${esc(r.a)}</span>${r.v ? `<span class="tur-et">${ik("video", "mini")}Video</span>` : ""}${r.yb ? `<span class="tur-et bek">${ik("kumsaat", "mini")}Bekliyor</span>` : ""}</span>${farkli(r.b, r.s) && !r.d ? `<small>${esc(r.s)}</small>` : ""}</span>
    </button>${hizliBtn({ calisma: r.c }, r.d)}</div>`;
}
function siraCiz() {
  const sr = S.durum.sira;
  if (!sr) return bos("sira", "Merkez güncellemesi gerekiyor");
  siraOpsTemizle();
  const hepsi = siraIsler().filter((x) => !S.kanal || x.k === S.kanal);
  const sira = hepsi.filter((x) => x.d === "sirada");
  for (const id of [...S.siraSec]) if (!sira.some((x) => x.id === id)) S.siraSec.delete(id);
  const calisan = hepsi.filter((x) => CALISAN_D.includes(x.d));
  const dgHepsi = digerler().filter((r) => !S.kanal || r.k === S.kanal);
  const dg = dgHepsi.filter((r) => !r.d);
  const durdu = [...hepsi.filter((x) => x.d === "durduruldu").map(siraSatir), ...dgHepsi.filter((r) => r.d === "durduruldu").map(digerSatir)];
  const cikan = hepsi.filter((x) => x.d === "cikarildi");
  const biten = hepsi.filter((x) => ["bitti", "hata"].includes(x.d));
  const ku = sr.ku || {}, sn = sr.sn || { gpu: 2, cpu: 2 };
  const ust = `<div class="sira-ust"><span class="calis-yer" data-calis>${calisHtml()}</span>
      <span class="slot" title="Aynı anda en çok ${sn.gpu} video ajanı">${ik("video", "mini")}Video <b>${ku.gpu ?? 0}/${sn.gpu}</b></span>
      <span class="slot" title="Aynı anda en çok ${sn.cpu} GPU'suz iş">${ik("is", "mini")}Diğer <b>${ku.cpu ?? 0}/${sn.cpu}</b></span></div>`;
  if (!hepsi.length && !dgHepsi.length) return ust + bosBolum("sira", "Sıra boş");
  // Çalışanlar: sıradan başlayan + sıra dışı (Merkez yöneticisinin açtığı) tüm görevler; Durduruldu: Devam ettir bekleyenler
  return `${ust}
    ${calisan.length + dg.length ? `<h2 class="grup-bas">Çalışanlar<span>${calisan.length + dg.length}</span></h2><div class="liste">${calisan.map(siraSatir).join("")}${dg.map(digerSatir).join("")}</div>` : ""}
    ${durdu.length ? `<h2 class="grup-bas">Durduruldu<span>${durdu.length}</span></h2><div class="liste">${durdu.join("")}</div>` : ""}
    <h2 class="grup-bas">Sırada<span>${sira.length}</span></h2>
    <div class="liste sira-liste" id="sira-liste">${sira.map(siraSatir).join("") || `<div class="bos ince">${ik("sira")}<b>Sıra boş</b></div>`}</div>
    ${cikan.length ? `<details class="sira-katla"><summary class="grup-bas">Çıkarılan<span>${cikan.length}</span>${ik("asagi", "ok")}</summary><div class="liste">${cikan.map(siraSatir).join("")}</div></details>` : ""}
    ${biten.length ? `<details class="sira-katla"><summary class="grup-bas">Biten<span>${biten.length}</span>${ik("asagi", "ok")}</summary><div class="liste">${biten.map(siraSatir).join("")}</div></details>` : ""}`;
}
// Seçim çubuğu (dock'un üstünde): Seçilenleri çalıştır (n) · En öne · Temizle
function siraSecimCiz() {
  let el = $("#sira-secim");
  const n = S.sekme === "sira" && S.durum ? S.siraSec.size : 0;
  if (!n) { if (el) el.hidden = true; return; }
  if (!el) { el = document.createElement("div"); el.id = "sira-secim"; el.className = "sira-secim"; $("#uyg").append(el); }
  el.hidden = false;
  const h = `<button class="btn" data-e="sira-sec-temizle" title="Seçimi temizle" aria-label="Seçimi temizle">${ik("kapat")}</button><button class="btn" data-e="sira-sec-one">${ik("yukari")}<span>En öne</span></button><button class="btn ana" data-e="sira-sec-calistir">${ik("basla")}<span>Seçilenleri çalıştır</span><b class="say">${n}</b></button>`;
  if (el.dataset.son !== h) { el.innerHTML = h; el.dataset.son = h; }
}
// Sıra dışı çalışan / durdurulan görev: başlık, kanal, ajan, ne zamandır, son adım · Durdur / Devam ettir · İstemiyorum
function calisanAc(c) {
  const r = digerler().find((x) => x.c === c);
  if (!r) return;
  S.acik = "dg:" + c;
  const d = r.d || "calisiyor";
  const h = { calisma: r.c };
  const dugmeler = r.d === "durduruldu" ? [devamBtn(h), istBtn(h)] : [durdurBtn(h), istBtn(h)];
  cekmeceAc(`<div class="baslik-satir"><b>${esc(r.b)}</b><div class="ic-meta">${siraDurumEt({ d })}${suredir({ d, bz: r.bz, fz: r.fz })}${r.k ? rozet(r.k) : ""}<span class="tur-et">${ik("is", "mini")}${esc(r.a)}</span>${r.v ? `<span class="tur-et">${ik("video", "mini")}Video</span>` : ""}</div></div>
    ${farkli(r.b, r.s) && !r.d ? `<p class="ikincil">${esc(r.s)}</p>` : ""}
    ${!r.d && r.g ? `<div class="not-kutu"><textarea id="gorev-not" rows="2" placeholder="Bu göreve yaz" aria-label="Bu göreve yaz"></textarea><button class="ib dolu" data-e="gorev-not" data-id="${esc(r.g)}" title="Gönder" aria-label="Gönder">${ik("gonder")}</button></div>` : ""}
    <div class="yapiskan eylemler" style="--n:2">${dugmeler.join("")}</div>`, () => { if (!digerler().some((x) => x.c === c)) cekmeceKapat(); });
}
function siraAc(id, dgId) {
  if (dgId) return calisanAc(dgId);
  const x = siraBul(id);
  if (!x) return;
  S.acik = "sira:" + id;
  const sirada = x.d === "sirada";
  const c = x.ic && kart(x.ic);
  const top = siraIsler().filter((y) => y.d === "sirada").length;
  const h = { is: x.id };
  const dugmeler = sirada
    ? [`<button class="btn ana" data-e="sira-calistir" data-id="${esc(x.id)}">${ik("basla")}<span>Çalıştır</span></button>`, `<button class="btn" data-e="sira-cikar" data-id="${esc(x.id)}">${ik("arsiv")}<span>Çıkar</span></button>`, istBtn(h)]
    : CALISAN_D.includes(x.d)
      ? [durdurBtn(h), istBtn(h)]
      : x.d === "durduruldu"
        ? [...(x.ca ? [devamBtn(h)] : []), `<button class="btn ${x.ca ? "" : "ana"}" data-e="sira-geri" data-id="${esc(x.id)}">${ik("revize")}<span>Yeniden sıraya</span></button>`, istBtn(h)]
        : x.d === "cikarildi" || x.d === "hata"
          ? [`<button class="btn ana" data-e="sira-geri" data-id="${esc(x.id)}">${ik("revize")}<span>${x.d === "cikarildi" ? "Geri al" : "Yeniden sıraya"}</span></button>`, istBtn(h)]
          : [];
  cekmeceAc(`<div class="baslik-satir"><b>${esc(x.b || "#" + x.id)}</b><div class="ic-meta">${siraDurumEt(x)}${suredir(x)}${siraMeta(x)}</div></div>
    ${farkli(x.b, x.not) ? `<p class="ikincil">${esc(x.not)}</p>` : ""}
    ${farkli(x.b, x.s) && farkli(x.not, x.s) ? `<p class="ikincil">${esc(x.s)}</p>` : ""}
    ${sirada ? `<div class="sira-tasi">
      <span class="sira-yer"><small>Sıra</small><b>${x.n}</b><small>/ ${top}</small></span>
      <div class="sira-tasi-dug">
        <button class="btn" data-e="sira-tasi" data-id="${esc(x.id)}" data-k="1" ${x.n === 1 ? "disabled" : ""}>${ik("yukari")}<span>En öne</span></button>
        <button class="btn" data-e="sira-tasi" data-id="${esc(x.id)}" data-k="5" ${x.n <= 5 ? "disabled" : ""}><span>İlk 5'e</span></button>
        <button class="btn" data-e="sira-tasi" data-id="${esc(x.id)}" data-k="${x.n - 1}" ${x.n === 1 ? "disabled" : ""} title="Bir yukarı" aria-label="Bir yukarı">${ik("yukari")}</button>
        <button class="btn" data-e="sira-tasi" data-id="${esc(x.id)}" data-k="${x.n + 1}" ${x.n >= top ? "disabled" : ""} title="Bir aşağı" aria-label="Bir aşağı">${ik("asagi")}</button>
      </div>
      <form class="sira-n" data-id="${esc(x.id)}"><label>${ik("sira")}<input type="number" inputmode="numeric" min="1" max="${top}" placeholder="${x.n}" aria-label="Sıra numarası"></label><button class="btn">Sıraya taşı</button></form>
    </div>` : ""}
    ${c ? `<button class="satir ince" data-e="ic-ac" data-id="${esc(c.id)}">${kp(c.m, c.t, "mini")}<span class="gov"><small>İçerik</small><b>${esc(c.b)}</b></span>${ik("asagi", "sag-ok")}</button>` : ""}
    ${dugmeler.length ? `<div class="yapiskan eylemler" style="--n:${dugmeler.length}">${dugmeler.join("")}</div>` : ""}`);
  const f = $(".sira-n");
  if (f) f.onsubmit = (e) => { e.preventDefault(); const v = Number(f.querySelector("input").value); if (v >= 1) siraTasi(x.id, v); };
}
async function siraTasi(id, konum) {
  const x = siraBul(id);
  await siraKomut("tasi", { is: String(id), konum: Number(konum) }, `Sıra ${konum} · ${x?.b || "#" + id}`, ik("sira") + `Sıra ${konum}`);
  if (S.acik === "sira:" + id) siraAc(id);
}
// Sürükle-bırak (fare): bırakılan satırın yerine geçer
document.addEventListener("dragstart", (e) => {
  const r = e.target.closest?.(".sira-satir[draggable]");
  if (!r) return;
  S.surukle = r.dataset.sira;
  r.classList.add("tasiniyor");
  e.dataTransfer.effectAllowed = "move";
  e.dataTransfer.setData("text/plain", r.dataset.sira);
});
document.addEventListener("dragover", (e) => {
  const r = S.surukle && e.target.closest?.(".sira-satir[draggable]");
  if (!r || r.dataset.sira === S.surukle) return;
  e.preventDefault();
  for (const x of $$(".sira-satir.hedef")) if (x !== r) x.classList.remove("hedef");
  r.classList.add("hedef");
});
document.addEventListener("drop", (e) => {
  const r = S.surukle && e.target.closest?.(".sira-satir[draggable]");
  const id = S.surukle;
  if (!r) return;
  e.preventDefault();
  S.surukle = null;
  if (r.dataset.sira !== id) siraTasi(id, Number(r.dataset.n)).catch((x) => tost(ik("hayir") + "Hata", true, x.message));
  else ciz();
});
document.addEventListener("dragend", () => {
  if (!S.surukle && !$(".sira-satir.tasiniyor")) return;
  S.surukle = null;
  for (const x of $$(".sira-satir.tasiniyor, .sira-satir.hedef")) x.classList.remove("tasiniyor", "hedef");
  ciz();
});

// ---------- çekmece ----------
let cekmeceYenile = null;
let cekmeceOnce = null; // kapanınca odak açan öğeye döner
function cekmeceAc(html, yenile = null, sinif = "") {
  const c = $("#cekmece");
  if (!c.classList.contains("acik")) cekmeceOnce = document.activeElement;
  c.className = "cekmece acik " + sinif;
  c.setAttribute("aria-hidden", "false");
  c.innerHTML = `<div class="tutamak" data-e="kapat"></div><button class="ib kapat" data-e="kapat" title="Kapat" aria-label="Kapat">${ik("kapat")}</button><div class="cekmece-ic">${html}</div>`;
  $("#perde").classList.add("acik");
  cekmeceYenile = yenile;
  kapaklariBagla(c);
  gorselleriYukle(c);
  document.body.classList.add("kilit");
  c.querySelector(".kapat").focus({ preventScroll: true });
}
function cekmeceKapat() {
  const c = $("#cekmece");
  c.className = "cekmece";
  c.setAttribute("aria-hidden", "true");
  $("#perde").classList.remove("acik");
  cekmeceYenile = null;
  S.acik = null;
  document.body.classList.remove("kilit");
  setTimeout(() => { if (!c.classList.contains("acik")) c.innerHTML = ""; }, 260); // iframe'ler de kapanır
  if (cekmeceOnce?.isConnected) cekmeceOnce.focus({ preventScroll: true });
  cekmeceOnce = null;
}
const cekmeceBas = (baslik, sag = "") => `<div class="cekmece-bas"><h2>${baslik}</h2>${sag}</div>`;

// Oynatıcı: önce küçük kapak; dokununca Drive önizlemesi (iframe). Drive'da yoksa istenir; yasak klasördeyse ⊘.
const oynatici = (o, tur = "video") => {
  if (o.v) return `<div class="oynatici" data-e="oynat" data-v="${esc(o.v)}" data-yatay="${o.t === "uzun" || o.tur === "uzun" ? 1 : ""}" role="button" tabindex="0" aria-label="Oynat">${kp(o.m, tur, "genis")}<span class="oynat-btn">${ik("oynat")}</span></div>`;
  if (o.vk && !o.yk) return `<div class="oynatici" data-e="iste" data-vk="${esc(o.vk)}" role="button" tabindex="0" aria-label="${S.istendi[o.vk] ? "Önizleme hazırlanıyor" : "Önizleme iste"}" title="${S.istendi[o.vk] ? "Önizleme hazırlanıyor" : "Önizleme iste"}">${kp(o.m, tur, "genis")}<span class="oynat-btn ${S.istendi[o.vk] ? "bekle" : ""}">${ik(S.istendi[o.vk] ? "kumsaat" : "oynat")}</span></div>`;
  if (o.f) return `<div class="oynatici foto" data-f="${esc(o.f)}">${kp(o.m, "foto", "genis")}</div>`;
  return `<div class="oynatici">${kp(o.m, tur, "genis")}${o.yk ? `<span class="oynat-btn soluk" title="Önizlenemez">${ik("yasak")}</span>` : ""}</div>`;
};
// Oynatıcı alt sayfası (kullanıcı 2026-12-06 iPhone: "İzleme aracı böyle bozuk ve kötü görünüyor, düzeltelim; düzgünce ekranın
// aşağısında görünsün mobil görünümde"): Drive önizleme iframe'i dar kapta videoyu kırpıp sola kaydırıyor, kontrolleri videonun
// ortasına basıyordu. Artık: ekranın altına oturan sayfa · tam başlık + net Kapat · video oranı korunur (9:16 yüksekliğe, 16:9
// genişliğe göre; kırpma yok) · yerel <video playsinline> + sade alt çubuk (oynat/duraklat, ilerleme, süre). Doğrudan akış
// açılmazsa (hata ya da 8 sn'de üst veri yok) aynı oranlı kutuda Drive önizlemesine düşer. Masaüstünde ortada pencere.
const sureYaz = (s) => (isFinite(s) && s >= 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");
let oynOlc = null;
const ATLA_IK = (y) => `<svg class="oyn-atla-ik" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${y > 0 ? ' transform="matrix(-1 0 0 1 24 0)"' : ""}><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 3.5V8h4.5"/></g><text x="12" y="15.6" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" stroke="none">10</text></svg>`;
function oynaticiAc(v, baslik, oran = 9 / 16) {
  oynaticiKapat();
  const akis = depo.akisUrl(v);
  const kok = document.createElement("div");
  kok.id = "oyn";
  kok.className = "oyn";
  kok.setAttribute("role", "dialog");
  kok.setAttribute("aria-modal", "true");
  kok.setAttribute("aria-label", baslik || "Video");
  kok.innerHTML = `<div class="oyn-perde" data-e="oyn-kapat"></div>
    <div class="oyn-sayfa">
      <div class="oyn-bas"><b>${esc(baslik || "Video")}</b><button class="oyn-kapat" data-e="oyn-kapat" title="Kapat" aria-label="Kapat">${ik("kapat")}</button></div>
      <div class="oyn-alan"><div class="oyn-kutu" style="--oran:${oran}">${akis ? `<video playsinline webkit-playsinline preload="auto" poster="${esc(depo.gorselUrl(v))}" src="${esc(akis)}"></video>` : ""}<span class="oyn-yuk"><span class="yukleniyor"></span></span></div></div>
      <div class="oyn-cubuk" ${akis ? "" : "hidden"}>
        <input type="range" class="oyn-ilerleme" min="0" max="1000" value="0" step="1" aria-label="İlerleme">
        <div class="oyn-alt">
          <span class="oyn-sure">0:00 / 0:00</span>
          <div class="oyn-orta">
            <button class="oyn-atla" data-s="-10" aria-label="10 sn geri" title="10 sn geri">${ATLA_IK(-1)}</button>
            <button class="oyn-oynat" aria-label="Oynat">${ik("oynat")}</button>
            <button class="oyn-atla" data-s="10" aria-label="10 sn ileri" title="10 sn ileri">${ATLA_IK(1)}</button>
          </div>
          <button class="oyn-hiz" aria-label="Hız" title="Hız">1x</button>
        </div>
      </div>
    </div>`;
  document.body.append(kok);
  document.body.classList.add("kilit");
  const kutu = kok.querySelector(".oyn-kutu");
  const video = kok.querySelector("video");
  const cubuk = kok.querySelector(".oyn-cubuk");
  const yuk = kok.querySelector(".oyn-yuk");
  // Kutu: oranı koruyarak kalan yüksekliğe sığar (başlık uzunsa video küçülür, sayfa taşmaz)
  oynOlc = () => {
    const sayfa = kok.querySelector(".oyn-sayfa");
    const vv = window.visualViewport;
    const yuks = (vv ? vv.height : innerHeight) - (innerWidth >= 760 ? 0.08 * innerHeight : 12);
    const st = getComputedStyle(sayfa);
    const dolgu = parseFloat(st.paddingTop) + parseFloat(st.paddingBottom) + 2 * parseFloat(st.rowGap || st.gap || 10);
    const yer = Math.max(160, yuks - dolgu - kok.querySelector(".oyn-bas").offsetHeight - (cubuk.hidden ? 0 : cubuk.offsetHeight));
    const o = parseFloat(kutu.style.getPropertyValue("--oran")) || oran;
    const gen = kok.querySelector(".oyn-alan").clientWidth;
    const w = Math.min(gen, yer * o);
    kutu.style.width = Math.round(w) + "px";
    kutu.style.height = Math.round(w / o) + "px";
  };
  oynOlc();
  const yedek = () => {
    // Doğrudan akış yok/açılmadı: Drive önizlemesi aynı oranlı kutuda (kendi kontrolleriyle)
    if (kutu.querySelector("iframe")) return;
    clearTimeout(zaman);
    video?.removeAttribute("src");
    video?.load?.();
    video?.remove();
    cubuk.hidden = true;
    kutu.insertAdjacentHTML("afterbegin", `<iframe src="${esc(depo.videoUrl(v))}" allow="autoplay; fullscreen" allowfullscreen referrerpolicy="no-referrer"></iframe>`);
    yuk.remove();
    oynOlc();
  };
  const zaman = 0; // Süreyle yedeğe düşme kaldırıldı (kullanıcı 2026-12-06 iPhone: yavaş yüklemede Drive oynatıcısı açılıyordu); yalnız 'error'
  if (!video) return yedek();
  const dugme = kok.querySelector(".oyn-oynat");
  const ilerleme = kok.querySelector(".oyn-ilerleme");
  const sure = kok.querySelector(".oyn-sure");
  let surukle = false;
  const yaz = () => {
    const d = video.duration;
    if (!surukle && isFinite(d) && d > 0) ilerleme.value = Math.round((video.currentTime / d) * 1000);
    ilerleme.style.setProperty("--y", (ilerleme.value / 10) + "%");
    sure.textContent = `${sureYaz(video.currentTime)} / ${sureYaz(d)}`;
  };
  const simge = () => { const o = video.paused || video.ended; dugme.innerHTML = ik(o ? "oynat" : "bekle"); dugme.setAttribute("aria-label", o ? "Oynat" : "Duraklat"); kok.classList.toggle("oynuyor", !o); };
  const degistir = () => (video.paused || video.ended ? video.play().catch(() => {}) : video.pause());
  video.addEventListener("loadedmetadata", () => {
    clearTimeout(zaman);
    if (video.videoWidth && video.videoHeight) kutu.style.setProperty("--oran", video.videoWidth / video.videoHeight);
    oynOlc();
    yaz();
  });
  video.addEventListener("canplay", () => yuk.remove(), { once: true });
  video.addEventListener("playing", () => yuk.remove(), { once: true });
  video.addEventListener("error", yedek);
  video.addEventListener("timeupdate", yaz);
  video.addEventListener("durationchange", yaz);
  video.addEventListener("play", simge);
  video.addEventListener("pause", simge);
  video.addEventListener("ended", simge);
  video.addEventListener("click", degistir);
  dugme.addEventListener("click", degistir);
  ilerleme.addEventListener("input", () => { surukle = true; const d = video.duration; if (isFinite(d)) { video.currentTime = (ilerleme.value / 1000) * d; } yaz(); });
  ilerleme.addEventListener("change", () => { surukle = false; });
  // Hız: 1x → 1.5x → 2x → 3x → 4x → 1x (son seçim hatırlanır)
  const hizDugme = kok.querySelector(".oyn-hiz");
  const HIZLAR = [1, 1.5, 2, 3, 4];
  let hiz = 1;
  const hizKur = (h) => {
    hiz = h;
    video.defaultPlaybackRate = h;
    video.playbackRate = h;
    hizDugme.textContent = h + "x";
    hizDugme.classList.toggle("acik", h !== 1);
    try { localStorage.setItem("oyn-hiz", String(h)); } catch {}
  };
  let kayitli = 1;
  try { kayitli = parseFloat(localStorage.getItem("oyn-hiz")); } catch {}
  hizKur(HIZLAR.includes(kayitli) ? kayitli : 1);
  video.addEventListener("loadedmetadata", () => { if (video.playbackRate !== hiz) video.playbackRate = hiz; });
  video.addEventListener("play", () => { if (video.playbackRate !== hiz) video.playbackRate = hiz; });
  hizDugme.addEventListener("click", () => hizKur(HIZLAR[(HIZLAR.indexOf(hiz) + 1) % HIZLAR.length]));
  // ±10 sn
  for (const b of kok.querySelectorAll(".oyn-atla")) {
    b.addEventListener("click", () => {
      const d = video.duration;
      const t = video.currentTime + Number(b.dataset.s);
      video.currentTime = Math.max(0, isFinite(d) ? Math.min(d - 0.05, t) : t);
      yaz();
    });
  }
  simge();
  // Dokunuşla açıldı: sesli başlatma izinli (iOS dahil)
  video.play().catch(() => { yuk.remove(); simge(); }); // otomatik başlatılamazsa kapak + oynat düğmesi görünür
}
function oynaticiKapat() {
  const kok = $("#oyn");
  if (!kok) return;
  const v = kok.querySelector("video");
  if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
  kok.remove();
  oynOlc = null;
  if (!$("#cekmece")?.classList.contains("acik")) document.body.classList.remove("kilit");
}
addEventListener("resize", () => oynOlc?.());
window.visualViewport?.addEventListener("resize", () => oynOlc?.());
function gorselleriYukle(kok) {
  for (const el of $$(".oynatici.foto[data-f]", kok)) {
    const img = new Image();
    img.onload = () => { el.querySelector(".kp")?.replaceWith(img); el.style.setProperty("--oran", img.naturalWidth / img.naturalHeight); el.dataset.oran = 1; };
    img.referrerPolicy = "no-referrer";
    img.src = depo.gorselUrl(el.dataset.f);
    img.className = "tam";
    img.alt = "";
    el.removeAttribute("data-f");
  }
}

// İçerik kartı: medya, adaylar (✓/✕/not), parçalar, platform tarihleri, ✓ onay · ✕ paylaşılmayacak · ↻ revize
const adayAnah = (x, a) => `mz-aday:${x.id}:${a}`;
// Senaryo: tür + hedef video türü (Uzun video / Shorts). Son işlem 24 saat içinde "Geri çek" ile geri alınır.
const icMeta = (x) => `<div class="ic-meta">${rozet(x.k)}<span class="tur-et">${ik(TUR_IK[x.t] || "video")}${esc(TUR_AD[x.t] || x.t || "")}</span>${x.t === "senaryo" && x.h ? `<span class="tur-et" title="Hedef video türü">${ik(TUR_IK[x.h] || "uzun")}${esc(TUR_AD[x.h] || x.h)}</span>` : ""}${bekliyorMu(x) ? `<span class="tur-et bek" title="Kaydedildi; Çalış açılınca işlenecek">${ik("kumsaat")}Bekliyor</span>` : ""}${geriCekBtn(sonIslem(x.id))}</div>`;
function parcaOzet(x) {
  const p = parcalar(x);
  return p.length ? `<div class="parca-ozet">${p.map(([a, d, n]) => `<span class="p-${d}" title="${PARCA_AD[a]}: ${d === "aday" ? "seçim bekliyor" : d === "yok" ? "yok" : "hazır"}">${ik(a)}${PARCA_AD[a]}${d === "aday" && n > 1 ? ` ${n}` : ""}${d === "var" ? ik("evet", "mini") : ""}</span>`).join("")}</div>` : "";
}
function icerikAc(id) {
  const x = kart(id);
  if (!x) return;
  S.acik = id;
  const notAnah = `mz-not:${id}`;
  const adaylar = [...(x.va || []).map((a, i) => ({ ...a, tur: "video", k: "v" + i })), ...(x.ka || []).map((a, i) => ({ ...a, tur: "foto", k: "k" + i }))];
  const ana = x.x && !x.m ? `<div class="metin-blok">${esc(x.x)}</div>` : x.vk || x.v || x.kp ? oynatici(x.kp && !x.vk ? { ...x.kp, m: x.m } : x, x.t === "metin" ? "metin" : "video") : x.m ? oynatici({ m: x.m }, "foto") : "";
  const onayda = x.bl === "onay";
  const depoda = x.bl === "depo";
  // Kartın işi çalışıyorsa (sıradan başlamış ya da üretimde) Durdur; her durumda İstemiyorum (kalıcı iptal)
  const calisiyor = siraIsler().some((y) => y.ic === x.id && CALISAN_D.includes(y.d) && !y.il) || (x.d === "uretimde" && !!x.g);
  const hIc = { icerik: x.id };
  const ikincil = x.bl === "onay" || x.d === "karar" ? `<div class="ikincil-eylem">${calisiyor ? durdurBtn(hIc) : ""}${istBtn(hIc)}</div>` : "";
  // Onaylı senaryo Yapılacak'ta: Çekim (Ömer kendisi çeker) için "Çalış" yok; diğer aşamalar ajana gidebilir
  const calisBtn = x.t === "senaryo" && x.d === "cekim" ? "" : `<button class="btn ana" data-e="yap-basla">${ik("basla")}<span>Çalış</span></button>`;
  const dugmeler = x.bl === "yap"
    ? [calisiyor ? durdurBtn(hIc) : calisBtn, `<button class="btn" data-e="notlar">${ik("gonder")}<span>Notu gönder</span></button>`, istBtn(hIc)].filter(Boolean)
    : [
      onayda || x.d === "karar" ? `<button class="btn ana" data-e="karar" data-k="onay">${ik("evet")}<span>Onayla</span></button>` : "",
      // Şimdi paylaş (kullanıcı 2026-12-06): seçili platformlar sıranın en önüne; iki dokunuşla
      depoda ? `<button class="btn ana" data-e="simdi" id="simdi-btn" title="Seçili platformlarda hemen paylaş">${ik("yayin")}<span>Şimdi paylaş</span><b id="simdi-say" class="say"></b></button>` : "",
      x.d === "karar" ? "" : `<button class="btn turuncu" data-e="karar" data-k="revize">${ik("revize")}<span>Revize</span></button>`,
      `<button class="btn kirmizi" data-e="karar" data-k="asla" title="${depoda ? "Paylaşılmayacak" : "Hayır"}">${ik("hayir")}<span>${depoda ? "Paylaşma" : "Hayır"}</span></button>`,
      adaylar.length || onayda ? `<button class="btn" data-e="notlar" title="Notları gönder">${ik("gonder")}<span>Notlar</span><b id="not-say" class="say"></b></button>` : "",
    ].filter(Boolean);
  cekmeceAc(`${ana}
    <div class="baslik-satir">${x.x && !x.m && ayniMetin(x.b, x.x) ? "" : `<b id="ic-baslik">${esc(bAd(x))}</b>`}${icMeta(x)}</div>
    ${x.s?.length ? `<div class="sorunlar">${x.s.map((s) => `<p>${esc(s)}</p>`).join("")}</div>` : ""}
    ${farkli(x.b, x.n) ? `<p class="ikincil">${esc(x.n)}</p>` : ""}
    ${asamaSerit(x)}
    ${parcaOzet(x)}
    ${adaylar.length ? `<div class="adaylar">${adaylar.map((a) => {
      const d = LS.al(adayAnah(x, a.k), {});
      return `<div class="aday ${d.k || ""}" data-a="${a.k}">
        ${oynatici(a, a.tur)}
        <div class="aday-alt"><small title="${esc(a.b)}">${esc(a.b)}</small></div>
        <span class="dugmeler"><button class="secim yesil ${d.k === "evet" ? "secili" : ""}" data-e="aday" data-a="${a.k}" data-k="evet" aria-pressed="${d.k === "evet"}">${ik("evet")}Bu</button><button class="secim kirmizi ${d.k === "hayir" ? "secili" : ""}" data-e="aday" data-a="${a.k}" data-k="hayir" aria-pressed="${d.k === "hayir"}">${ik("hayir")}Olmaz</button></span>
        <textarea rows="1" data-aday-not="${a.k}" placeholder="Not" aria-label="Aday notu">${esc(d.n || "")}</textarea>
      </div>`;
    }).join("")}</div>` : ""}
    ${parcaDetay(x)}
    ${plBlok(x)}
    ${x.vk ? kurguSecici(x) : ""}
    <div class="not-kutu"><textarea id="ic-not" rows="2" placeholder="Not" aria-label="Not">${esc(LS.al(notAnah, ""))}</textarea></div>
    ${ikincil}
    <div class="yapiskan eylemler" style="--n:${dugmeler.length}">${dugmeler.join("")}</div>`, null, "genis");
  $("#ic-not").addEventListener("input", (e) => { LS.yaz(notAnah, e.target.value); notSay(x); });
  for (const t of $$("[data-aday-not]")) t.addEventListener("input", () => { const k = adayAnah(x, t.dataset.adayNot); LS.yaz(k, { ...LS.al(k, {}), n: t.value }); notSay(x); });
  plBagla(x);
  basBagla();
  notSay(x);
}
// Platform satırları (çekmece): durum + tarih (zamanlanmış / öneri / plan) + tarih-saat seçici + Şimdi paylaş seçimi + Platform ekle
function plBlok(x) {
  const keys = plKeys(x);
  const ekle = eklenebilir(x);
  if (!keys.length && !ekle.length) return "";
  const depoda = x.bl === "depo";
  const sec = S.plSec[x.id] || {};
  const satirlar = keys.map((p) => {
    const v = plDurum(x, p);
    const g = plGor(v);
    const degisir = !["paylasildi", "asla"].includes(v.d) && !v.z && !v.h;
    const secilir = depoda && simdiOlur(v);
    const t = v.t ? v.t.replace(" ", "T").slice(0, 16) : "";
    const deger = t.length === 16 ? t : t ? `${t.slice(0, 10)}T${plSaat(x.k, p)}` : "";
    const uy = karakterUyari(x, p);
    return `<div class="pl-karar ${g.c}">
      ${secilir ? `<label class="pl-sec" title="Şimdi paylaşa dahil"><input type="checkbox" data-pl-sec="${p}" ${sec[p] !== false ? "checked" : ""} aria-label="${esc(plAd(p))} şimdi paylaş"><span>${ik("evet")}</span></label>` : ""}
      ${pik(p)}<b class="pl-ad">${esc(plAd(p))}</b><span class="dur"><span>${ik(g.i, "mini")}${esc(g.ad)}</span>${plTarih(v)}${uy ? `<em class="uyari-k" title="Karakter sınırı aşılıyor">${ik("kalem", "mini")}${uy}</em>` : ""}</span>
      ${degisir ? `<label class="tarih-btn" title="${esc(plAd(p))} tarih ve saat">${ik("takvim")}<span>Tarih</span><input type="datetime-local" data-e-tarih="${p}" value="${esc(deger)}" aria-label="${esc(plAd(p))} tarih ve saat"></label>` : ""}
    </div>`;
  });
  const ekleHtml = ekle.length ? `<div class="pl-ekle-kutu">
      <button class="pl-ekle-ac" data-e="pl-ekle-ac" aria-expanded="false">${ik("ekle")}<span>Platform ekle</span></button>
      <div class="pl-ekle-liste" hidden>${ekle.map((p) => { const uy = karakterUyari(x, p); return `<button class="pl-ekle-sec" data-e="pl-ekle" data-p="${p}" title="${esc(ekleAd(x, p))}${uy ? " · karakter " + uy : ""}">${pik(p)}<span>${esc(ekleAd(x, p))}</span>${uy ? `<em class="uyari-k">${uy}</em>` : ""}</button>`; }).join("")}</div>
    </div>` : "";
  return `<div class="pl-kararlar">${satirlar.join("")}${ekleHtml}</div>`;
}
function plBagla(x) {
  for (const i of $$("#cekmece [data-e-tarih]")) i.addEventListener("change", () => i.value && tarihSec(x, i.dataset.eTarih, i.value.replace("T", " ").slice(0, 16)));
  for (const i of $$("#cekmece [data-pl-sec]")) i.addEventListener("change", () => { (S.plSec[x.id] ||= {})[i.dataset.plSec] = i.checked; simdiSay(x); });
  simdiSay(x);
}
const simdiSecili = (x) => plKeys(x).filter((p) => simdiOlur(plDurum(x, p)) && (S.plSec[x.id] || {})[p] !== false);
function simdiSay(x) {
  const b = $("#simdi-btn");
  if (!b) return;
  const n = simdiSecili(x).length;
  $("#simdi-say").textContent = n || "";
  b.disabled = !n;
}
// Platform satırlarını yerinde yeniden çiz (çekmece kaydırması korunur)
function plYenile(x) {
  const el = $("#cekmece .pl-kararlar");
  const yeni = plBlok(x);
  if (el && yeni) el.outerHTML = yeni;
  plBagla(x);
}
function notSatirlari(x) {
  const l = [];
  for (const [arr, on] of [[x.va || [], "v"], [x.ka || [], "k"]])
    arr.forEach((a, i) => {
      const d = LS.al(adayAnah(x, on + i), {});
      const s = [d.k === "evet" ? "✓ bu" : d.k === "hayir" ? "✕ olmaz" : "", (d.n || "").trim()].filter(Boolean).join(" — ");
      if (s) l.push([a.b || on + (i + 1), s]);
    });
  const n = String(LS.al(`mz-not:${x.id}`, "") || "").trim();
  if (n) l.push([x.b, n]);
  return l;
}
function notSay(x) {
  const el = $("#not-say");
  if (el) el.textContent = notSatirlari(x).length || "";
}
function notTemizle(x) {
  LS.sil(`mz-not:${x.id}`);
  for (const [arr, on] of [[x.va || [], "v"], [x.ka || [], "k"]]) arr.forEach((_, i) => LS.sil(adayAnah(x, on + i)));
}
function parcaDetay(x) {
  const b = [];
  const bas = x.bs?.length ? x.bs : x.pb ? [...new Set(Object.values(x.pb))] : [];
  const basAyni = bas.length && ayniMetin(x.b, bas[0]);
  if (videoMu(x) && x.bl !== "yap") b.push(baslikSecici(x));
  else if (bas.length === 1 && basAyni) { /* başlık zaten üstte */ } else if (bas.length && basAyni) b.push(`<details class="parca"><summary title="Başlık">${ik("baslik")}<span class="tek">Başlık</span><em>${bas.length} aday</em></summary><ol>${bas.map((t) => `<li>${esc(t)}</li>`).join("")}</ol></details>`);
  else if (bas.length) b.push(`<details class="parca" ${bas.length === 1 ? "open" : ""}><summary title="Başlık">${ik("baslik")}<b>${esc(bas[0])}</b>${bas.length > 1 ? `<em>${bas.length} aday</em>` : ""}</summary>${bas.length > 1 ? `<ol>${bas.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>` : ""}</details>`);
  if (x.ac) b.push(`<details class="parca"><summary title="Açıklama">${ik("aciklama")}<span class="tek">${ayniMetin(x.b, x.ac) ? "Açıklama" : esc(x.ac.slice(0, 90))}</span></summary><p class="pre">${esc(x.ac)}</p></details>`);
  for (const t of x.mt || []) b.push(`<button class="parca satir ince" data-e="metin-ac" data-yol="${esc(t.yol)}">${ik("metin")}<span class="gov"><b>${esc(t.ad)}</b></span>${t.md ? `<span class="durum">${ik("goz")}Oku</span>` : `<span class="durum gri" title="Drive'a yükleniyor">${ik("kumsaat")}Bekliyor</span>`}</button>`);
  return b.length ? `<div class="parcalar-detay">${b.join("")}</div>` : "";
}
// Başlık seçici (video): adaylar tek dokunuşla seçilir (+ Geri al); "Kendi başlığım" satırına yazılıp Kaydet. Seçim yapılmamış ve
// birden çok aday varsa açık gelir; seçilmemişken 1. aday "Varsayılan".
function baslikSecici(x) {
  const ad = bAdaylar(x);
  const sec = bSecili(x);
  const kendi = sec && !ad.includes(sec) ? sec : "";
  const acik = ad.length > 1 && !sec;
  const durum = sec ? `<em class="bs-ok">${ik("evet", "mini")}Seçildi</em>` : ad.length > 1 ? `<em>${ad.length} aday</em>` : "";
  return `<details class="parca bsec" ${acik ? "open" : ""}><summary title="Başlık">${ik("baslik")}<span class="tek">Başlık</span>${durum}</summary>
    <div class="bas-liste" role="radiogroup" aria-label="Başlık adayları">${ad.map((t, i) => {
      const s = sec ? t === sec : i === 0;
      return `<button class="bas-sec ${s ? "secili" : ""}" data-e="baslik-sec" data-i="${i}" role="radio" aria-checked="${s}"><i>${s ? ik("evet") : i + 1}</i><span>${esc(t)}</span>${!sec && i === 0 ? `<em title="Seçilmezse bu kullanılır">Varsayılan</em>` : ""}${t.length > 100 ? `<em class="uyari-k" title="YouTube başlık sınırı 100">${t.length}/100</em>` : ""}</button>`;
    }).join("")}
      <div class="bas-kendi ${kendi ? "secili" : ""}"><input id="bas-kendi" maxlength="150" enterkeyhint="done" placeholder="Kendi başlığım" aria-label="Kendi başlığım" value="${esc(kendi)}"><button class="btn" data-e="baslik-kendi">${ik("evet")}<span>Kaydet</span></button></div>
    </div></details>`;
}
async function baslikSec(x, t) {
  const lid = await komut("baslik-sec", { icerik: x.id, baslik: t, b: x.b }, `Başlık · ${t}`, { ad: `Başlık: ${t}` });
  S.yerel[`${x.id}|b`] = { b: t, z: Date.now() };
  LS.yaz("mz-yerel", S.yerel);
  geriTost(lid, ik("baslik") + `<span class="tost-b">${esc(t)}</span>`, { yerel: [`${x.id}|b`] });
  ciz();
  if (S.acik === x.id) basYenile(x);
}
// Başlık seçicisini ve çekmece başlığını yerinde yenile (açık/kapalı hali korunur)
function basYenile(x) {
  const el = $("#cekmece .bsec");
  if (!el) return;
  const acik = el.open;
  el.outerHTML = baslikSecici(x);
  const yeni = $("#cekmece .bsec");
  if (yeni) yeni.open = acik;
  if ($("#ic-baslik")) $("#ic-baslik").textContent = bAd(x);
  basBagla();
}
function basBagla() {
  $("#bas-kendi")?.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $('#cekmece [data-e="baslik-kendi"]')?.click(); } });
}
function kurguSecici(o) {
  const at = (S.durum.atama || []).find((a) => a.vk === o.vk);
  const s = at && (S.durum.kurgu || []).find((x) => x.id === at.kurgu_id);
  return `<button class="satir ince" data-e="kurgu-sec" data-vk="${esc(o.vk)}">${ik("kurgu")}<span class="gov">${s ? `<small>Kurgu</small><b>${esc(s.ad)}</b>` : "<b>Kurgu seç</b>"}</span>${ik("asagi", "sag-ok")}</button>`;
}
async function tarihSec(x, p, t) {
  try {
    const lid = await komut("plan", { icerik: x.id, platform: p, tarih: t }, `${plAd(p)} → ${t ? gunAy(t) : "plan"} · ${x.b}`);
    S.yerel[`${x.id}|${p}`] = t;
    LS.yaz("mz-yerel", S.yerel);
    geriTost(lid, ik("takvim") + esc(plAd(p) + " · " + gunAy(t)), { yerel: [`${x.id}|${p}`] });
    ciz();
    if (S.acik === x.id) plYenile(x);
  } catch (e) { tost(ik("hayir") + "Gönderilemedi", true, e.message); }
}

// Metin okuyucu: parça seç → yorum; notlar tek mesajla gider (Merkez metin alanıyla aynı biçim).
function mdHtml(s) {
  const satirlar = String(s || "").replace(/\r/g, "").split("\n");
  let h = "", liste = false;
  const ic = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>").replace(/`(.+?)`/g, "<code>$1</code>");
  for (const l of satirlar) {
    const m = l.match(/^(#{1,4})\s+(.*)/);
    const li = l.match(/^\s*[-*]\s+(.*)/);
    if (li) { if (!liste) (h += "<ul>"), (liste = true); h += `<li>${ic(li[1])}</li>`; continue; }
    if (liste) (h += "</ul>"), (liste = false);
    if (m) h += `<h${m[1].length + 1}>${ic(m[2])}</h${m[1].length + 1}>`;
    else if (l.trim()) h += `<p>${ic(l)}</p>`;
  }
  return h + (liste ? "</ul>" : "");
}
async function metinAc(yol) {
  // Sponsorluk senaryosu içerik kartı olmadan da okunur (kart yoksa notlar yine metin biçiminde gider)
  const x = (S.durum.icerik || []).find((c) => (c.mt || []).some((t) => t.yol === yol)) || (S.durum.sponsor?.sn || []).map((s) => ({ b: s.b, k: "omer", mt: s.mt })).find((c) => c.mt.some((t) => t.yol === yol));
  const t = x?.mt.find((m) => m.yol === yol);
  if (!t) return;
  const anah = `mz-metin:${yol}`;
  const st = () => LS.al(anah, { notlar: [], genel: "" });
  cekmeceAc(`<div class="baslik-satir"><b>${esc(x.b)}</b><div class="ic-meta">${rozet(x.k)}<span class="tur-et">${ik("metin")}${esc(t.ad || "Senaryo")}</span></div></div>
    <article class="okuyucu" id="okuyucu">${t.md ? '<span class="yukleniyor"></span>' : bos("kumsaat", "Metin henüz yüklenmedi")}</article>
    <div id="mt-notlar" class="mt-notlar"></div>
    <div class="not-kutu"><textarea id="mt-genel" rows="2" placeholder="Genel not" aria-label="Genel not">${esc(st().genel || "")}</textarea></div>
    <div class="yapiskan"><button class="btn ana genis" data-e="metin-gonder">${ik("gonder")}<span>Notları gönder</span><b id="mt-say" class="say"></b></button></div>
    <div id="secim-balon" class="secim-balon" hidden><button class="btn ana" data-e="secim-yorum">${ik("kalem")}Yorum</button></div>`, null, "genis metin");
  const notCiz = () => {
    const s = st();
    $("#mt-notlar").innerHTML = s.notlar.map((n, j) => `<div class="mt-not"><q>${esc(n.alinti)}</q><span>${esc(n.not)}</span><button class="ib" data-e="mt-sil" data-j="${j}" title="Sil" aria-label="Notu sil">${ik("kapat")}</button></div>`).join("");
    $("#mt-say").textContent = s.notlar.length + (s.genel?.trim() ? 1 : 0) || "";
  };
  S.metinAcik = { yol, anah, notCiz, st, b: x.b };
  $("#mt-genel").addEventListener("input", (e) => { LS.yaz(anah, { ...st(), genel: e.target.value }); notCiz(); });
  notCiz();
  if (t.md) {
    try { $("#okuyucu").innerHTML = mdHtml(await depo.metin(t.md)); } catch { $("#okuyucu").innerHTML = bos("baglan", "Metin açılamadı"); }
  }
}
function secimBalon() {
  const b = $("#secim-balon");
  if (!b) return;
  const s = getSelection();
  const ok = s && !s.isCollapsed && $("#okuyucu")?.contains(s.anchorNode) && s.toString().trim().length > 1;
  if (!ok) return (b.hidden = true);
  const r = s.getRangeAt(0).getBoundingClientRect();
  b.hidden = false;
  b.style.top = Math.max(8, r.top - 52) + "px";
  b.style.left = Math.min(innerWidth - 110, Math.max(8, r.left + r.width / 2 - 50)) + "px";
  b.dataset.alinti = s.toString().trim().slice(0, 600);
}
// Sohbet: yukarı kaydırınca 30 eski mesaj daha
document.addEventListener("scroll", (e) => { if (e.target?.id === "sh-akis" && e.target.scrollTop < 120) shEskiYukle(); }, true);
document.addEventListener("selectionchange", () => { clearTimeout(secimBalon.z); secimBalon.z = setTimeout(secimBalon, 180); });

function gorevAc(id) {
  const g = (S.durum.uretim || []).find((x) => x.id === id);
  if (!g) return;
  cekmeceAc(`<div class="baslik-satir"><b>${esc(g.b)}</b><div class="ic-meta">${durumEt("calisiyor")}${g.u.length > 1 ? `<span>${g.u.length} ajan</span>` : ""}</div></div>
    ${g.u.map((u) => `<div class="uye">
      <div class="uye-bas"><span class="ajan">${esc(u.i || "•")}</span><b>${esc(u.a)}</b>${rozet(u.k)}</div>
      <div class="satir-meta">${durumEt(u.d)}</div>
      ${farkli(g.b, u.s) ? `<p>${esc(u.s)}</p>` : ""}
    </div>`).join("")}
    <div class="not-kutu"><textarea id="gorev-not" rows="2" placeholder="Bu göreve yaz" aria-label="Bu göreve yaz"></textarea><button class="ib dolu" data-e="gorev-not" data-id="${esc(id)}" title="Gönder" aria-label="Gönder">${ik("gonder")}</button></div>
    <div class="yapiskan eylemler" style="--n:2">${durdurBtn({ gorev: id })}${istBtn({ gorev: id })}</div>`);
}

const KURGU_OZ = [["yazi", "Yazı"], ["altyazi", "Altyazı"], ["gecis", "Geçiş"], ["kamera", "Kamera"], ["katman", "Katman"], ["renk", "Renk"], ["ses", "Ses"], ["tempo", "Tempo"]];
const KURGU_HAZIR = ["Daha fazla metriğini kopyala, daha iyisini yap", "Örnek videoyu yeniden üret", "Referansa daha çok benzesin"];
function kurguAc(id) {
  const s = kurguBul(id);
  if (!s) return;
  S.acik = id;
  const notAnah = `mz-kurgu-not:${id}`;
  const rv = s.rv || S.kurguRv[id];
  // Örnek video Drive'a sırayla gider; gelene kadar poster + kum saati (dokununca öne alınır)
  const ana = s.v ? oynatici(s) : `<div class="oynatici" ${s.vk ? `data-e="iste" data-vk="${esc(s.vk)}" role="button" tabindex="0"` : ""} title="Örnek video yükleniyor">${kp(s.m, "video", "genis")}${s.vk ? `<span class="oynat-btn bekle">${ik("kumsaat")}</span>` : ""}</div>`;
  const refs = (s.ref || []).map(refBul).filter(Boolean);
  const oz = KURGU_OZ.filter(([k]) => s.oe?.[k]);
  cekmeceAc(`${ana}
    <div class="baslik-satir"><b>${esc(s.ad)}</b><div class="ic-meta"><span class="tur-et">${ik(s.tur === "uzun" ? "yatay" : "dikey")}${s.tur === "uzun" ? "Uzun video" : "Shorts"}</span>${rv ? `<span class="tur-et bek">${ik("revize")}Revize bekliyor</span>` : ""}</div></div>
    ${s.kn?.length ? `<div class="etiketler soluk" title="Benzediği kanallar">${s.kn.map((x, i) => `<span>${ik("kanal", "mini")}${esc(x)}${s.ka?.[i] > 1 ? ` ×${s.ka[i]}` : ""}</span>`).join("")}</div>` : ""}
    ${s.oz ? `<p class="ikincil">${esc(s.oz)}</p>` : ""}
    ${s.imza?.length ? `<div class="etiketler">${s.imza.map((x) => `<span>${esc(x)}</span>`).join("")}</div>` : ""}
    ${oz.length ? `<details class="parca"><summary>${ik("aciklama")}<b>Özellikler</b><em>${oz.length}</em></summary><dl class="kurgu-oz">${oz.map(([k, ad]) => `<dt>${ad}</dt><dd>${esc(s.oe[k])}</dd>`).join("")}</dl></details>` : ""}
    ${refs.length ? `<div class="liste ref-liste">${refs.map((r) => `<a class="satir ince" href="${esc(r.u)}" target="_blank" rel="noopener noreferrer">${kp(r.m, "video", "mini")}<span class="gov"><b>${esc(r.k || r.id)}</b>${r.b ? `<small>${esc(r.b)}</small>` : ""}</span>${ik("dis", "sag-dis")}</a>`).join("")}</div>` : ""}
    <div class="not-kutu"><textarea id="kr-not" rows="2" placeholder="Revize notu" aria-label="Revize notu">${esc(LS.al(notAnah, ""))}</textarea></div>
    <div class="hazirlar">${KURGU_HAZIR.map((m) => `<button class="hazir" data-e="kr-hazir" data-m="${esc(m)}">${esc(m)}</button>`).join("")}</div>
    <div class="yapiskan eylemler" style="--n:3">
      <button class="btn ana" data-e="kurgu-hedef" data-id="${esc(id)}">${ik("kurgu")}<span>Uygula</span></button>
      <button class="btn turuncu" data-e="kurgu-revize" data-id="${esc(id)}">${ik("revize")}<span>Revize</span></button>
      <button class="btn kirmizi" data-e="kurgu-cikar" data-id="${esc(id)}" title="Kayıttan çıkar">${ik("arsiv")}<span>Çıkar</span></button>
    </div>`, null, "genis");
  $("#kr-not").addEventListener("input", (e) => LS.yaz(notAnah, e.target.value));
}
function refAc(id) {
  const r = refBul(id);
  if (!r) return;
  const tarz = (r.tz || []).map(kurguBul).filter(Boolean);
  const [i, c, a] = REF_D[r.d] || REF_D.bekliyor;
  cekmeceAc(`<div class="oynatici">${kp(r.m, "video", "genis")}</div>
    <div class="baslik-satir"><b>${esc(r.b || r.id)}</b><div class="ic-meta">${r.k ? `<span class="tur-et">${ik("kanal")}${esc(r.k)}</span>` : ""}<span class="tur-et">${ik(r.t === "uzun" ? "yatay" : "dikey")}${r.t === "uzun" ? "Uzun video" : "Shorts"}</span>${tarz.length ? "" : `<span class="tur-et ${c}">${ik(i)}${a}</span>`}</div></div>
    ${tarz.length ? `<div class="liste">${tarz.map((x) => `<button class="satir ince" data-e="kurgu-ac" data-id="${esc(x.id)}">${kp(x.m, "video", "mini")}<span class="gov"><small>Tarz</small><b>${esc(x.ad)}</b></span>${ik("asagi", "sag-ok")}</button>`).join("")}</div>` : ""}
    <div class="yapiskan"><a class="btn ana genis" href="${esc(r.u)}" target="_blank" rel="noopener noreferrer">${ik("dis")}<span>YouTube'da aç</span></a></div>`);
}
// Kurgu ata: hedef = görünen video içerikleri
function hedefSec(kurguId) {
  const l = (S.durum.icerik || []).filter((x) => x.vk && x.bl !== "yap");
  cekmeceAc(`${cekmeceBas(esc((S.durum.kurgu || []).find((s) => s.id === kurguId)?.ad || "Kurgu"))}
    <input class="ara" id="hedef-ara" placeholder="Video ara" aria-label="Video ara" type="search">
    <div class="liste" id="hedef-liste">${l.slice(0, 200).map((x) => `<button class="satir" data-e="ata" data-vk="${esc(x.vk)}" data-id="${esc(kurguId)}" data-ara="${esc(x.b.toLocaleLowerCase("tr-TR"))}">${kp(x.m, x.t, "mini")}<span class="gov"><b>${esc(x.b)}</b><span class="satir-meta">${rozet(x.k)}</span></span></button>`).join("") || bos("video", "Video yok")}</div>`);
  $("#hedef-ara").addEventListener("input", (e) => { const q = e.target.value.toLocaleLowerCase("tr-TR"); for (const b of $$("#hedef-liste [data-ara]")) b.hidden = !!q && !b.dataset.ara.includes(q); });
}
function stilSec(vk) {
  const l = kurgular();
  const at = (S.durum.atama || []).find((a) => a.vk === vk);
  const f = S.filtre["kurgu-sec"] || "shorts";
  S.stilSecVk = vk;
  cekmeceAc(`${cekmeceBas("Kurgu seç", at ? `<button class="btn" data-e="ata" data-vk="${esc(vk)}" data-id="">${ik("hayir")}Kaldır</button>` : "")}
    ${filtreCip("kurgu-sec", f, [["shorts", "Shorts"], ["uzun", "Uzun video"]])}
    <div class="izgara kucuk ${f === "uzun" ? "yatay" : ""}">${l.filter((s) => s.tur === f).map((s) => `<div class="kart ${at?.kurgu_id === s.id ? "secili" : ""}" data-e="ata" data-vk="${esc(vk)}" data-id="${esc(s.id)}" title="${esc(s.ad)}" role="button" tabindex="0" aria-pressed="${at?.kurgu_id === s.id}"><div class="kart-yuz">${kp(s.m, "video")}</div><b class="kart-b">${esc(s.ad)}</b></div>`).join("")}</div>`);
}

// Kanal tablosu: seçim + kanal başına bu bölümdeki sayı ve toplam video / foto / metin / yayında
function sayacAc() {
  const s = S.durum?.sayac || {};
  const top = (t) => Object.values(s).reduce((a, k) => a + (k[t] || 0), 0);
  const bol = S.sekme !== "kurgu";
  const ks = [...new Set([...Object.keys(S.durum?.kanallar || {}), ...Object.keys(s)])];
  const hucre = (k) => bol ? `<td class="vurgu">${say(sekmeSayisi(S.sekme, k))}</td>` : "";
  cekmeceAc(`${cekmeceBas("Kanallar")}
    <table class="sayac-tablo">
    <thead><tr><th>Kanal</th>${bol ? `<th class="vurgu">${sekmeAdi()}</th>` : ""}<th>Video</th><th>Foto</th><th>Metin</th><th>Yayında</th></tr></thead>
    <tbody>${ks.map((k) => { const v = s[k] || {}; return `<tr class="${S.kanal === k ? "secili" : ""}" data-e="kanal" data-v="${k}" tabindex="0" aria-selected="${S.kanal === k}"><td>${rozet(k)}</td>${hucre(k)}<td>${say(v.video)}</td><td>${say(v.foto)}</td><td>${say(v.metin)}</td><td>${v.yayinda == null ? "–" : say(v.yayinda)}</td></tr>`; }).join("")}</tbody>
    <tfoot><tr class="${!S.kanal ? "secili" : ""}" data-e="kanal" data-v="" tabindex="0" aria-selected="${!S.kanal}"><td><span class="kn">Hepsi</span></td>${hucre("")}<td>${say(top("video"))}</td><td>${say(top("foto"))}</td><td>${say(top("metin"))}</td><td>${say(top("yayinda"))}</td></tr></tfoot>
  </table>`);
}

// ---------- olaylar ----------
document.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-e]");
  if (!el || el.tagName === "LABEL") return;
  const a = el.dataset.e;
  const ds = el.dataset;
  try {
    if (a === "kapat") return cekmeceKapat();
    // Sohbet + ekler
    if (a === "daha") { e.preventDefault(); return dahaAc(); }
    if (a === "foto-sec") return $("#foto-girdi").click();
    if (a === "ses-bas") return sesBasla();
    if (a === "ses-bitir") return sesBitir(false);
    if (a === "ses-iptal") return sesBitir(true);
    if (a === "ek-sil") { const x = S.ekler.splice(+ds.i, 1)[0]; if (x?.url) URL.revokeObjectURL(x.url); return ekCiz(); }
    if (a === "sh-eski") return shEskiYukle();
    if (a === "sh-onay") { location.hash = "#onay"; return; }
    if (a === "sh-metin") {
      const nyol = (y) => String(y || "").replace(/\\/g, "/").toLowerCase();
      const t = (S.durum?.icerik || []).flatMap((c) => c.mt || []).find((m) => nyol(m.yol) === nyol(ds.yol));
      if (!t) return tost(ik("metin") + "Metin panelde yok", true);
      return metinAc(t.yol);
    }
    if (a === "sh-gorsel") { cekmeceAc(`<img class="tam" src="${esc(depo.gorselUrl(ds.id))}" alt="" referrerpolicy="no-referrer">`, null, "genis"); return; }
    if (a === "yenile") { S.hata = ""; ciz(); return yukle(); }
    if (a === "filtre") { S.filtre[ds.ad] = ds.v; S.sinir = 60; LS.yaz("mz-filtre", S.filtre); if (ds.ad === "kurgu-sec") return stilSec(S.stilSecVk); return ciz(); }
    if (a === "kanal") { S.kanal = ds.v; S.sinir = 60; LS.yaz("mz-kanal", S.kanal); if ($("#cekmece").classList.contains("acik")) cekmeceKapat(); return ciz(); }
    if (a === "daha") { S.sinir += 90; return ciz(); }
    if (a === "sayac") return sayacAc();
    if (a === "calis") return calisDegistir();
    if (a === "ic-ac") return icerikAc(ds.id);
    if (a === "gorev") return gorevAc(ds.id);
    if (a === "kurgu-ac") return kurguAc(ds.id);
    if (a === "ref-ac") return refAc(ds.id);
    if (a === "sp-ref") { e.stopPropagation(); return spRefAc(ds.id); }
    if (a === "sp-sen") return spSenAc(ds.id);
    if (a === "kr-hazir") { const t = $("#kr-not"); t.value = t.value.trim() ? t.value.trim() + "\n" + ds.m : ds.m; t.dispatchEvent(new Event("input")); return t.focus(); }
    if (a === "kurgu-revize") {
      const not = ($("#kr-not")?.value || "").trim();
      if (!not) { $("#kr-not")?.focus(); return tost(ik("kalem") + "Revize notunu yaz", true); }
      const s = kurguBul(ds.id);
      const lid = await komut("kurgu-revize", { kurgu_id: ds.id, not }, `↻ ${s?.ad || ds.id}`);
      S.kurguRv[ds.id] = not;
      LS.sil(`mz-kurgu-not:${ds.id}`);
      geriTost(lid, ik("revize") + "Revize gönderildi", { kurguRv: ds.id });
      cekmeceKapat();
      return ciz();
    }
    if (a === "kurgu-cikar") {
      const s = kurguBul(ds.id);
      const lid = await komut("kurgu-cikar", { kurgu_id: ds.id }, `Çıkar · ${s?.ad || ds.id}`);
      S.cikan[ds.id] = Date.now();
      cekmeceKapat();
      ciz();
      geriTost(lid, ik("arsiv") + "Çıkarıldı", { cikan: ds.id });
      return;
    }
    if (a === "geri") return geriAl(ds.lid);
    if (a === "kurgu-geri") {
      el.closest(".tost")?.remove();
      await komut("kurgu-geri", { kurgu_id: ds.id }, "↺ Geri al");
      delete S.cikan[ds.id];
      tost(ik("revize") + "Geri alındı");
      return ciz();
    }
    // İş sırası
    if (a === "sira-ac") return siraAc(ds.id, ds.dg);
    if (a === "sira-sec") {
      S.siraSec.has(ds.id) ? S.siraSec.delete(ds.id) : S.siraSec.add(ds.id);
      siraSecYaz();
      return ciz();
    }
    if (a === "sira-sec-temizle") { S.siraSec.clear(); siraSecYaz(); return ciz(); }
    if (a === "sira-sec-calistir" || a === "sira-calistir") {
      const ids = a === "sira-calistir" ? [ds.id] : siraIsler().filter((x) => x.d === "sirada" && S.siraSec.has(x.id)).map((x) => x.id);
      if (!ids.length) return;
      await siraKomut("calistir", { ids }, ids.length > 1 ? `▶ ${ids.length} iş` : `▶ ${siraBul(ids[0])?.b || "#" + ids[0]}`, ik("basla") + (ids.length > 1 ? `${ids.length} iş başlıyor` : "Başlıyor"));
      for (const id of ids) S.siraSec.delete(id);
      siraSecYaz();
      if (a === "sira-calistir") cekmeceKapat();
      return ciz();
    }
    if (a === "sira-sec-one") {
      const ids = siraIsler().filter((x) => x.d === "sirada" && S.siraSec.has(x.id)).map((x) => x.id);
      // Birlikte verilen taşımalar tek "Geri al" ile geri alınır (grup)
      const grup = lidYeni();
      let son = "";
      for (let i = ids.length - 1; i >= 0; i--) {
        son = await siraKomut("tasi", { is: ids[i], konum: 1 }, `Sıra 1 · ${siraBul(ids[i])?.b || "#" + ids[i]}`);
        const k = islemBul(son);
        if (k) k.grup = grup;
      }
      islemYaz();
      if (son) geriTost(son, ik("yukari") + "En öne alındı", { sira: 1 });
      return;
    }
    if (a === "sira-tasi") return siraTasi(ds.id, Number(ds.k));
    if (a === "sira-cikar" || a === "sira-geri") {
      const x = siraBul(ds.id);
      el.closest(".tost")?.remove();
      await siraKomut(a.slice(5), { is: ds.id }, `${a === "sira-cikar" ? "Çıkar" : "↺ Sıraya"} · ${x?.b || "#" + ds.id}`, a === "sira-cikar" ? ik("arsiv") + "Sıradan çıkarıldı" : ik("revize") + "Sıraya alındı");
      cekmeceKapat();
      return;
    }
    // Durdur · Devam ettir · İstemiyorum (kullanıcı 2026-12-06): tek dokunuş + Geri al ("Çalış"tan bağımsız)
    if (a === "sira-durdur" || a === "is-durdur" || a === "is-devam" || a === "is-istemiyorum") {
      const h = a === "sira-durdur" ? { is: ds.id } : hOku(ds);
      const op = { "sira-durdur": "durdur", "is-durdur": "durdur", "is-devam": "devam", "is-istemiyorum": "istemiyorum" }[a];
      const ad = hAd(h);
      const html = { durdur: ik("dur") + "Durduruluyor", devam: ik("basla") + "Devam ediyor", istemiyorum: ik("yasak") + "İstenmiyor" }[op];
      if (h.icerik && op === "istemiyorum") { S.yerel[h.icerik] = "ist"; LS.yaz("mz-yerel", S.yerel); }
      await siraKomut(op, h, `${{ durdur: "■", devam: "▶", istemiyorum: "⊘" }[op]} ${ad}`, html);
      const i = S.islem[0];
      if (h.icerik && op === "istemiyorum" && i) (i.iz = { ...i.iz, yerel: [h.icerik] }), islemYaz();
      cekmeceKapat();
      return ciz();
    }
    if (a === "ist-geri") {
      el.closest(".tost")?.remove();
      const h = hOku(ds);
      await siraKomut("istemiyorum-geri", h, "↺ " + hAd(h));
      // İyimser görüntü geri: istemiyorum işlemi listeden düşer
      S.siraOps = S.siraOps.filter((o) => !(o.op === "istemiyorum" && o.is === h.is && o.c === h.calisma && o.g === h.gorev && o.ic === h.icerik));
      LS.yaz("mz-sira-ops", S.siraOps);
      if (h.icerik && S.yerel[h.icerik] === "ist") { delete S.yerel[h.icerik]; LS.yaz("mz-yerel", S.yerel); }
      tost(ik("revize") + "Geri alındı");
      return ciz();
    }
    if (a === "kurgu-hedef") return hedefSec(ds.id);
    if (a === "kurgu-sec") return stilSec(ds.vk);
    if (a === "metin-ac") return metinAc(ds.yol);
    if (a === "gecmis") return gecmisAc();
    if (a === "hesaplar") return hesaplarAc();
    if (a === "sh-yon") return shYonAc(ds.id);
    if (a === "sh-var") { S.shVar[ds.id] = ds.v; return shCiz(false); }
    if (a === "sh-yeniden") {
      gonder("yeniden", { mesaj: ds.id, hesap: ds.h, model: ds.m || "" }, "Yeniden cevapla · " + (el.textContent || "").trim());
      cekmeceKapat();
      return tost(ik("revize") + "Yeniden cevaplanıyor");
    }
    if (a === "sh-esas") {
      const lid = komut("esas", { mesaj: ds.id, varyant: ds.v }, "Esas cevap", { ad: "Esas cevap" });
      const x = [...S.sh.m.values()].find((m) => m.id === ds.id);
      const once = x?.e || "v0";
      if (x) x.e = ds.v;
      delete S.shVar[ds.id];
      geriTost(lid, ik("evet") + "Esas cevap", { esas: { id: ds.id, once } });
      return shCiz(false);
    }
    if (a === "org-rol") return orgRolAc(ds.id);
    if (a === "org-one") {
      const lid = komut("yonlendirme-one", { rol: ds.rol, sira: Number(ds.s) }, "Model: " + ds.ad, { ad: "Model değişti" });
      const r0 = (S.durum.org?.r || []).find((x) => x.i === ds.rol);
      if (r0) { r0.yerel = Number(ds.s); }
      cekmeceKapat();
      geriTost(lid, ik("evet") + esc(ds.ad));
      return ciz();
    }
    if (a === "sis-sek") { S.filtre.sistem = ds.v; LS.yaz("mz-filtre", S.filtre); return ciz(); }
    if (a === "kullanim") { if (hsVeri().length) return hesaplarAc(); const c = kulVeri(); return tost(ik("olcer") + "Claude haftalık " + kulDeger(c), false, kulDetay(c)); }
    if (a === "cikis") { oturum.sil(); return location.reload(); }
    if (a === "oynat") {
      // Başlık: aday kartındaki ad ya da çekmecenin başlığı; oran: kapaktan ölçülen ya da içerik türünden (meta gelince düzelir)
      const baslik = el.closest(".aday")?.querySelector(".aday-alt small")?.textContent || $("#cekmece .baslik-satir b, #cekmece .cekmece-bas h2")?.textContent || "";
      const olc = parseFloat(el.style.getPropertyValue("--oran"));
      return oynaticiAc(ds.v, baslik, ds.yatay ? 16 / 9 : olc > 0 && el.dataset.oran ? olc : 9 / 16);
    }
    if (a === "oyn-kapat") return oynaticiKapat();
    if (a === "iste") {
      if (S.istendi[ds.vk]) return;
      S.istendi[ds.vk] = Date.now();
      el.querySelector(".oynat-btn").innerHTML = ik("kumsaat");
      el.querySelector(".oynat-btn").classList.add("bekle");
      await komut("onizle", { anahtar: ds.vk }, "önizleme");
      return;
    }
    if (a === "aday") {
      const x = kart(S.acik);
      const k = adayAnah(x, ds.a);
      const d = LS.al(k, {});
      d.k = d.k === ds.k ? "" : ds.k;
      LS.yaz(k, d);
      const kutu = el.closest(".aday");
      kutu.className = "aday " + (d.k || "");
      for (const b of $$("[data-e=aday]", kutu)) { b.classList.toggle("secili", b.dataset.k === d.k); b.setAttribute("aria-pressed", b.dataset.k === d.k); }
      return notSay(x);
    }
    // Başlık seçimi (kullanıcı 2026-12-06): aday ya da kendi başlığı → tek dokunuş + Geri al
    if (a === "baslik-sec" || a === "baslik-kendi") {
      const x = kart(S.acik);
      if (!x) return;
      const t = a === "baslik-sec" ? bAdaylar(x)[Number(ds.i)] : String($("#bas-kendi")?.value || "").replace(/\s+/g, " ").trim();
      if (!t) return $("#bas-kendi")?.focus();
      if (t === bSecili(x)) return;
      return baslikSec(x, t);
    }
    if (a === "notlar") {
      const x = kart(S.acik);
      const notlar = notSatirlari(x);
      if (!notlar.length) return $("#ic-not")?.focus();
      const lid = await komut("not", { icerik: x.id, b: x.b, notlar }, `${x.b} · ${notlar.length}`);
      notTemizle(x);
      cekmeceKapat();
      return geriTost(lid, ik("gonder") + "Notlar gönderildi");
    }
    if (a === "karar") {
      const x = kart(S.acik);
      const not = ($("#ic-not")?.value || "").trim();
      if (ds.k === "revize" && !not) { $("#ic-not").focus(); return tost(ik("kalem") + "Revize notunu yaz", true); }
      // Aday seçimleri / notlar önce gider (aynı mesaja düşer)
      // Tek dokunuş: karar hemen görünür, altta Geri al (aday notlarıyla birlikte geri alınır)
      const grup = lidYeni();
      const notlar = notSatirlari(x).filter(([b]) => b !== x.b);
      if (notlar.length) { const nl = await komut("not", { icerik: x.id, b: x.b, notlar }, `${x.b} · ${notlar.length}`); const n = islemBul(nl); if (n) n.grup = grup; }
      const lid = await komut("karar", { icerik: x.id, b: x.b, karar: ds.k, not }, `${{ onay: "✓", asla: "✕", revize: "↻" }[ds.k]} ${x.b}`);
      const i = islemBul(lid);
      if (i) i.grup = grup;
      notTemizle(x);
      S.yerel[x.id] = ds.k;
      LS.yaz("mz-yerel", S.yerel);
      cekmeceKapat();
      ciz();
      const [, ikon, ad] = KARAR_ET[ds.k] || ["", "evet", ds.k];
      return geriTost(lid, ik(ikon) + (x.t === "senaryo" && ds.k === "onay" ? "Senaryo onaylandı" : ad), { yerel: [x.id] });
    }
    // Platform ekle (kullanıcı 2026-12-06): liste aç/kapa · platform seç (iki dokunuş: eklenen platform onaylı sayılır)
    if (a === "pl-ekle-ac") {
      const l = el.parentElement.querySelector(".pl-ekle-liste");
      l.hidden = !l.hidden;
      el.setAttribute("aria-expanded", String(!l.hidden));
      return;
    }
    if (a === "pl-ekle") {
      const x = kart(S.acik);
      if (!x || x.t === "senaryo") return;
      const p = ds.p;
      const lid = await komut("platform-ekle", { icerik: x.id, platform: p, b: x.b }, `+ ${plAd(p)} · ${x.b}`);
      const duyuru = x.t === "uzun" && p === "youtube_gonderi";
      const anah = `${x.id}|+${p}`;
      if (!duyuru) S.yerel[anah] = 1;
      LS.yaz("mz-yerel", S.yerel);
      const uy = karakterUyari(x, p);
      geriTost(lid, ik("ekle") + esc(duyuru ? "Duyuru gönderisi açılacak" : plAd(p) + " eklendi") + (uy ? `<span>${esc(uy)} karakter</span>` : ""), { yerel: duyuru ? [] : [anah] });
      plYenile(x);
      return ciz();
    }
    // Şimdi paylaş (kullanıcı 2026-12-06): seçili platformlar iş sırasının en önüne; "Çalış" kapalı olsa da yalnız bu iş başlar
    if (a === "simdi") {
      const x = kart(S.acik);
      const pl = x ? simdiSecili(x) : [];
      if (!pl.length) return;
      const lid = await komut("simdi", { icerik: x.id, platformlar: pl, b: x.b }, `Şimdi · ${pl.map(plAd).join(", ")} · ${x.b}`);
      for (const p of pl) S.yerel[`${x.id}|${p}|h`] = 1;
      LS.yaz("mz-yerel", S.yerel);
      cekmeceKapat();
      ciz();
      return geriTost(lid, ik("yayin") + "Şimdi · " + esc(pl.map(plAd).join(", ")), { yerel: pl.map((p) => `${x.id}|${p}|h`) });
    }
    if (a === "yap-basla") {
      const x = kart(S.acik);
      const not = ($("#ic-not")?.value || "").trim();
      await komut("calis", { metin: `Çalış: ${x.b}${x.g ? ` (${x.g})` : ""}${not ? `\nNotum: ${not}` : ""}` }, "▶ " + x.b);
      LS.sil(`mz-not:${x.id}`);
      return cekmeceKapat();
    }
    if (a === "secim-yorum") {
      const balon = el.closest(".secim-balon");
      const alinti = balon.dataset.alinti;
      balon.hidden = true;
      const kutu = document.createElement("div");
      kutu.className = "not-kutu secim-kutu";
      kutu.innerHTML = `<q>${esc(alinti)}</q><textarea rows="2" placeholder="Yorum" aria-label="Yorum"></textarea><button class="btn ana" data-e="secim-ekle">${ik("evet")}Ekle</button>`;
      kutu.dataset.alinti = alinti;
      $(".secim-kutu")?.remove();
      $("#mt-notlar").before(kutu);
      kutu.querySelector("textarea").focus();
      return;
    }
    if (a === "secim-ekle") {
      const kutu = el.closest(".secim-kutu");
      const not = kutu.querySelector("textarea").value.trim();
      if (!not) return;
      const { anah, st, notCiz } = S.metinAcik;
      LS.yaz(anah, { ...st(), notlar: [...st().notlar, { alinti: kutu.dataset.alinti, not }] });
      kutu.remove();
      getSelection()?.removeAllRanges();
      return notCiz();
    }
    if (a === "mt-sil") {
      const { anah, st, notCiz } = S.metinAcik;
      const s = st();
      s.notlar.splice(+ds.j, 1);
      LS.yaz(anah, s);
      return notCiz();
    }
    if (a === "metin-gonder") {
      const { yol, anah, st, b } = S.metinAcik;
      const s = st();
      if (!s.notlar.length && !s.genel?.trim()) return;
      await komut("metin", { yol, notlar: s.notlar, genel: s.genel || "" }, `${b} · ${s.notlar.length}`);
      LS.sil(anah);
      return cekmeceKapat();
    }
    if (a === "gorev-not") {
      const ta = $("#gorev-not");
      const m = ta.value.trim();
      if (!m) return ta.focus();
      await komut("calis", { metin: `${ds.id} (${(S.durum.uretim || []).find((g) => g.id === ds.id)?.b || ""}): ${m}` }, m);
      return cekmeceKapat();
    }
    if (a === "ata") {
      await komut("kurgu-sec", { hedef: ds.vk, kurgu_id: ds.id }, "kurgu · " + (ds.id || "—"));
      return cekmeceKapat();
    }
  } catch (x) {
    tost(ik("hayir") + "Hata", true, x.message);
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#oyn")) return oynaticiKapat();
  if (e.key === "Escape" && $("#cekmece")?.classList.contains("acik")) return cekmeceKapat();
  // Klavye: düğme gibi davranan kart / satır / oynatıcı Enter ve boşlukla açılır
  const el = e.target;
  if ((e.key === "Enter" || e.key === " ") && el.matches?.("[data-e][tabindex]:not(button):not(a)")) { e.preventDefault(); el.click(); }
});
document.addEventListener("click", (e) => { if (e.target.id === "perde") cekmeceKapat(); });
window.addEventListener("hashchange", () => { oynaticiKapat(); S.sekme = location.hash.slice(1) || "onay"; S.sinir = 60; if (oturum.al()) ciz(); scrollTo(0, 0); });

function gecmisAc() {
  const konus = S.durum?.konusma || [];
  cekmeceAc(`${cekmeceBas("Geçmiş")}
    <div class="gecmis-ust">${baglantiHtml()}<button class="btn" data-e="cikis">${ik("cikis")}Çıkış</button></div>
    <div class="liste">${S.bek.map((b) => `<div class="satir ince"><span class="dik sari" title="Birazdan gönderilecek">${ik("saat")}</span><span class="gov"><b>${esc(b.ozet || b.tur)}</b></span>${geriCekBtn(islemBul(b.lid))}</div>`).join("")}${S.komutlar.slice(0, 30).map((k) => `<div class="satir ince">${k.sonuc ? (k.sonuc.ok ? (k.sonuc.bekliyor ? `<span class="dik sari" title="Kaydedildi; Çalış açılınca işlenir">${ik("kumsaat")}</span>` : `<span class="dik yesil">${ik("evet")}</span>`) : `<span class="dik kirmizi" title="${esc(k.sonuc.hata || "")}">${ik("hayir")}</span>`) : `<span class="dik sari" title="${acik() ? "İşleniyor" : "Merkez açılınca işlenecek"}">${ik(acik() ? "calis" : "kumsaat", acik() ? "doner" : "")}</span>`}<span class="gov"><b>${esc(k.ozet || k.tur)}</b>${k.sonuc?.hata ? `<small class="kirmizi">${esc(k.sonuc.hata)}</small>` : ""}</span><small>${zaman(k.zaman)}</small>${k.sonuc?.ok !== false ? geriCekBtn(S.islem.find((i) => i.kid === k.id && !i.geri && i.tur !== "not")) : ""}</div>`).join("") || (S.bek.length ? "" : bos("gecmis", "Komut yok"))}</div>
    ${konus.length ? `<div class="konusma">${konus.map((m) => `<div class="balon sen">${esc(m.metin.replace(/^\[uzak\]\s*/, ""))}<small>${zaman(m.z)}</small></div>${m.cevap || m.calisiyor ? `<div class="balon o">${m.cevap ? mdHtml(m.cevap) : ""}${m.calisiyor ? '<span class="yukleniyor"></span>' : ""}</div>` : ""}`).join("")}</div>` : ""}`, null, "genis");
}

// ---------- giriş ----------
async function girisEkrani() {
  const url = kopruAdresi();
  $("#uyg").innerHTML = `<form class="giris" id="giris" autocomplete="on">
    <span class="marka buyuk">ÖF</span>
    <div id="giris-alan">${url ? '<span class="yukleniyor"></span>' : bos("baglan", "Köprü adresi yok")}</div>
  </form>`;
  if (!url) return;
  depo ||= kopruDepo(url);
  let kurulu = true;
  try { kurulu = (await depo.cagir("durum_sor")).kurulu; } catch { $("#giris-alan").innerHTML = bos("baglan", "Köprüye ulaşılamadı"); return; }
  $("#giris-alan").innerHTML = `
    <input type="text" name="username" value="merkez" autocomplete="username" hidden>
    ${kurulu ? "" : `<label class="alan">${ik("anahtar")}<input id="g-kod" inputmode="numeric" autocomplete="one-time-code" placeholder="Kurulum kodu" aria-label="Kurulum kodu" maxlength="6" required></label>`}
    <label class="alan">${ik("kilit")}<input id="g-sifre" type="password" autocomplete="${kurulu ? "current-password" : "new-password"}" minlength="${kurulu ? 1 : 8}" placeholder="${kurulu ? "Şifre" : "Yeni şifre"}" aria-label="${kurulu ? "Şifre" : "Yeni şifre"}" required autofocus><button type="button" class="ib" id="g-goz" title="Şifreyi göster" aria-label="Şifreyi göster">${ik("goz")}</button></label>
    <button class="btn ana genis" id="g-btn">${kurulu ? "Giriş" : "Şifreyi kaydet"}</button>
    <div id="g-hata" class="g-hata" role="alert"></div>`;
  $("#g-goz").onclick = () => { const i = $("#g-sifre"); i.type = i.type === "password" ? "text" : "password"; };
  $("#giris").onsubmit = async (e) => {
    e.preventDefault();
    const btn = $("#g-btn");
    btn.disabled = true;
    try {
      const j = kurulu ? await depo.cagir("giris", { sifre: $("#g-sifre").value }) : await depo.cagir("sifre_belirle", { kod: $("#g-kod").value.trim(), sifre: $("#g-sifre").value });
      oturum.yaz(j);
      baslat();
    } catch (x) {
      const m = String(x.message);
      const kilit = m.match(/^kilit:(\d+)/);
      $("#g-hata").innerHTML = kilit ? `${ik("kilit")}${Math.ceil(kilit[1] / 60)} dk kilitli` : m === "kisa" ? `${ik("kilit")}En az 8 karakter` : `${ik("hayir")}${kurulu ? "Şifre yanlış" : "Kod ya da şifre yanlış"}`;
      $("#giris").classList.remove("salla");
      void $("#giris").offsetWidth;
      $("#giris").classList.add("salla");
      $("#g-sifre").select();
    } finally { btn.disabled = false; }
  };
}

// ---------- başlangıç ----------
let dongu = null;
function baslat() {
  depo ||= kopruDepo(kopruAdresi());
  iskelet();
  ciz();
  yukle().then(sonucYokla);
  bekZamanla(); // önceki oturumdan kalan (gönderilmemiş) işlemler
  clearInterval(dongu);
  dongu = setInterval(() => { if (!document.hidden) yukle(); }, 30e3);
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && oturum.al() && depo) yukle(), sonucYokla(); });
if (kopruAdresi() && oturum.al()) baslat();
else girisEkrani();
