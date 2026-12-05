// Merkez uzak paneli — statik kabuk (omerfarukermis.com/merkez). İçinde veri yok: şifreyle köprüye (Apps Script) girilir,
// içerik kartları köprünün Drive "Merkez" klasöründeki durum.json dosyasından okunur, komutlar köprüde sıraya girer, Merkez işler.
// Birim = içerik (parçalar + platform durumları). Bölümler: Yapılacak · Onay · Depo (yayına hazır) · Kurgu. Geçmiş yok.
// Medya Drive bağlantılarıyla gösterilir (video: Drive önizleme iframe, görsel: Drive küçük resmi).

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
  yayin: '<circle cx="12" cy="12" r="2"/><path d="M7.5 16.5a6.4 6.4 0 0 1 0-9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.6 19.4a10.5 10.5 0 0 1 0-14.8M19.4 4.6a10.5 10.5 0 0 1 0 14.8"/>',
};
const ik = (ad, cls = "") => `<svg class="ik ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[ad] || ""}</svg>`;
const TUR_IK = { shorts: "shorts", uzun: "uzun", video: "video", foto: "foto", metin: "metin", is: "is", karar: "soru" };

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
const pik = (p) => `<svg class="ik pl" viewBox="0 0 24 24" style="color:${(PL[p] || ["#888"])[0]}" aria-label="${esc(p)}">${(PL[p] || ["", P.kanal])[1]}</svg>`;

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
  };
}
let depo = null;

// ---------- durum ----------
const S = {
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
};
const SEKMELER = [["yap", "Yapılacak"], ["onay", "Onay"], ["depo", "Depo"], ["kurgu", "Kurgu"]];
const kart = (id) => (S.durum?.icerik || []).find((x) => x.id === id);

function kanal(k) {
  return S.durum?.kanallar?.[k] || { ad: k || "?", renk: "#71717a" };
}
const rozet = (k) => { const x = kanal(k); return `<span class="rozet" style="--r:${x.renk}" title="${esc(x.ad)}">${esc((x.ad || "?").trim()[0] || "?")}</span>`; };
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
    if (j.durum && j.durum.zaman !== S.durum?.zaman) {
      const once = S.durum;
      S.durum = j.durum;
      // Yeni durum: kararı Merkez'e işlenmiş içeriklerin iyimser görüntüsü düşer
      if (once) { S.yerel = {}; LS.yaz("mz-yerel", {}); }
    }
    S.hata = "";
  } catch (e) {
    S.hata = e.message;
  }
  ciz();
}
const acik = () => S.sonGorulme && Date.now() - S.sonGorulme < 120e3;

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
      if (!u) return;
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
async function komut(tur, govde, ozet) {
  const id = await depo.komut({ tur, ...govde, zaman: new Date().toISOString() });
  S.komutlar.unshift({ id, tur, ozet: String(ozet || "").slice(0, 140), zaman: new Date().toISOString() });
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
    let yenile = false;
    for (const k of bek) {
      const s = j.sonuclar?.[k.id];
      if (!s) continue;
      k.sonuc = s.yok ? { ok: false, hata: "kayıp" } : s.sonuc || { ok: true };
      k.islendi = s.islendi;
      tost(k.sonuc.ok ? ik("evet") : ik("hayir"), !k.sonuc.ok, k.sonuc.hata);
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
function iskelet() {
  $("#uyg").innerHTML = `
  <header class="ust">
    <span class="marka" title="Merkez">ÖF</span>
    <div class="sayaclar" id="sayaclar"></div>
    <div class="ust-sag">
      <button class="ib" data-e="gecmis" title="Geçmiş">${ik("gecmis")}<i id="komut-say"></i></button>
      <span id="nabiz" class="nabiz"></span>
    </div>
  </header>
  <nav class="alt" id="nav"></nav>
  <main class="ana"><div class="kanallar" id="kanallar"></div><div id="sayfa"></div></main>
  <form class="komut" id="komut-form" autocomplete="off">
    <textarea id="komut" rows="1" placeholder="Merkez'e yaz" enterkeyhint="send"></textarea>
    <button class="gonder" title="Gönder">${ik("gonder")}</button>
  </form>
  <div id="perde" class="perde"></div>
  <aside id="cekmece" class="cekmece" aria-hidden="true"></aside>
  <div id="tostlar"></div>`;
  const ta = $("#komut");
  ta.value = LS.al("mz-taslak", "");
  boyutla(ta);
  ta.addEventListener("input", () => { LS.yaz("mz-taslak", ta.value); boyutla(ta); });
  ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !matchMedia("(pointer:coarse)").matches) { e.preventDefault(); $("#komut-form").requestSubmit(); } });
  $("#komut-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const m = ta.value.trim();
    if (!m) return;
    try {
      await komut("calis", { metin: m }, m);
      ta.value = "";
      LS.sil("mz-taslak");
      boyutla(ta);
      tost(ik("gonder"));
    } catch (x) { tost(ik("hayir"), true, x.message); }
  });
}
const boyutla = (ta) => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 160) + "px"; };

