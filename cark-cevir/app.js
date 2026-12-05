/* Çark çevir — canvas şans çarkı */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.getElementById(s); };
  var R = window.Rastgele, KEY = "cark-v1", TAU = Math.PI * 2;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var THEMES = {
    lab: ["#9BE564", "#1C1F26", "#FFB547", "#F4F1EA", "#3F8A17", "#2A2E37", "#D9F2C2", "#8A9099"],
    canli: ["#FF5A5F", "#FFB400", "#00A699", "#3D5AFE", "#8CE071", "#7B2CBF", "#FF8A00", "#00B4D8"],
    pastel: ["#FFD6A5", "#CAFFBF", "#9BF6FF", "#BDB2FF", "#FFC6FF", "#FDFFB6", "#A0C4FF", "#FFADAD"],
    gece: ["#15171C", "#C9A227", "#2A2E37", "#E8D9A8", "#1C1F26", "#9C7C1A"]
  };
  var EXAMPLES = {
    evet: ["Evet", "Hayır"],
    yemek: ["Döner", "Lahmacun", "Pizza", "Mantı", "Köfte", "Hamburger", "Pide", "Ev yemeği"],
    sayi: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
    gun: ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"],
    ceza: ["Doğruluk", "Cesaret", "Doğruluk", "Cesaret", "Pas hakkı"]
  };
  var st = { e: ["Ayşe", "Mehmet", "Zeynep", "Can", "Elif", "Burak"].map(function (t) { return { t: t, w: 1, c: "" }; }), theme: "lab", title: "", auto: false, sound: true, dur: 5.5, hist: [] };
  try { var sv = JSON.parse(localStorage.getItem(KEY) || "null"); if (sv && Array.isArray(sv.e)) st = Object.assign(st, sv); } catch (e) {}
  /* ?c= paylaşım linki */
  (function () {
    var c = new URLSearchParams(location.search).get("c");
    if (!c) return;
    try {
      var json = decodeURIComponent(escape(atob(c.replace(/-/g, "+").replace(/_/g, "/"))));
      var d = JSON.parse(json);
      if (Array.isArray(d.e) && d.e.length) {
        st.e = d.e.slice(0, 500).map(function (x) { return { t: String(x[0] || "").slice(0, 120), w: Math.max(0, Math.min(100, +x[1] || 1)), c: /^#[0-9a-f]{6}$/i.test(x[2] || "") ? x[2] : "" }; });
        st.title = String(d.t || "").slice(0, 80);
        if (THEMES[d.th]) st.theme = d.th;
      }
    } catch (e) { UI.toast && UI.toast("Paylaşılan çark okunamadı"); }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  /* ---------- çizim ---------- */
  var cv = $("cv"), ctx = cv.getContext("2d"), off = document.createElement("canvas"), octx = off.getContext("2d");
  var size = 0, dpr = 1, angle = -Math.PI / 2, slices = [], spinning = false;
  function colorOf(i, n) {
    var e = st.e[i]; if (e && e.c) return e.c;
    var pal = THEMES[st.theme] || THEMES.lab, k = i % pal.length;
    if (n > 1 && i === n - 1 && k === 0) k = (pal.length > 2) ? 2 : 1; /* son dilim ilk dilimle aynı renk olmasın */
    return pal[k];
  }
  function lum(hex) {
    var r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
    var f = function (v) { return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  }
  function active() { return st.e.filter(function (x) { return x.t.trim() && x.w > 0; }); }
  function build() {
    var list = st.e, n = list.length, total = 0, a = 0;
    slices = [];
    list.forEach(function (x, i) { if (x.t.trim() && x.w > 0) total += x.w; });
    list.forEach(function (x, i) {
      if (!x.t.trim() || !(x.w > 0)) return;
      var span = x.w / total * TAU;
      slices.push({ i: i, t: x.t.trim(), a0: a, a1: a + span, col: colorOf(i, n) });
      a += span;
    });
    var box = cv.parentNode.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    size = Math.max(200, Math.round(box.width * dpr));
    cv.width = cv.height = off.width = off.height = size;
    var c = size / 2, Rr = c * 0.985, rim = Rr * 0.055, r = Rr - rim;
    octx.clearRect(0, 0, size, size);
    octx.save(); octx.translate(c, c);
    if (!slices.length) {
      octx.beginPath(); octx.arc(0, 0, r, 0, TAU); octx.fillStyle = "#2A2E37"; octx.fill();
      octx.fillStyle = "#8A9099"; octx.font = "600 " + Math.round(r * 0.07) + "px Inter, system-ui, sans-serif"; octx.textAlign = "center"; octx.textBaseline = "middle";
      octx.fillText("Seçenek ekle", 0, r * 0.45);
    }
    slices.forEach(function (s) {
      octx.beginPath(); octx.moveTo(0, 0); octx.arc(0, 0, r, s.a0, s.a1); octx.closePath();
      octx.fillStyle = s.col; octx.fill();
      if (slices.length > 1) { octx.strokeStyle = "rgba(21,23,28,.22)"; octx.lineWidth = Math.max(1, size / 700); octx.stroke(); }
    });
    /* derinlik: içten dışa hafif gölge + parlama */
    var g = octx.createRadialGradient(0, 0, r * 0.2, 0, 0, r);
    g.addColorStop(0, "rgba(255,255,255,0.06)"); g.addColorStop(0.75, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.18)");
    octx.beginPath(); octx.arc(0, 0, r, 0, TAU); octx.fillStyle = g; octx.fill();
    /* yazılar */
    var inner = r * 0.27, maxW = r * 0.92 - inner;
    slices.forEach(function (s) {
      var span = s.a1 - s.a0, mid = (s.a0 + s.a1) / 2;
      var fs = Math.min(r * 0.085, span * r * 0.6 * 0.62);
      if (fs < 7 * dpr) return;
      octx.save(); octx.rotate(mid);
      octx.font = "600 " + Math.round(fs) + "px 'Space Grotesk', Inter, system-ui, sans-serif";
      octx.textAlign = "right"; octx.textBaseline = "middle";
      octx.fillStyle = lum(s.col) > 0.42 ? "#15171C" : "#F4F1EA";
      var label = s.t;
      if (octx.measureText(label).width > maxW) {
        while (label.length > 1 && octx.measureText(label + "…").width > maxW) label = label.slice(0, -1);
        label += "…";
      }
      octx.fillText(label, r * 0.92, 0);
      octx.restore();
    });
    /* jant ve çiviler */
    octx.beginPath(); octx.arc(0, 0, r + rim / 2, 0, TAU); octx.lineWidth = rim; octx.strokeStyle = "#15171C"; octx.stroke();
    octx.beginPath(); octx.arc(0, 0, r + rim - Math.max(1, size / 900), 0, TAU); octx.lineWidth = Math.max(1, size / 450); octx.strokeStyle = "rgba(155,229,100,.55)"; octx.stroke();
    var pegs = slices.length > 1 && slices.length <= 72 ? slices.map(function (s) { return s.a0; }) : Array.from({ length: 24 }, function (_, k) { return k / 24 * TAU; });
    pegs.forEach(function (p) {
      octx.beginPath(); octx.arc(Math.cos(p) * (r + rim / 2), Math.sin(p) * (r + rim / 2), rim * 0.24, 0, TAU);
      octx.fillStyle = "#F4F1EA"; octx.fill();
    });
    octx.restore();
    draw();
    cv.setAttribute("aria-label", "Şans çarkı: " + slices.length + " seçenek" + (slices.length ? " — " + slices.slice(0, 12).map(function (s) { return s.t; }).join(", ") : ""));
    $("spin").disabled = slices.length < 1;
  }
  function draw() {
    ctx.clearRect(0, 0, size, size);
    ctx.save(); ctx.translate(size / 2, size / 2); ctx.rotate(angle); ctx.drawImage(off, -size / 2, -size / 2); ctx.restore();
  }
  /* okun (üstte, -90°) altındaki dilim */
  function sliceAt(a) {
    var p = ((-Math.PI / 2 - a) % TAU + TAU) % TAU;
    for (var k = 0; k < slices.length; k++) if (p >= slices[k].a0 && p < slices[k].a1) return slices[k];
    return slices[slices.length - 1];
  }

  /* ---------- ses ---------- */
  var ac = null;
  function audio() { if (!ac) { var C = window.AudioContext || window.webkitAudioContext; if (C) try { ac = new C(); } catch (e) {} } if (ac && ac.state === "suspended") ac.resume(); return ac; }
  function tone(f, t0, d, type, v) {
    var c = ac; if (!c) return;
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || "triangle"; o.frequency.setValueAtTime(f, t0);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v || 0.12, t0 + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g).connect(c.destination); o.start(t0); o.stop(t0 + d + 0.02);
  }
  var lastClick = 0;
  function click() {
    var p = $("pointer");
    if (!reduce) { p.classList.add("kick"); setTimeout(function () { p.classList.remove("kick"); }, 45); }
    if (!st.sound || !ac) return;
    var now = performance.now(); if (now - lastClick < 28) return; lastClick = now;
    tone(1900, ac.currentTime, 0.03, "square", 0.05);
  }
  function fanfare() {
    if (!st.sound || !ac) return;
    var t = ac.currentTime + 0.02;
    [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { tone(f, t + i * 0.09, 0.32, "triangle", 0.14); });
  }

  /* ---------- çevirme ---------- */
  function easeOut(t) { return 1 - Math.pow(1 - t, 4); }
  var tracked = false;
  function spin() {
    if (spinning) return;
    var list = active();
    if (!list.length) { UI.toast("Önce çarka seçenek ekle"); return; }
    if (slices.length === 1) { /* tek seçenek: yine de döndür */ }
    audio();
    spinning = true; $("spin").disabled = true;
    var idx = R.weighted(slices.map(function (s) { return st.e[s.i].w; }));
    var s = slices[idx];
    var pos = s.a0 + (s.a1 - s.a0) * (0.12 + R.float() * 0.76);
    var target = -Math.PI / 2 - pos;
    var dur = reduce ? 1.1 : st.dur, turns = reduce ? 1 : Math.round(st.dur * 1.1) + R.int(0, 2);
    var start = angle, delta = ((target - start) % TAU + TAU) % TAU + turns * TAU;
    var t0 = performance.now(), lastSlice = sliceAt(angle);
    function frame(now) {
      var t = Math.min(1, (now - t0) / (dur * 1000));
      angle = start + delta * easeOut(t);
      draw();
      var cur = sliceAt(angle);
      if (cur !== lastSlice) { lastSlice = cur; click(); }
      if (t < 1) requestAnimationFrame(frame);
      else { angle = ((angle % TAU) + TAU) % TAU; spinning = false; $("spin").disabled = false; done(s); }
    }
    requestAnimationFrame(frame);
    if (!tracked) { tracked = true; UI.track("tool_use", { tool: "cark-cevir", n: slices.length }); }
  }

  var lastWin = null;
  function done(s) {
    var e = st.e[s.i];
    lastWin = e;
    st.hist.unshift({ t: e.t, c: s.col, at: Date.now() }); st.hist = st.hist.slice(0, 50); save();
    renderHist();
    $("winName").innerHTML = '<span class="win-dot" style="background:' + s.col + '"></span><span></span>';
    $("winName").lastChild.textContent = e.t;
    var total = active().reduce(function (a, x) { return a + x.w; }, 0);
    $("winMeta").textContent = "Şansı %" + new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 }).format(e.w / total * 100) + " · " + slices.length + " seçenek arasından";
    $("winRemove").hidden = st.auto || slices.length < 2;
    var dlg = $("win");
    if (dlg.showModal) { try { dlg.showModal(); } catch (er) { dlg.setAttribute("open", ""); } } else dlg.setAttribute("open", "");
    fanfare(); confetti(s.col);
    var li = document.querySelector('[data-i="' + s.i + '"]'); if (li) { li.classList.remove("is-hit"); void li.offsetWidth; li.classList.add("is-hit"); li.scrollIntoView({ block: "nearest" }); }
  }
  function closeWin() {
    var dlg = $("win"); if (dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
  }
  function removeEntry(e) {
    var k = st.e.indexOf(e); if (k < 0) return;
    st.e.splice(k, 1); save(); renderList(); build();
  }
  $("win").addEventListener("close", function () { if (st.auto && lastWin) { removeEntry(lastWin); lastWin = null; } });
  $("winOk").addEventListener("click", closeWin);
  $("winRemove").addEventListener("click", function () { var w = lastWin; lastWin = null; closeWin(); removeEntry(w); });
  $("winAgain").addEventListener("click", function () { closeWin(); setTimeout(spin, 60); });
  $("win").addEventListener("click", function (e) { if (e.target === this) closeWin(); });

  /* ---------- konfeti ---------- */
  function confetti(col) {
    if (reduce) return;
    var c = document.createElement("canvas"), x = c.getContext("2d"), W = innerWidth, H = innerHeight, d = Math.min(devicePixelRatio || 1, 2);
    c.width = W * d; c.height = H * d; c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483646";
    (document.fullscreenElement || document.body).appendChild(c);
    x.scale(d, d);
    var pal = [col, "#9BE564", "#FFB547", "#F4F1EA", "#FF6B5E", "#00B4D8"], P = [];
    for (var i = 0; i < 170; i++) {
      var side = i % 2 ? 1 : -1;
      P.push({ x: side < 0 ? -10 : W + 10, y: H * (0.55 + Math.random() * 0.3), vx: -side * (6 + Math.random() * 9), vy: -(9 + Math.random() * 12), g: 0.32 + Math.random() * 0.12, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, r: Math.random() * TAU, vr: (Math.random() - 0.5) * 0.35, col: pal[i % pal.length], drag: 0.985 });
    }
    var t0 = performance.now();
    (function f(now) {
      var t = (now - t0) / 1000;
      x.clearRect(0, 0, W, H);
      P.forEach(function (p) {
        p.vx *= p.drag; p.vy = p.vy * p.drag + p.g; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        x.save(); x.globalAlpha = Math.max(0, 1 - Math.max(0, t - 2.2) / 0.8); x.translate(p.x, p.y); x.rotate(p.r);
        x.fillStyle = p.col; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); x.restore();
      });
      if (t < 3) requestAnimationFrame(f); else c.remove();
    })(t0);
  }

  /* ---------- liste ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function toHex(c) { if (/^#[0-9a-f]{6}$/i.test(c)) return c; return "#888888"; }
  function renderList() {
    var n = st.e.length, ul = $("list");
    $("count").textContent = n + " seçenek";
    if (!n) { ul.innerHTML = '<li class="entries-empty" style="display:block">Liste boş. Yukarıdan ekle ya da hazır liste seç.</li>'; return; }
    ul.innerHTML = st.e.map(function (e, i) {
      var col = colorOf(i, n);
      return '<li data-i="' + i + '"><label class="sw-col" style="background:' + col + '" title="Rengi değiştir"><input type="color" value="' + toHex(col) + '" data-act="col" aria-label="' + esc(e.t) + ' rengi"></label>' +
        '<input class="e-name" value="' + esc(e.t) + '" data-act="name" aria-label="Seçenek ' + (i + 1) + '" maxlength="120">' +
        '<input class="e-w" type="number" min="0" max="100" step="1" value="' + e.w + '" data-act="w" title="Ağırlık (şans)" aria-label="' + esc(e.t) + ' ağırlığı">' +
        '<button type="button" class="e-x" data-act="del" aria-label="' + esc(e.t) + ' sil">×</button></li>';
    }).join("");
  }
  var rb = 0;
  function rebuildSoon() { clearTimeout(rb); rb = setTimeout(function () { save(); build(); }, 80); }
  $("list").addEventListener("input", function (e) {
    var li = e.target.closest("[data-i]"); if (!li) return;
    var item = st.e[+li.dataset.i], act = e.target.dataset.act;
    if (act === "name") item.t = e.target.value;
    else if (act === "w") item.w = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0));
    else if (act === "col") { item.c = e.target.value; li.querySelector(".sw-col").style.background = item.c; }
    if (!spinning) rebuildSoon();
  });
  $("list").addEventListener("click", function (e) {
    var b = e.target.closest('[data-act="del"]'); if (!b || spinning) return;
    st.e.splice(+b.closest("[data-i]").dataset.i, 1); save(); renderList(); build();
  });
  function addItems(text) {
    var items = String(text).split(/\r?\n|\t/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (items.length === 1 && items[0].indexOf(",") > -1 && items[0].split(",").length > 2) items = items[0].split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    items.slice(0, 500 - st.e.length).forEach(function (t) { st.e.push({ t: t.slice(0, 120), w: 1, c: "" }); });
    save(); renderList(); build();
    var ul = $("list"); ul.scrollTop = ul.scrollHeight;
  }
  $("addBtn").addEventListener("click", function () { var v = $("add").value; if (!v.trim()) return $("add").focus(); addItems(v); $("add").value = ""; $("add").focus(); });
  $("add").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); $("addBtn").click(); } });
  $("add").addEventListener("paste", function (e) {
    var t = (e.clipboardData || window.clipboardData).getData("text");
    if (/\n/.test(t)) { e.preventDefault(); addItems(t); }
  });
  $("shuffleBtn").addEventListener("click", function () { if (spinning) return; st.e = R.shuffle(st.e); save(); renderList(); build(); });
  $("sortBtn").addEventListener("click", function () { if (spinning) return; st.e.sort(function (a, b) { return a.t.localeCompare(b.t, "tr", { numeric: true }); }); save(); renderList(); build(); });
  $("clearBtn").addEventListener("click", function () { if (spinning || !st.e.length) return; if (st.e.length > 3 && !confirm("Tüm seçenekler silinsin mi?")) return; st.e = []; save(); renderList(); build(); });
  $("bulkBtn").addEventListener("click", function () {
    var on = this.getAttribute("aria-pressed") !== "true", ta = $("bulk");
    if (on) { ta.value = st.e.map(function (e) { return e.t; }).join("\n"); }
    else {
      var old = st.e.slice();
      st.e = ta.value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 500).map(function (t) {
        var k = old.findIndex(function (o) { return o.t === t; });
        return k > -1 ? old.splice(k, 1)[0] : { t: t, w: 1, c: "" };
      });
      save(); renderList(); build();
    }
    this.setAttribute("aria-pressed", String(on)); this.textContent = on ? "Bitti" : "Toplu";
    ta.hidden = !on; $("list").hidden = on; if (on) ta.focus();
  });
  $("examples").addEventListener("change", function () {
    var ex = EXAMPLES[this.value]; if (!ex) return;
    st.e = ex.map(function (t) { return { t: t, w: 1, c: "" }; }); st.title = this.options[this.selectedIndex].text; $("title").value = st.title;
    this.value = ""; save(); renderList(); build();
  });
  $("theme").addEventListener("change", function () { st.theme = this.value; st.e.forEach(function (e) { e.c = ""; }); save(); renderList(); build(); });
  $("dur").addEventListener("change", function () { st.dur = +this.value; save(); });
  $("autoRemove").addEventListener("change", function () { st.auto = this.checked; save(); });
  $("title").addEventListener("input", function () { st.title = this.value; save(); });
  $("soundBtn").addEventListener("click", function () { st.sound = !st.sound; save(); this.textContent = st.sound ? "Ses açık" : "Ses kapalı"; this.setAttribute("aria-pressed", String(st.sound)); });

  /* ---------- geçmiş ---------- */
  function renderHist() {
    var ol = $("hist");
    if (!st.hist.length) { ol.innerHTML = '<li class="hist-empty" style="background:none;padding:0">Henüz çevirmedin.</li>'; return; }
    ol.innerHTML = st.hist.map(function (h, i) {
      var tm = new Date(h.at).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
      return '<li><small>' + (st.hist.length - i) + '.</small><i style="background:' + esc(h.c) + '"></i><span>' + esc(h.t) + "</span><small>" + tm + "</small></li>";
    }).join("");
  }
  $("histClear").addEventListener("click", function () { st.hist = []; save(); renderHist(); });

  /* ---------- paylaş, tam ekran, klavye ---------- */
  function shareLink() {
    var d = { t: st.title, th: st.theme, e: st.e.filter(function (x) { return x.t.trim(); }).map(function (x) { var a = [x.t.trim(), x.w]; if (x.c) a.push(x.c); return a; }) };
    var b64 = btoa(unescape(encodeURIComponent(JSON.stringify(d)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return location.origin + location.pathname + "?c=" + b64;
  }
  $("shareBtn").addEventListener("click", function () {
    var u = shareLink();
    UI.copy(u);
    if (u.length > 6000) UI.toast("Liste çok uzun; link bazı uygulamalarda kesilebilir", 3500);
  });
  $("fsBtn").addEventListener("click", function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if ($("wh").requestFullscreen) $("wh").requestFullscreen().catch(function () {});
  });
  document.addEventListener("fullscreenchange", function () { $("fsBtn").textContent = document.fullscreenElement ? "Tam ekrandan çık" : "Tam ekran"; setTimeout(build, 60); });
  $("spin").addEventListener("click", spin);
  cv.addEventListener("click", spin);
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, textarea, select, a, summary, dialog")) return;
    if (e.key === " " || e.key === "Enter") {
      if (e.target.closest("button") && e.target.id !== "spin" && e.key === "Enter") return;
      e.preventDefault(); if (!e.repeat) spin();
    }
  });
  document.addEventListener("keyup", function (e) { if (e.key === " " && e.target.closest("button")) e.preventDefault(); });

  /* ---------- başlat ---------- */
  $("title").value = st.title; $("theme").value = st.theme; $("dur").value = String(st.dur); $("autoRemove").checked = !!st.auto;
  $("soundBtn").textContent = st.sound ? "Ses açık" : "Ses kapalı"; $("soundBtn").setAttribute("aria-pressed", String(st.sound));
  renderList(); renderHist();
  build();
  if ("ResizeObserver" in window) { var lw = 0; new ResizeObserver(function (en) { var w = Math.round(en[0].contentRect.width); if (w && w !== lw) { lw = w; if (!spinning) build(); } }).observe($("wheel")); }
  else window.addEventListener("resize", function () { if (!spinning) build(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!spinning) build(); });
  /* paylaşılan link açıldıysa adres çubuğunu temizle (yerel kayıt artık esas) */
  if (location.search.indexOf("c=") > -1) { save(); }
});
