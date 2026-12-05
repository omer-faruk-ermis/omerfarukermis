/* /egitim/ ortak davranışlar: yapışkan CTA, ön kayıt formu, müfredat, program testi.
   core.js'ten SONRA (defer) yüklenir; UI hazır olduğunda çalışır. */
(function () {
  "use strict";
  var doc = document;
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function track(n, p) { if (window.UI) window.UI.track(n, p); }
  function waUrl(msg) { return window.UI ? window.UI.wa(msg) : "https://wa.me/905535846263?text=" + encodeURIComponent(msg); }
  /* "noopener" özelliği window.open'ın null dönmesine yol açar; açılışı kontrol edip opener'ı elle kesiyoruz */
  function openUrl(u) { var w = window.open(u, "_blank"); if (w) { try { w.opener = null; } catch (e) {} } else location.href = u; }

  function init() {
    /* ---------- yapışkan CTA: hero görünmezken açılır, footer'a gelince kapanır ---------- */
    var bar = $(".sticky-cta"), hero = $("[data-hero]"), foot = $(".site-footer"), form = $("#on-kayit");
    if (bar && hero && "IntersectionObserver" in window) {
      var heroOut = false, footIn = false, formIn = false;
      var upd = function () {
        var on = heroOut && !footIn && !formIn;
        bar.classList.toggle("is-on", on);
        doc.body.classList.toggle("has-sticky", on);
        bar.setAttribute("aria-hidden", on ? "false" : "true");
        $$("a,button", bar).forEach(function (el) { el.tabIndex = on ? 0 : -1; });
      };
      new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; upd(); }).observe(hero);
      if (foot) new IntersectionObserver(function (e) { footIn = e[0].isIntersecting; upd(); }).observe(foot);
      if (form) new IntersectionObserver(function (e) { formIn = e[0].isIntersecting; upd(); }, { threshold: 0.25 }).observe(form);
      upd();
    }

    /* ---------- müfredat: tümünü aç/kapat ---------- */
    $$("[data-toggle-all]").forEach(function (btn) {
      var box = $(btn.getAttribute("data-toggle-all"));
      if (!box) return;
      btn.addEventListener("click", function () {
        var mods = $$("details", box), open = mods.some(function (d) { return !d.open; });
        mods.forEach(function (d) { d.open = open; });
        btn.textContent = open ? "Tümünü kapat" : "Tümünü aç";
        btn.setAttribute("aria-expanded", String(open));
      });
    });

    /* ---------- fiyat kartı -> formdaki paketi seç ---------- */
    $$("[data-pick-tier]").forEach(function (a) {
      a.addEventListener("click", function () {
        var sel = $("#pf-paket");
        if (sel) sel.value = a.getAttribute("data-pick-tier");
      });
    });

    /* ---------- ön kayıt formu: WhatsApp / e-posta mesajı oluşturur, hiçbir yere kaydetmez ---------- */
    $$("form[data-prereg]").forEach(function (f) {
      var program = f.getAttribute("data-prereg");
      var err = $(".err", f);
      function collect() {
        var ad = f.elements.ad.value.trim(), ilet = f.elements.iletisim.value.trim();
        var lvlEl = f.querySelector("input[name=seviye]:checked");
        [f.elements.ad, f.elements.iletisim].forEach(function (el) { el.removeAttribute("aria-invalid"); });
        if (!ad) { f.elements.ad.setAttribute("aria-invalid", "true"); f.elements.ad.focus(); err.textContent = "Adını yazar mısın?"; return null; }
        if (!/^\S+@\S+\.\S+$/.test(ilet) && ilet.replace(/\D/g, "").length < 10) { f.elements.iletisim.setAttribute("aria-invalid", "true"); f.elements.iletisim.focus(); err.textContent = "Sana dönebilmem için e-posta ya da telefon gerekli."; return null; }
        err.textContent = "";
        var paket = f.elements.paket ? f.elements.paket.value : "";
        var lines = [
          "Merhaba Ömer, " + program + " için ön kayıt yaptırmak istiyorum.",
          "",
          "Ad: " + ad,
          "İletişim: " + ilet
        ];
        if (paket) lines.push("Paket: " + paket);
        if (lvlEl) lines.push("Seviye: " + lvlEl.value);
        var hedef = f.elements.hedef.value.trim();
        if (hedef) lines.push("Hedefim: " + hedef);
        return lines.join("\n");
      }
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var msg = collect(); if (!msg) return;
        track("generate_lead", { method: "whatsapp_form", program: program });
        openUrl(waUrl(msg));
      });
      var mailBtn = $("[data-prereg-mail]", f);
      if (mailBtn) mailBtn.addEventListener("click", function () {
        var msg = collect(); if (!msg) return;
        track("generate_lead", { method: "email_form", program: program });
        var to = (window.SITE && window.SITE.email) || "omerfarukermis171@gmail.com";
        location.href = "mailto:" + to + "?subject=" + encodeURIComponent("Ön kayıt: " + program) + "&body=" + encodeURIComponent(msg);
      });
    });

    /* ---------- program testi (hub) ---------- */
    var quiz = $("#quiz");
    if (quiz) initQuiz(quiz);
  }

  function initQuiz(root) {
    var P = JSON.parse($("#quiz-data").textContent);
    var steps = $$("fieldset", root), res = $(".quiz-res", root), bar = $(".quiz-bar i", root);
    var back = $("[data-q-back]", root), next = $("[data-q-next]", root), nav = $(".quiz-nav", root);
    var i = 0;
    function show() {
      steps.forEach(function (s, k) { s.hidden = k !== i; });
      res.hidden = true; nav.hidden = false;
      back.disabled = i === 0;
      next.textContent = i === steps.length - 1 ? "Sonucu göster" : "Devam";
      next.disabled = !steps[i].querySelector("input:checked");
      bar.style.width = (i / steps.length * 100) + "%";
    }
    root.addEventListener("change", function (e) {
      if (e.target.type !== "radio") return;
      next.disabled = false;
      if (i < steps.length - 1) setTimeout(function () { i++; show(); var f = steps[i].querySelector("input"); if (f) f.focus({ preventScroll: true }); }, 220);
    });
    back.addEventListener("click", function () { if (i > 0) { i--; show(); } });
    next.addEventListener("click", function () {
      if (!steps[i].querySelector("input:checked")) return;
      if (i < steps.length - 1) { i++; show(); } else result();
    });
    $("[data-q-reset]", root).addEventListener("click", function () {
      $$("input", root).forEach(function (x) { x.checked = false; }); i = 0; show();
      root.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    function result() {
      var score = { yt: 0, ai: 0, cc: 0, oto: 0 }, tier = "canli";
      $$("input:checked", root).forEach(function (x) {
        (x.getAttribute("data-s") || "").split(",").forEach(function (p) {
          if (!p) return; var kv = p.split(":"); score[kv[0]] += +kv[1];
        });
        if (x.getAttribute("data-tier")) tier = x.getAttribute("data-tier");
      });
      var order = Object.keys(score).sort(function (a, b) { return score[b] - score[a]; });
      var best = P[order[0]], second = P[order[1]];
      var t = best.tiers[tier] || best.tiers.canli;
      var goal = ($("input[name=q1]:checked", root) || {}).value || "";
      $(".r-name", res).textContent = best.name;
      $(".r-name", res).href = best.url;
      $(".r-why", res).textContent = best.why + " " + (tier === "birebir" ? "Birebire yakın ilerlemek istediğin için “" + t.name + "” paketi en uygunu." : tier === "kayit" ? "Kendi hızında ilerlemek istediğin için kayıt paketi ile başlayabilirsin; istersen sonra canlı döneme geçersin, ödediğin tutar düşülür." : "Canlı grupla, ödev ve geri bildirimle ilerlemek istediğin için canlı dönem en verimlisi.");
      $(".r-tier", res).textContent = t.name + " · ilk dönem " + t.price + " TL";
      $(".r-go", res).href = best.url + "#fiyat";
      var wa = $(".r-wa", res);
      wa.href = waUrl("Merhaba Ömer, eğitim sayfasındaki testte bana " + best.name + " (" + t.name + ") önerildi. Hedefim: " + goal + ". Bilgi almak istiyorum.");
      wa.target = "_blank"; wa.rel = "noopener";
      var alt = $(".r-alt", res);
      alt.innerHTML = "";
      alt.appendChild(doc.createTextNode("İkinci yakın seçenek: "));
      var a = doc.createElement("a"); a.href = second.url; a.textContent = second.name; alt.appendChild(a);
      if (tier === "birebir") { alt.appendChild(doc.createTextNode(". Tek bir konuda takıldıysan ")); var m = doc.createElement("a"); m.href = "/egitim/birebir-mentorluk/"; m.textContent = "birebir mentorluk"; alt.appendChild(m); alt.appendChild(doc.createTextNode(" daha hızlı olabilir.")); }
      else alt.appendChild(doc.createTextNode("."));
      steps.forEach(function (s) { s.hidden = true; }); nav.hidden = true; res.hidden = false;
      bar.style.width = "100%";
      track("quiz_complete", { program: order[0], tier: tier });
      $(".r-name", res).focus({ preventScroll: true });
    }
    show();
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
})();