// Sayaç: seçili kanal (ya da hepsi) için toplam video / foto / metin
function ustCiz() {
  const d = S.durum;
  if (!$("#sayaclar")) return;
  if (d?.sayac) {
    const ks = S.kanal ? [S.kanal] : Object.keys(d.sayac);
    const top = (t) => ks.reduce((s, k) => s + (d.sayac[k]?.[t] || 0), 0);
    $("#sayaclar").innerHTML = ["video", "foto", "metin"].map((t) => `<button class="sayac" data-e="sayac" title="${t}">${ik(t)}<b>${say(top(t))}</b></button>`).join("");
  }
  const a = acik();
  const n = $("#nabiz");
  n.className = "nabiz " + (a ? "acik" : "kapali");
  n.title = S.sonGorulme ? new Date(S.sonGorulme).toLocaleString("tr-TR") : "";
  n.innerHTML = a ? "<i></i>" : ik("kumsaat");
}
const bolumdekiler = (bl) => (S.durum?.icerik || []).filter((x) => x.bl === bl && !gizli(x));
const gizli = (x) => S.yerel[x.id] === "asla";
function navCiz() {
  const n = { yap: bolumdekiler("yap").length + (S.durum?.uretim?.length || 0), onay: bolumdekiler("onay").length, depo: bolumdekiler("depo").length, kurgu: 0 };
  $("#nav").innerHTML = SEKMELER.map(([id, ad]) => `<a href="#${id}" class="${S.sekme === id ? "aktif" : ""}" title="${ad}" aria-label="${ad}">${ik(id)}${n[id] ? `<i>${n[id] > 999 ? "999+" : n[id]}</i>` : ""}</a>`).join("");
}
function kanalCiz() {
  const el = $("#kanallar");
  if (!el || !S.durum) return;
  if (S.sekme === "kurgu") return (el.innerHTML = "");
  const l = S.sekme === "yap" ? [...bolumdekiler("yap")] : bolumdekiler(S.sekme);
  const say2 = (k) => l.filter((x) => !k || x.k === k).length;
  el.innerHTML = `<div class="cipler kaydir">
    <button class="cip ${!S.kanal ? "aktif" : ""}" data-e="kanal" data-v="" title="Hepsi">${ik("kanal")}<b>${say2("")}</b></button>
    ${Object.keys(S.durum.kanallar).map((k) => `<button class="cip ${S.kanal === k ? "aktif" : ""}" data-e="kanal" data-v="${k}" title="${esc(kanal(k).ad)}">${rozet(k)}<b>${say2(k)}</b></button>`).join("")}
  </div>`;
}
function komutCipCiz() {
  const b = S.komutlar.filter((k) => !k.sonuc).length;
  const el = $("#komut-say");
  if (el) { el.textContent = b || ""; el.className = b ? "var" : ""; }
}

function ciz() {
  if (!$("#uyg .ust")) iskelet();
  ustCiz();
  navCiz();
  kanalCiz();
  komutCipCiz();
  document.title = "Merkez · " + ((SEKMELER.find((s) => s[0] === S.sekme) || SEKMELER[1])[1]);
  if (!S.durum) {
    $("#sayfa").innerHTML = `<div class="bos">${S.hata ? ik("baglan") : '<span class="yukleniyor"></span>'}</div>`;
    return;
  }
  const f = { yap: yapCiz, onay: onayCiz, depo: depoCiz, kurgu: kurguCiz }[S.sekme] || onayCiz;
  const html = f();
  if ($("#sayfa").dataset.son !== html) {
    $("#sayfa").innerHTML = html;
    $("#sayfa").dataset.son = html;
    kapaklariBagla($("#sayfa"));
  }
  if ($("#cekmece").classList.contains("acik") && cekmeceYenile) cekmeceYenile();
}

