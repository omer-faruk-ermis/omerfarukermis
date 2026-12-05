/* omerfarukermis.com — ortak davranışlar + yardımcılar + kendi reklam sistemi.
   Bağımlılık yok. site-config.js bundan ÖNCE yüklenmeli. */
(function () {
  "use strict";
  var S = window.SITE || {};
  var doc = document, root = doc.documentElement;

  /* ---------- tema ---------- */
  try {
    var saved = localStorage.getItem("theme");
    if (saved) root.setAttribute("data-theme", saved);
    else if (!root.hasAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: light)").matches && root.dataset.defaultTheme !== "dark") root.setAttribute("data-theme", "light");
  } catch (e) {}
  function toggleTheme() {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  }

  /* ---------- yardımcılar (araç sayfaları kullanır) ---------- */
  var nf = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });
  var UI = {
    $: function (s, c) { return (c || doc).querySelector(s); },
    $$: function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); },
    fmt: function (n, d) {
      if (n === null || n === undefined || !isFinite(n)) return "—";
      if (d === undefined) return nf.format(n);
      return new Intl.NumberFormat("tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
    },
    money: function (n) { return isFinite(n) ? new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 2 }).format(n) : "—"; },
    /* "1.234,56" veya "1234.56" -> 1234.56 */
    num: function (v) {
      if (typeof v === "number") return v;
      v = String(v || "").trim().replace(/\s/g, "");
      if (!v) return NaN;
      if (v.indexOf(",") > -1) v = v.replace(/\./g, "").replace(",", ".");
      return parseFloat(v);
    },
    bytes: function (b) {
      if (!isFinite(b)) return "—";
      var u = ["B", "KB", "MB", "GB"], i = 0;
      while (b >= 1024 && i < u.length - 1) { b /= 1024; i++; }
      return (i ? b.toFixed(b < 10 ? 2 : 1).replace(".", ",") : b) + " " + u[i];
    },
    toast: function (msg, ms) {
      var w = doc.querySelector(".toast-wrap");
      if (!w) { w = doc.createElement("div"); w.className = "toast-wrap"; w.setAttribute("aria-live", "polite"); doc.body.appendChild(w); }
      var t = doc.createElement("div"); t.className = "toast"; t.textContent = msg; w.appendChild(t);
      setTimeout(function () { t.remove(); }, ms || 2200);
    },
    copy: function (text) {
      var done = function () { UI.toast("Kopyalandı"); };
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(done);
      var ta = doc.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      doc.body.appendChild(ta); ta.select(); try { doc.execCommand("copy"); done(); } catch (e) {} ta.remove();
    },
    download: function (blob, name) {
      var a = doc.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
      doc.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      track("file_download", { file_name: name });
      afterAction("Dosyan hazır");
    },
    /* Araç işini bitirince çağır: oturumda bir kez köşede kapatılabilir reklam kartı */
    done: function (msg) { afterAction(msg || "İşlem tamam"); },
    /* Sürükle-bırak alanı. opts: {accept:"image/*,.pdf", multiple:true, onFiles:function(files){}} */
    dropzone: function (el, opts) {
      opts = opts || {};
      var input = doc.createElement("input");
      input.type = "file"; input.hidden = true;
      if (opts.accept) input.accept = opts.accept;
      if (opts.multiple) input.multiple = true;
      el.appendChild(input);
      el.setAttribute("tabindex", "0"); el.setAttribute("role", "button");
      var send = function (list) { var f = Array.prototype.slice.call(list || []); if (f.length && opts.onFiles) opts.onFiles(f); };
      el.addEventListener("click", function (e) { if (e.target !== input) input.click(); });
      el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); } });
      input.addEventListener("change", function () { send(input.files); input.value = ""; });
      ["dragenter", "dragover"].forEach(function (ev) { el.addEventListener(ev, function (e) { e.preventDefault(); el.classList.add("is-over"); }); });
      ["dragleave", "drop"].forEach(function (ev) { el.addEventListener(ev, function (e) { e.preventDefault(); el.classList.remove("is-over"); }); });
      el.addEventListener("drop", function (e) { send(e.dataTransfer && e.dataTransfer.files); });
      doc.addEventListener("paste", function (e) { if (opts.paste === false) return; var it = e.clipboardData && e.clipboardData.files; if (it && it.length) send(it); });
      return input;
    },
    /* CDN script'i bir kez yükle -> Promise */
    load: (function () {
      var cache = {};
      return function (src) {
        if (cache[src]) return cache[src];
        cache[src] = new Promise(function (res, rej) {
          var s = doc.createElement("script"); s.src = src; s.async = true; s.crossOrigin = "anonymous";
          s.onload = res; s.onerror = function () { delete cache[src]; rej(new Error("Yüklenemedi: " + src)); };
          doc.head.appendChild(s);
        });
        return cache[src];
      };
    })(),
    wa: function (msg) { return "https://wa.me/" + (S.wa || "905535846263") + (msg ? "?text=" + encodeURIComponent(msg) : ""); },
    track: function (n, p) { track(n, p); }
  };
  window.UI = UI;

  /* ---------- analytics (yalnız SITE.ga4 doluysa) ---------- */
  function track(name, params) {
    try { if (window.gtag) window.gtag("event", name, params || {}); } catch (e) {}
  }
  if (S.ga4) {
    var g = doc.createElement("script"); g.async = true; g.src = "https://www.googletagmanager.com/gtag/js?id=" + S.ga4; doc.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date()); window.gtag("config", S.ga4, { anonymize_ip: true });
  }

  /* ---------- kendi reklamlarım (house ads) ---------- */
  var ART = {
    play: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15171C"/><rect x="26" y="34" width="68" height="52" rx="14" fill="#FF3B30"/><path d="M53 47l20 13-20 13z" fill="#fff"/><circle cx="100" cy="20" r="3" fill="#9BE564"/></svg>',
    ai: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15171C"/><g fill="#9BE564"><circle cx="30" cy="30" r="4"/><circle cx="60" cy="30" r="4" opacity=".4"/><circle cx="90" cy="30" r="4"/><circle cx="30" cy="60" r="4" opacity=".4"/><circle cx="60" cy="60" r="9"/><circle cx="90" cy="60" r="4" opacity=".4"/><circle cx="30" cy="90" r="4"/><circle cx="60" cy="90" r="4" opacity=".4"/><circle cx="90" cy="90" r="4"/></g><g stroke="#9BE564" stroke-width="1.5" opacity=".5"><path d="M30 30L60 60L90 30M30 90L60 60L90 90"/></g></svg>',
    code: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15171C"/><rect x="16" y="26" width="88" height="68" rx="8" fill="#1C1F26" stroke="#2c313b"/><circle cx="28" cy="37" r="3" fill="#FF6B5E"/><circle cx="38" cy="37" r="3" fill="#FFB547"/><circle cx="48" cy="37" r="3" fill="#9BE564"/><path d="M28 58l8 7-8 7" stroke="#9BE564" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="42" y="70" width="26" height="3" rx="1.5" fill="#F4F1EA"/></svg>',
    invite: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15171C"/><rect x="22" y="36" width="76" height="52" rx="6" fill="#F4F1EA"/><path d="M22 40l38 26 38-26" stroke="#c9b48a" stroke-width="2" fill="none"/><circle cx="60" cy="66" r="9" fill="#9b2c2c"/><path d="M56 66h8" stroke="#f4d9a8" stroke-width="2"/></svg>',
    flow: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15171C"/><rect x="14" y="48" width="24" height="24" rx="6" fill="#9BE564"/><rect x="48" y="48" width="24" height="24" rx="6" fill="none" stroke="#9BE564" stroke-width="2"/><rect x="82" y="48" width="24" height="24" rx="6" fill="#FFB547"/><path d="M38 60h10M72 60h10" stroke="#F4F1EA" stroke-width="2"/></svg>',
    ig: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15171C"/><rect x="32" y="32" width="56" height="56" rx="16" fill="none" stroke="#F4F1EA" stroke-width="5"/><circle cx="60" cy="60" r="13" fill="none" stroke="#9BE564" stroke-width="5"/><circle cx="76" cy="44" r="3.5" fill="#F4F1EA"/></svg>',
    tt: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#15171C"/><path d="M66 30v40a12 12 0 1 1-12-12" stroke="#F4F1EA" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M66 30c2 9 9 15 18 15" stroke="#9BE564" stroke-width="7" fill="none" stroke-linecap="round"/></svg>'
  };
  var ADS = [
    { id: "egitim-youtube", w: 3, tags: ["video", "gorsel", "genel"], art: "play", color: "#FF6B5E",
      eyebrow: "Eğitim · YouTube", title: "Kanalını sıfırdan büyüt", text: "15 yıllık içerik tecrübesi: fikir, kurgu, kapak ve shorts sistemi tek programda.", cta: "Programı incele", href: "/egitim/youtube-kanal-buyutme/" },
    { id: "egitim-ai", w: 3, tags: ["metin", "genel", "hesap"], art: "ai", color: "#9BE564",
      eyebrow: "Eğitim · Yapay zekâ", title: "Yapay zekâyı işinde kullan", text: "ChatGPT, Claude ve Gemini ile günde 2 saat kazandıran pratik iş akışları.", cta: "Müfredatı gör", href: "/egitim/yapay-zeka-egitimi/" },
    { id: "egitim-claude-code", w: 3, tags: ["gelistirici", "metin", "genel"], art: "code", color: "#9BE564",
      eyebrow: "Eğitim · AI ile yazılım", title: "Kodu yapay zekâya yazdır", text: "Claude Code ile gerçek proje: planla, yazdır, test et, yayına al.", cta: "Detaylar", href: "/egitim/ai-ile-yazilim-gelistirme/" },
    { id: "egitim-otomasyon", w: 2, tags: ["gorsel", "video", "genel"], art: "flow", color: "#FFB547",
      eyebrow: "Eğitim · Otomasyon", title: "İçerik üretimini otomatiğe bağla", text: "Senaryo, ses, görsel ve paylaşımı ajanlara devreden sistemi birlikte kuralım.", cta: "Sistemi gör", href: "/egitim/ai-icerik-otomasyonu/" },
    { id: "davetiye", w: 3, tags: ["gorsel", "pdf", "zaman", "genel"], art: "invite", color: "#e0b872",
      eyebrow: "Dijital davetiye", title: "Düğününe link ile davetiye", text: "Müzikli, geri sayımlı, konumlu. Tek linkle tüm misafirlerine ulaşır.", cta: "Örnekleri aç", href: "/davetiye/" },
    { id: "yazilim", w: 2, tags: ["gelistirici", "hesap", "pdf", "genel"], art: "code", color: "#9BE564",
      eyebrow: "Özel yazılım", title: "İşine özel CRM, panel, otomasyon", text: "Excel'le dönen işi yazılıma taşıyalım. Fikirden canlıya, AI destekli hızla.", cta: "Projeleri gör", href: "/yazilim/" },
    { id: "davetiye-bebek", w: 1, tags: ["saglik"], art: "invite", color: "#e0b872",
      eyebrow: "Dijital davetiye", title: "Baby shower için link davetiye", text: "Bebek partisi, mevlüt, doğum günü: müzikli, konumlu, tek linkle tüm misafirlere.", cta: "Örnekleri aç", href: "/davetiye/ornekler/" },
    { id: "rehber", w: 1, tags: ["pdf", "gorsel", "hesap", "metin", "genel"], art: "flow", color: "#9BE564",
      eyebrow: "Ücretsiz rehber", title: "Adım adım anlatılmış 17 rehber", text: "e-Devlet'e PDF yükleme, kıdem tazminatı, kira artışı, davetiye sözleri ve daha fazlası.", cta: "Rehberlere göz at", href: "/rehber/" },
    { id: "social-youtube", w: 2, tags: ["genel", "video", "saglik"], art: "play", color: "#FF6B5E", external: "youtube",
      eyebrow: "YouTube · @ermisfaruk", title: "Ücretsiz araçlar, AI taktikleri", text: "Bu siteyi nasıl kurduğumu ve daha fazlasını videolarda anlatıyorum.", cta: "Kanala git" },
    { id: "social-instagram", w: 1, tags: ["genel", "gorsel", "saglik"], art: "ig", color: "#F4F1EA", external: "instagram",
      eyebrow: "Instagram · @labfaruk", title: "Her gün bir AI ipucu", text: "Kaydet, sonra dene. Kısa, işe yarar, reklam kokmayan içerik.", cta: "Takip et" },
    { id: "social-tiktok", w: 1, tags: ["genel"], art: "tt", color: "#9BE564", external: "tiktok",
      eyebrow: "TikTok · @omerfarukermis", title: "Bilmediğin ücretsiz siteler", text: "60 saniyede bir araç, bir taktik.", cta: "İzle" }
  ];
  window.HOUSE_ADS = ADS;

  function pickAd(ctx, exclude) {
    var pool = ADS.filter(function (a) { return exclude.indexOf(a.id) < 0 && location.pathname.indexOf(a.href || "#none") !== 0; });
    var weighted = [];
    pool.forEach(function (a) {
      var w = a.w + (ctx && a.tags.indexOf(ctx) > -1 ? 3 : 0);
      for (var i = 0; i < w; i++) weighted.push(a);
    });
    return weighted[Math.floor(Math.random() * weighted.length)];
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function renderHouse(slot, ad, kind) {
    var href = ad.external ? (S.socials && S.socials[ad.external]) : ad.href;
    if (!href) return;
    if (ad.external) href += (href.indexOf("?") > -1 ? "&" : "?") + "utm_source=omerfarukermis&utm_medium=house_ad&utm_campaign=" + ad.id;
    var ext = ad.external ? ' target="_blank" rel="noopener"' : "";
    var art = '<div class="ad-art">' + (ART[ad.art] || "") + "</div>";
    slot.style.setProperty("--ad-accent", ad.color);
    slot.innerHTML = '<span class="ad-label">Reklam</span><a class="ad-link" href="' + esc(href) + '"' + ext + ' data-ad-id="' + ad.id + '">' +
      (kind === "banner" ? art + '<div class="ad-body">' : art) +
      '<div class="ad-eyebrow">' + esc(ad.eyebrow) + '</div><div class="ad-title">' + esc(ad.title) + '</div><p class="ad-text">' + esc(ad.text) + '</p>' +
      (kind === "banner" ? "</div>" : "") + '<span class="ad-cta">' + esc(ad.cta) + "</span></a>";
    slot.querySelector("a").addEventListener("click", function () { track("house_ad_click", { ad_id: ad.id, page: location.pathname }); });
    track("house_ad_view", { ad_id: ad.id });
  }
  function renderAdsense(slot, kind) {
    var id = S.adsenseSlots && S.adsenseSlots[kind];
    if (!S.adsenseClient || !id) return false;
    if (!doc.querySelector("script[data-adsense]")) {
      var s = doc.createElement("script"); s.async = true; s.dataset.adsense = "1"; s.crossOrigin = "anonymous";
      s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + S.adsenseClient; doc.head.appendChild(s);
    }
    slot.innerHTML = '<ins class="adsbygoogle" style="display:block" data-ad-client="' + S.adsenseClient + '" data-ad-slot="' + id + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    (window.adsbygoogle = window.adsbygoogle || []).push({});
    return true;
  }
  function afterAction(msg) {
    try { if (sessionStorage.getItem("after-ad")) return; sessionStorage.setItem("after-ad", "1"); } catch (e) {}
    setTimeout(function () {
      var ctxEl = UI.$("[data-ad-context]");
      var shown = UI.$$("a[data-ad-id]").map(function (a) { return a.getAttribute("data-ad-id"); });
      var ad = pickAd(ctxEl ? ctxEl.getAttribute("data-ad-context") : "genel", shown);
      if (!ad) return;
      /* Mobilde sonucu örtme: sayfadaki banner reklam yerini "işlem tamam" kartına çevir */
      var banner = UI.$('[data-ad="banner"]');
      if (window.innerWidth < 760 && banner) {
        renderHouse(banner, ad, "banner");
        var ok = doc.createElement("div"); ok.className = "after-ad-ok after-ad-inline"; ok.textContent = "✓ " + msg;
        banner.insertBefore(ok, banner.firstChild);
        banner.classList.add("is-after");
        return;
      }
      var box = doc.createElement("div"); box.className = "after-ad"; box.setAttribute("role", "status");
      box.innerHTML = '<div class="after-ad-top"><span class="after-ad-ok">✓ ' + esc(msg) + '</span><button class="icon-btn" type="button" aria-label="Kapat">×</button></div><div class="after-ad-slot ad ad--banner"></div>';
      doc.body.appendChild(box);
      renderHouse(box.querySelector(".after-ad-slot"), ad, "banner");
      var close = function () { if (box.parentNode) box.parentNode.removeChild(box); };
      box.querySelector("button").addEventListener("click", close);
      setTimeout(function () { box.classList.add("is-in"); }, 20);
      setTimeout(function () { if (!box.matches(":hover")) close(); }, 20000);
    }, 900);
  }
  /* <div class="ad ad--card" data-ad="card" data-ad-context="pdf"></div> */
  function mountAds() {
    var used = [];
    UI.$$("[data-ad]").forEach(function (slot) {
      var kind = slot.getAttribute("data-ad") || "card";
      slot.classList.add("ad", "ad--" + kind);
      var useHouse = !S.adsenseClient || Math.random() < (S.houseAdShare == null ? 0.5 : S.houseAdShare);
      if (!useHouse && renderAdsense(slot, kind)) return;
      var forced = slot.getAttribute("data-ad-id");
      var ad = forced ? ADS.filter(function (a) { return a.id === forced; })[0] : pickAd(slot.getAttribute("data-ad-context"), used);
      if (!ad) return;
      used.push(ad.id);
      renderHouse(slot, ad, kind);
    });
  }

  /* ---------- sayfa hazır ---------- */
  function ready() {
    UI.$$("[data-theme-toggle]").forEach(function (b) { b.addEventListener("click", toggleTheme); });
    var header = UI.$(".site-header"), menu = UI.$(".menu-btn");
    if (header && menu) menu.addEventListener("click", function () {
      var open = header.getAttribute("data-open") === "true";
      header.setAttribute("data-open", String(!open)); menu.setAttribute("aria-expanded", String(!open));
    });
    /* aktif menü */
    UI.$$(".nav a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (h !== "/" && location.pathname.indexOf(h) === 0) a.setAttribute("aria-current", "page");
    });
    /* WhatsApp bağlantıları: <a data-wa="Mesaj metni"> */
    UI.$$("[data-wa]").forEach(function (a) {
      a.href = UI.wa(a.getAttribute("data-wa"));
      a.target = "_blank"; a.rel = "noopener";
      a.addEventListener("click", function () { track("generate_lead", { method: "whatsapp", page: location.pathname }); });
    });
    UI.$$("[data-mail]").forEach(function (a) {
      var subj = a.getAttribute("data-mail") || "Web sitesi üzerinden";
      a.href = "mailto:" + (S.email || "omerfarukermis171@gmail.com") + "?subject=" + encodeURIComponent(subj);
      a.addEventListener("click", function () { track("generate_lead", { method: "email", page: location.pathname }); });
    });
    UI.$$("[data-copy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-copy"); var el = t && t.charAt(0) === "#" ? UI.$(t) : null;
        UI.copy(el ? (el.value !== undefined ? el.value : el.textContent) : t);
      });
    });
    UI.$$("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });
    /* reveal */
    var rv = UI.$$(".reveal");
    if (rv.length && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
      rv.forEach(function (e) { io.observe(e); });
    } else rv.forEach(function (e) { e.classList.add("is-in"); });
    mountAds();
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", ready); else ready();
})();