// ---------- kart parçaları ----------
const bos = (ikon) => `<div class="bos">${ik(ikon)}</div>`;
const filtreCip = (ad, deger, secenekler) => `<div class="cipler">${secenekler.map(([v, ikon, n]) => `<button class="cip ${deger === v ? "aktif" : ""}" data-e="filtre" data-ad="${ad}" data-v="${v}" title="${esc(v || "hepsi")}">${ikon}${n !== undefined ? `<b>${say(n)}</b>` : ""}</button>`).join("")}</div>`;
// Platform durumu: paylaşıldı ✓ · planlı (tarih) · onay ? · revize ↻ · asla ✕
const PL_D = { paylasildi: ["evet", "yesil"], planli: ["takvim", "mavi"], onaylandi: ["evet", "mavi"], onay: ["soru", "sari"], revize: ["revize", "turuncu"], asla: ["hayir", "gri"], gecti: ["saat", "gri"] };
function plDurum(x, p) {
  const y = S.yerel[x.id];
  const v = x.pl?.[p] || {};
  const t = S.yerel[`${x.id}|${p}`];
  if (t !== undefined) return { ...v, d: "planli", t, i: 1, o: 0 };
  if (y === "onay" && ["onay", "revize"].includes(v.d)) return { ...v, d: "onaylandi" };
  if (y === "revize") return { ...v, d: "revize" };
  return v;
}
const plSatir = (x, tarihli = false) => Object.keys(x.pl || {}).length ? `<div class="pler">${Object.keys(x.pl).map((p) => {
  const v = plDurum(x, p);
  const [i, c] = PL_D[v.d] || ["saat", "gri"];
  return `<span class="plc ${c}" title="${esc(p)} · ${esc(v.d || "")}${v.t ? " · " + esc(v.t) : ""}">${pik(p)}${tarihli && v.d === "planli" && v.t ? `<em class="${v.o ? "oneri" : ""}">${esc(gunAy(v.t))}</em>` : ik(i, "mini")}</span>`;
}).join("")}</div>` : "";
// Parçalar: video · kapak · senaryo · başlık · açıklama (var / aday var / yok)
function parcaSatir(x) {
  const p = [];
  if (["shorts", "uzun", "video"].includes(x.t) || x.vk || x.va) p.push(["video", x.vk || x.v ? (x.va?.length ? "aday" : "var") : x.va?.length ? "aday" : "yok"]);
  if (x.t !== "metin" || x.kp || x.ka) p.push(["kapak", x.ka?.length ? "aday" : x.kp || x.m ? "var" : "yok"]);
  if (x.mt?.length) p.push(["metin", x.mt.some((t) => t.on) ? "aday" : "var"]);
  if (x.bs?.length || x.pb) p.push(["baslik", x.bs?.length > 1 ? "aday" : "var"]);
  if (x.ac) p.push(["aciklama", "var"]);
  return p.length ? `<div class="parcalar">${p.map(([a, d]) => `<span class="pc ${d}" title="${a}">${ik(a, "mini")}</span>`).join("")}</div>` : "";
}
function kartHtml(x, tarihli = false) {
  const metinKart = !x.m && (x.x || x.t === "metin");
  return `<div class="kart ${metinKart ? "metinli" : ""} ${S.yerel[x.id] ? "y-" + S.yerel[x.id] : ""}" data-e="ic-ac" data-id="${esc(x.id)}">
    ${metinKart ? `<div class="kart-metin">${esc(x.x || x.b)}</div>` : kp(x.m, x.t)}
    ${rozet(x.k)}<span class="kose">${ik(TUR_IK[x.t] || "video")}${x.r ? ik("revize") : ""}</span>
    <div class="kart-alt">${metinKart ? "" : `<b>${esc(x.b)}</b>`}${parcaSatir(x)}${plSatir(x, tarihli)}</div>
  </div>`;
}
const kanaldan = (l) => l.filter((x) => !S.kanal || x.k === S.kanal);
function izgara(l, tarihli = false) {
  const g = l.slice(0, S.sinir);
  return `<div class="izgara">${g.map((x) => kartHtml(x, tarihli)).join("")}</div>${l.length > g.length ? `<button class="btn daha" data-e="daha">${ik("asagi")}<b>${say(l.length - g.length)}</b></button>` : ""}`;
}

// ---------- bölümler ----------
const DURUM_IK = { yapilacak: ["saat", "sari"], yarim: ["yarim", "turuncu"], uretimde: ["calis", "mavi doner"], calisiyor: ["calis", "mavi doner"], basliyor: ["calis", "mavi doner"], bekliyor: ["soru", "sari"], tamamlandi: ["evet", "yesil"] };
const dik = (d) => { const [a, c] = DURUM_IK[d] || ["saat", "gri"]; return `<span class="dik ${c}" title="${esc(d)}">${ik(a)}</span>`; };
function yapCiz() {
  const uretim = (S.durum.uretim || []).filter((g) => !S.kanal || g.u.some((u) => u.k === S.kanal));
  const l = kanaldan(bolumdekiler("yap")).sort((a, b) => (a.d === "uretimde" ? -1 : 0) - (b.d === "uretimde" ? -1 : 0) || (a.o ?? 9) - (b.o ?? 9));
  if (!uretim.length && !l.length) return bos("yap");
  return `<div class="liste">${uretim.map((g) => {
    const u = g.u[0] || {};
    const son = g.u.map((x) => x.s).find(Boolean);
    return `<button class="satir gorev canli" data-e="gorev" data-id="${esc(g.id)}">
      <span class="ajan">${esc(u.i || "•")}</span>
      <span class="gov"><b>${esc(g.b)}</b>${son ? `<small class="mono">${esc(son)}</small>` : ""}</span>
      <span class="sag">${g.u.length > 1 ? `<em>${g.u.length}</em>` : ""}${rozet(u.k)}${dik("calisiyor")}</span>
    </button>`;
  }).join("")}${l.map((y) => `
    <button class="satir" data-e="ic-ac" data-id="${esc(y.id)}">
      ${rozet(y.k)}<span class="tur">${ik(TUR_IK[y.t] || "is")}</span>
      <span class="gov"><b>${esc(y.b)}</b>${y.n ? `<small>${esc(y.n)}</small>` : ""}</span>
      ${dik(y.d)}
    </button>`).join("")}</div>`;
}
const ONAY_F = [["", "hepsi"], ["video", "video"], ["kapak", "kapak"], ["metin", "metin"], ["karar", "soru"]];
const onayTur = (x) => (x.d === "karar" ? "karar" : x.t === "metin" || x.t === "foto" ? (x.mt?.length && !x.x ? "metin" : "metin") : x.ka?.length && !x.vk && !x.va ? "kapak" : "video");
function onayCiz() {
  const hepsi = kanaldan(bolumdekiler("onay"));
  const f = S.filtre.onay || "";
  const say2 = (t) => hepsi.filter((x) => !t || onayTur(x) === t).length;
  const l = hepsi.filter((x) => !f || onayTur(x) === f);
  return filtreCip("onay", f, ONAY_F.filter(([v]) => !v || say2(v)).map(([v, i]) => [v, ik(i), say2(v)])) + (l.length ? izgara(l) : bos("onay"));
}
function depoCiz() {
  const l = kanaldan(bolumdekiler("depo"));
  // en yakın plan tarihi önce
  const ilk = (x) => Object.values(x.pl || {}).map((v) => v.t || "9").sort()[0] || "9";
  return l.length ? izgara([...l].sort((a, b) => ilk(a).localeCompare(ilk(b))), true) : bos("depo");
}
function kurguCiz() {
  const f = S.filtre.kurgu || "shorts";
  const hepsi = S.durum.kurgu || [];
  const l = hepsi.filter((s) => s.tur === f);
  const atanan = new Set((S.durum.atama || []).map((a) => a.kurgu_id));
  return filtreCip("kurgu", f, [["shorts", ik("dikey"), hepsi.filter((s) => s.tur === "shorts").length], ["uzun", ik("yatay"), hepsi.filter((s) => s.tur === "uzun").length]]) +
    `<div class="izgara ${f === "uzun" ? "yatay" : ""}">${l.map((s) => `
    <div class="kart" data-e="kurgu-ac" data-id="${esc(s.id)}">
      ${kp(s.m, "video")}${atanan.has(s.id) ? `<span class="kose yesil">${ik("evet")}</span>` : ""}
      <div class="kart-alt"><b>${esc(s.ad)}</b>${s.kn?.length ? `<small>${esc(s.kn.join(" · "))}</small>` : ""}</div>
    </div>`).join("")}</div>`;
}

// ---------- çekmece ----------
let cekmeceYenile = null;
function cekmeceAc(html, yenile = null, sinif = "") {
  const c = $("#cekmece");
  c.className = "cekmece acik " + sinif;
  c.setAttribute("aria-hidden", "false");
  c.innerHTML = `<div class="tutamak" data-e="kapat"></div><button class="ib kapat" data-e="kapat" title="Kapat">${ik("kapat")}</button><div class="cekmece-ic">${html}</div>`;
  $("#perde").classList.add("acik");
  cekmeceYenile = yenile;
  kapaklariBagla(c);
  gorselleriYukle(c);
  document.body.classList.add("kilit");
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
}

// Oynatıcı: önce küçük kapak; dokununca Drive önizlemesi (iframe). Drive'da yoksa istenir; yasak klasördeyse ⊘.
const oynatici = (o, tur = "video") => {
  if (o.v) return `<div class="oynatici" data-e="oynat" data-v="${esc(o.v)}">${kp(o.m, tur, "genis")}<span class="oynat-btn">${ik("oynat")}</span></div>`;
  if (o.vk && !o.yk) return `<div class="oynatici" data-e="iste" data-vk="${esc(o.vk)}">${kp(o.m, tur, "genis")}<span class="oynat-btn ${S.istendi[o.vk] ? "bekle" : ""}">${ik(S.istendi[o.vk] ? "kumsaat" : "oynat")}</span></div>`;
  if (o.f) return `<div class="oynatici foto" data-f="${esc(o.f)}">${kp(o.m, "foto", "genis")}</div>`;
  return `<div class="oynatici">${kp(o.m, tur, "genis")}${o.yk ? `<span class="oynat-btn soluk">${ik("yasak")}</span>` : ""}</div>`;
};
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
function icerikAc(id) {
  const x = kart(id);
  if (!x) return;
  S.acik = id;
  const notAnah = `mz-not:${id}`;
  const adaylar = [...(x.va || []).map((a, i) => ({ ...a, tur: "video", k: "v" + i })), ...(x.ka || []).map((a, i) => ({ ...a, tur: "foto", k: "k" + i }))];
  const ana = x.x && !x.m ? `<div class="metin-blok">${esc(x.x)}</div>` : x.vk || x.v || x.kp ? oynatici(x.kp && !x.vk ? { ...x.kp, m: x.m } : x, x.t === "metin" ? "metin" : "video") : x.m ? oynatici({ m: x.m }, "foto") : "";
  const onayda = x.bl === "onay";
  const depoda = x.bl === "depo";
  cekmeceAc(`${ana}
    <div class="baslik-satir">${rozet(x.k)}<span class="tur">${ik(TUR_IK[x.t] || "video")}</span><b>${esc(x.b)}</b></div>
    ${x.s?.length ? `<div class="sorunlar">${x.s.map((s) => `<p>${esc(s)}</p>`).join("")}</div>` : ""}
    ${x.n ? `<p class="ikincil">${esc(x.n)}</p>` : ""}
    ${adaylar.length ? `<div class="adaylar">${adaylar.map((a) => {
      const d = LS.al(adayAnah(x, a.k), {});
      return `<div class="aday ${d.k || ""}" data-a="${a.k}">
        ${oynatici(a, a.tur)}
        <div class="aday-alt"><small>${esc(a.b)}</small>
          <span class="dugmeler"><button class="ib yesil ${d.k === "evet" ? "secili" : ""}" data-e="aday" data-a="${a.k}" data-k="evet" title="Bu">${ik("evet")}</button><button class="ib kirmizi ${d.k === "hayir" ? "secili" : ""}" data-e="aday" data-a="${a.k}" data-k="hayir" title="Olmaz">${ik("hayir")}</button></span>
        </div>
        <textarea rows="1" data-aday-not="${a.k}" placeholder="Not">${esc(d.n || "")}</textarea>
      </div>`;
    }).join("")}</div>` : ""}
    ${parcaDetay(x)}
    ${Object.keys(x.pl || {}).length ? `<div class="pl-kararlar">${Object.keys(x.pl).map((p) => {
      const v = plDurum(x, p);
      const [i, c] = PL_D[v.d] || ["saat", "gri"];
      const degisir = !["paylasildi", "asla"].includes(v.d);
      return `<div class="pl-karar ${c}">${pik(p)}<span class="dur">${ik(i)}${v.t ? `<em class="${v.o ? "oneri" : ""}">${esc(gunAy(v.t))}</em>` : ""}</span>
        ${degisir ? `<label class="ib tarih" title="Tarih">${ik("takvim")}<input type="date" data-e-tarih="${p}" value="${esc((v.t || "").slice(0, 10))}"></label>` : ""}
      </div>`;
    }).join("")}</div>` : ""}
    ${x.vk ? kurguSecici(x) : ""}
    <div class="not-kutu">${ik("kalem")}<textarea id="ic-not" rows="2" placeholder="Not">${esc(LS.al(notAnah, ""))}</textarea></div>
    <div class="yapiskan satir-dugmeler">
      ${x.bl === "yap" ? `<button class="btn ana" data-e="yap-basla" title="Çalış">${ik("basla")}</button><button class="btn" data-e="notlar" title="Gönder">${ik("gonder")}</button>`
      : `${onayda || x.d === "karar" ? `<button class="btn yesil" data-e="karar" data-k="onay" title="Onay">${ik("evet")}</button>` : ""}
         ${x.d === "karar" ? "" : `<button class="btn turuncu" data-e="karar" data-k="revize" title="Revize">${ik("revize")}</button>`}
         <button class="btn kirmizi" data-e="karar" data-k="asla" title="${depoda ? "Paylaşılmayacak" : "Hayır"}">${ik("hayir")}</button>
         ${adaylar.length || onayda ? `<button class="btn" data-e="notlar" title="Notları gönder">${ik("gonder")}<b id="not-say"></b></button>` : ""}`}
    </div>`, null, "genis");
  $("#ic-not").addEventListener("input", (e) => { LS.yaz(notAnah, e.target.value); notSay(x); });
  for (const t of $$("[data-aday-not]")) t.addEventListener("input", () => { const k = adayAnah(x, t.dataset.adayNot); LS.yaz(k, { ...LS.al(k, {}), n: t.value }); notSay(x); });
  for (const i of $$("[data-e-tarih]")) i.addEventListener("change", () => tarihSec(x, i.dataset.eTarih, i.value));
  notSay(x);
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
  if (bas.length) b.push(`<details class="parca" ${bas.length === 1 ? "open" : ""}><summary>${ik("baslik")}<b>${esc(bas[0])}</b>${bas.length > 1 ? `<em>${bas.length}</em>` : ""}</summary>${bas.length > 1 ? `<ol>${bas.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>` : ""}</details>`);
  if (x.ac) b.push(`<details class="parca"><summary>${ik("aciklama")}<span class="tek">${esc(x.ac.slice(0, 90))}</span></summary><p class="pre">${esc(x.ac)}</p></details>`);
  for (const t of x.mt || []) b.push(`<button class="parca satir ince" data-e="metin-ac" data-yol="${esc(t.yol)}">${ik("metin")}<span class="gov"><b>${esc(t.ad)}</b></span>${t.md ? ik("goz") : ik("kumsaat")}</button>`);
  return b.length ? `<div class="parcalar-detay">${b.join("")}</div>` : "";
}
function kurguSecici(o) {
  const at = (S.durum.atama || []).find((a) => a.vk === o.vk);
  const s = at && (S.durum.kurgu || []).find((x) => x.id === at.kurgu_id);
  return `<button class="satir ince" data-e="kurgu-sec" data-vk="${esc(o.vk)}">${ik("kurgu")}<span class="gov"><b>${s ? esc(s.ad) : "Kurgu"}</b></span>${ik("asagi")}</button>`;
}
async function tarihSec(x, p, t) {
  try {
    await komut("plan", { icerik: x.id, platform: p, tarih: t }, `${p} → ${t || "plan"} · ${x.b}`);
    S.yerel[`${x.id}|${p}`] = t;
    LS.yaz("mz-yerel", S.yerel);
    tost(ik("takvim"));
    ciz();
  } catch (e) { tost(ik("hayir"), true, e.message); }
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
  const x = (S.durum.icerik || []).find((c) => (c.mt || []).some((t) => t.yol === yol));
  const t = x?.mt.find((m) => m.yol === yol);
  if (!t) return;
  const anah = `mz-metin:${yol}`;
  const st = () => LS.al(anah, { notlar: [], genel: "" });
  cekmeceAc(`<div class="baslik-satir">${rozet(x.k)}<span class="tur">${ik("metin")}</span><b>${esc(x.b)}</b></div>
    <article class="okuyucu" id="okuyucu">${t.md ? '<span class="yukleniyor"></span>' : `<div class="bos">${ik("kumsaat")}</div>`}</article>
    <div id="mt-notlar" class="mt-notlar"></div>
    <div class="not-kutu">${ik("kalem")}<textarea id="mt-genel" rows="2" placeholder="Genel">${esc(st().genel || "")}</textarea></div>
    <div class="yapiskan"><button class="btn ana" data-e="metin-gonder" title="Notları gönder">${ik("gonder")}<b id="mt-say"></b></button></div>
    <div id="secim-balon" class="secim-balon" hidden><button class="ib dolu" data-e="secim-yorum" title="Yorum">${ik("kalem")}</button></div>`, null, "genis metin");
  const notCiz = () => {
    const s = st();
    $("#mt-notlar").innerHTML = s.notlar.map((n, j) => `<div class="mt-not"><q>${esc(n.alinti)}</q><span>${esc(n.not)}</span><button class="ib" data-e="mt-sil" data-j="${j}" title="Sil">${ik("kapat")}</button></div>`).join("");
    $("#mt-say").textContent = s.notlar.length + (s.genel?.trim() ? 1 : 0) || "";
  };
  S.metinAcik = { yol, anah, notCiz, st, b: x.b };
  $("#mt-genel").addEventListener("input", (e) => { LS.yaz(anah, { ...st(), genel: e.target.value }); notCiz(); });
  notCiz();
  if (t.md) {
    try { $("#okuyucu").innerHTML = mdHtml(await depo.metin(t.md)); } catch { $("#okuyucu").innerHTML = `<div class="bos">${ik("baglan")}</div>`; }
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
  b.style.left = Math.min(innerWidth - 56, Math.max(8, r.left + r.width / 2 - 22)) + "px";
  b.dataset.alinti = s.toString().trim().slice(0, 600);
}
document.addEventListener("selectionchange", () => { clearTimeout(secimBalon.z); secimBalon.z = setTimeout(secimBalon, 180); });

function gorevAc(id) {
  const g = (S.durum.uretim || []).find((x) => x.id === id);
  if (!g) return;
  cekmeceAc(`<div class="baslik-satir">${dik("calisiyor")}<b>${esc(g.b)}</b></div>
    ${g.u.map((u) => `<div class="uye">
      <div class="uye-bas"><span class="ajan">${esc(u.i || "•")}</span><b>${esc(u.a)}</b>${rozet(u.k)}${dik(u.d)}</div>
      ${u.s ? `<p class="mono kucuk">${esc(u.s)}</p>` : ""}
    </div>`).join("")}
    <div class="not-kutu">${ik("kalem")}<textarea id="gorev-not" rows="2" placeholder="Merkez'e yaz"></textarea><button class="ib dolu" data-e="gorev-not" data-id="${esc(id)}" title="Gönder">${ik("gonder")}</button></div>`);
}

function kurguAc(id) {
  const s = (S.durum.kurgu || []).find((x) => x.id === id);
  if (!s) return;
  cekmeceAc(`${oynatici(s)}
    <div class="baslik-satir"><span class="tur">${ik(s.tur === "uzun" ? "yatay" : "dikey")}</span><b>${esc(s.ad)}</b></div>
    ${s.oz ? `<p class="ikincil">${esc(s.oz)}</p>` : ""}
    ${s.imza?.length ? `<div class="etiketler">${s.imza.map((x) => `<span>${esc(x)}</span>`).join("")}</div>` : ""}
    ${s.kn?.length ? `<div class="etiketler soluk">${s.kn.map((x) => `<span>${ik("kanal", "mini")}${esc(x)}</span>`).join("")}</div>` : ""}
    <div class="satir-dugmeler"><button class="btn ana" data-e="kurgu-hedef" data-id="${esc(id)}" title="Ata">${ik("kurgu")}${ik("asagi", "mini")}</button></div>`);
}
// Kurgu ata: hedef = görünen video içerikleri
function hedefSec(kurguId) {
  const l = (S.durum.icerik || []).filter((x) => x.vk && x.bl !== "yap");
  cekmeceAc(`<div class="baslik-satir">${ik("kurgu")}<b>${esc((S.durum.kurgu || []).find((s) => s.id === kurguId)?.ad || "")}</b></div>
    <input class="ara" id="hedef-ara" placeholder="Ara" type="search">
    <div class="liste" id="hedef-liste">${l.slice(0, 200).map((x) => `<button class="satir" data-e="ata" data-vk="${esc(x.vk)}" data-id="${esc(kurguId)}" data-ara="${esc(x.b.toLocaleLowerCase("tr-TR"))}">${kp(x.m, x.t, "mini")}<span class="gov"><b>${esc(x.b)}</b></span>${rozet(x.k)}</button>`).join("") || bos("video")}</div>`);
  $("#hedef-ara").addEventListener("input", (e) => { const q = e.target.value.toLocaleLowerCase("tr-TR"); for (const b of $$("#hedef-liste [data-ara]")) b.hidden = !!q && !b.dataset.ara.includes(q); });
}
function stilSec(vk) {
  const l = S.durum.kurgu || [];
  const at = (S.durum.atama || []).find((a) => a.vk === vk);
  const f = S.filtre["kurgu-sec"] || "shorts";
  S.stilSecVk = vk;
  cekmeceAc(`<div class="baslik-satir">${ik("kurgu")}</div>
    ${filtreCip("kurgu-sec", f, [["shorts", ik("dikey")], ["uzun", ik("yatay")]])}
    <div class="izgara kucuk">${l.filter((s) => s.tur === f).map((s) => `<div class="kart ${at?.kurgu_id === s.id ? "secili" : ""}" data-e="ata" data-vk="${esc(vk)}" data-id="${esc(s.id)}" title="${esc(s.ad)}">${kp(s.m, "video")}<div class="kart-alt"><b>${esc(s.ad)}</b></div></div>`).join("")}</div>
    ${at ? `<div class="satir-dugmeler"><button class="btn" data-e="ata" data-vk="${esc(vk)}" data-id="" title="Kaldır">${ik("hayir")}</button></div>` : ""}`);
}

// Sayaç: kanal başına toplam (liste değil)
function sayacAc() {
  const s = S.durum?.sayac || {};
  const top = (t) => Object.values(s).reduce((a, k) => a + (k[t] || 0), 0);
  cekmeceAc(`<table class="sayac-tablo">
    <thead><tr><th></th><th title="video">${ik("video")}</th><th title="foto">${ik("foto")}</th><th title="metin">${ik("metin")}</th><th title="yayında">${ik("yayin")}</th></tr></thead>
    <tbody>${Object.entries(s).map(([k, v]) => `<tr class="${S.kanal === k ? "secili" : ""}" data-e="kanal" data-v="${k}"><td>${rozet(k)}<span>${esc(kanal(k).ad)}</span></td><td>${say(v.video)}</td><td>${say(v.foto)}</td><td>${say(v.metin)}</td><td>${v.yayinda == null ? "–" : say(v.yayinda)}</td></tr>`).join("")}</tbody>
    <tfoot><tr data-e="kanal" data-v=""><td>${ik("kanal")}</td><td>${say(top("video"))}</td><td>${say(top("foto"))}</td><td>${say(top("metin"))}</td><td>${say(top("yayinda"))}</td></tr></tfoot>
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
    if (a === "filtre") { S.filtre[ds.ad] = ds.v; S.sinir = 60; LS.yaz("mz-filtre", S.filtre); if (ds.ad === "kurgu-sec") return stilSec(S.stilSecVk); return ciz(); }
    if (a === "kanal") { S.kanal = ds.v; S.sinir = 60; LS.yaz("mz-kanal", S.kanal); if ($("#cekmece").classList.contains("acik")) cekmeceKapat(); return ciz(); }
    if (a === "daha") { S.sinir += 90; return ciz(); }
    if (a === "sayac") return sayacAc();
    if (a === "ic-ac") return icerikAc(ds.id);
    if (a === "gorev") return gorevAc(ds.id);
    if (a === "kurgu-ac") return kurguAc(ds.id);
    if (a === "kurgu-hedef") return hedefSec(ds.id);
    if (a === "kurgu-sec") return stilSec(ds.vk);
    if (a === "metin-ac") return metinAc(ds.yol);
    if (a === "gecmis") return gecmisAc();
    if (a === "cikis") { oturum.sil(); return location.reload(); }
    if (a === "oynat") {
      el.innerHTML = `<iframe src="${esc(depo.videoUrl(ds.v))}" allow="autoplay; fullscreen" allowfullscreen referrerpolicy="no-referrer"></iframe>`;
      el.removeAttribute("data-e");
      el.classList.add("oynuyor");
      return;
    }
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
      for (const b of $$("[data-e=aday]", kutu)) b.classList.toggle("secili", b.dataset.k === d.k);
      return notSay(x);
    }
    if (a === "notlar") {
      const x = kart(S.acik);
      const notlar = notSatirlari(x);
      if (!notlar.length) return $("#ic-not")?.focus();
      await komut("not", { icerik: x.id, b: x.b, notlar }, `${x.b} · ${notlar.length}`);
      notTemizle(x);
      return cekmeceKapat();
    }
    if (a === "karar") {
      const x = kart(S.acik);
      const not = ($("#ic-not")?.value || "").trim();
      if (ds.k === "revize" && !not) { $("#ic-not").focus(); return tost(ik("kalem"), true); }
      // Aday seçimleri / notlar önce gider (aynı mesaja düşer)
      const notlar = notSatirlari(x).filter(([b]) => b !== x.b);
      if (notlar.length) await komut("not", { icerik: x.id, b: x.b, notlar }, `${x.b} · ${notlar.length}`);
      await komut("karar", { icerik: x.id, b: x.b, karar: ds.k, not }, `${{ onay: "✓", asla: "✕", revize: "↻" }[ds.k]} ${x.b}`);
      notTemizle(x);
      S.yerel[x.id] = ds.k;
      LS.yaz("mz-yerel", S.yerel);
      cekmeceKapat();
      return ciz();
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
      kutu.innerHTML = `<q>${esc(alinti)}</q><textarea rows="2" placeholder="Yorum"></textarea><button class="ib dolu" data-e="secim-ekle" title="Ekle">${ik("evet")}</button>`;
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
    tost(ik("hayir"), true, x.message);
  }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#cekmece")?.classList.contains("acik")) cekmeceKapat(); });
document.addEventListener("click", (e) => { if (e.target.id === "perde") cekmeceKapat(); });
window.addEventListener("hashchange", () => { S.sekme = location.hash.slice(1) || "onay"; S.sinir = 60; if (oturum.al()) ciz(); scrollTo(0, 0); });

function gecmisAc() {
  const konus = S.durum?.konusma || [];
  cekmeceAc(`<div class="baslik-satir">${ik("gecmis")}<span class="bosluk"></span><button class="ib" data-e="cikis" title="Çıkış">${ik("cikis")}</button></div>
    <div class="liste">${S.komutlar.slice(0, 30).map((k) => `<div class="satir ince">${k.sonuc ? (k.sonuc.ok ? `<span class="dik yesil">${ik("evet")}</span>` : `<span class="dik kirmizi" title="${esc(k.sonuc.hata || "")}">${ik("hayir")}</span>`) : `<span class="dik sari">${ik(acik() ? "calis" : "kumsaat", acik() ? "doner" : "")}</span>`}<span class="gov"><b>${esc(k.ozet || k.tur)}</b>${k.sonuc?.hata ? `<small class="kirmizi">${esc(k.sonuc.hata)}</small>` : ""}</span><small>${zaman(k.zaman)}</small></div>`).join("") || bos("gecmis")}</div>
    ${konus.length ? `<div class="konusma">${konus.map((m) => `<div class="balon sen">${esc(m.metin.replace(/^\[uzak\]\s*/, ""))}<small>${zaman(m.z)}</small></div>${m.cevap || m.calisiyor ? `<div class="balon o">${m.cevap ? mdHtml(m.cevap) : ""}${m.calisiyor ? '<span class="yukleniyor"></span>' : ""}</div>` : ""}`).join("")}</div>` : ""}`, null, "genis");
}

// ---------- giriş ----------
async function girisEkrani() {
  const url = kopruAdresi();
  $("#uyg").innerHTML = `<form class="giris" id="giris" autocomplete="on">
    <span class="marka buyuk">ÖF</span>
    <div id="giris-alan">${url ? '<span class="yukleniyor"></span>' : ik("baglan")}</div>
  </form>`;
  if (!url) return;
  depo ||= kopruDepo(url);
  let kurulu = true;
  try { kurulu = (await depo.cagir("durum_sor")).kurulu; } catch { $("#giris-alan").innerHTML = ik("baglan"); return; }
  $("#giris-alan").innerHTML = `
    <input type="text" name="username" value="merkez" autocomplete="username" hidden>
    ${kurulu ? "" : `<label class="alan">${ik("anahtar")}<input id="g-kod" inputmode="numeric" autocomplete="one-time-code" placeholder="••••••" maxlength="6" required></label>`}
    <label class="alan">${ik("kilit")}<input id="g-sifre" type="password" autocomplete="${kurulu ? "current-password" : "new-password"}" minlength="${kurulu ? 1 : 8}" required autofocus><button type="button" class="ib" id="g-goz" title="Göster">${ik("goz")}</button></label>
    <button class="btn ana genis" id="g-btn" title="Giriş">${ik(kurulu ? "evet" : "anahtar")}</button>
    <div id="g-hata" class="g-hata"></div>`;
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
      $("#g-hata").innerHTML = kilit ? `${ik("kilit")}<b>${Math.ceil(kilit[1] / 60)} dk</b>` : m === "kisa" ? `${ik("kilit")}<b>8+</b>` : ik("hayir");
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
  clearInterval(dongu);
  dongu = setInterval(() => { if (!document.hidden) yukle(); }, 30e3);
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && oturum.al() && depo) yukle(), sonucYokla(); });
if (kopruAdresi() && oturum.al()) baslat();
else girisEkrani();
