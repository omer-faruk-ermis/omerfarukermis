/* Yazı tura — 3D CSS para, Web Animations API */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.getElementById(s); };
  var R = window.Rastgele, KEY = "yt-v1";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var st = { n: 1, sound: true, y: 0, t: 0, seq: [], long: 0, longSide: "" };
  try { var sv = JSON.parse(localStorage.getItem(KEY) || "null"); if (sv) st = Object.assign(st, sv); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  var coins = [], busy = false;

  function diameter(n) {
    var w = $("table").clientWidth - 32;
    var d = n === 1 ? 190 : n === 2 ? 150 : n <= 4 ? 118 : 88;
    if (n <= 2) d = Math.min(d, (w - 22 * (n - 1)) / n);
    return Math.max(64, Math.floor(d));
  }
  function build() {
    var n = st.n, d = diameter(n), thick = Math.max(4, d * 0.07), box = $("coins");
    box.innerHTML = "";
    coins = [];
    for (var i = 0; i < n; i++) {
      var slot = document.createElement("div"); slot.className = "slot";
      var edges = "";
      for (var k = 0; k < 10; k++) edges += '<div class="edge" style="transform:translateZ(' + ((k - 4.5) * thick / 10).toFixed(2) + 'px)"></div>';
      slot.innerHTML = '<div class="toss" style="--d:' + d + 'px"><div class="coin">' + edges +
        '<div class="face front" style="transform:translateZ(' + (thick / 2) + 'px)"><b>Y</b><small>YAZI</small></div>' +
        '<div class="face back" style="transform:rotateX(180deg) translateZ(' + (thick / 2) + 'px)"><b>T</b><small>TURA</small></div></div></div>' +
        '<div class="shadow" style="--d:' + d + 'px"></div><div class="tag-res"></div>';
      box.appendChild(slot);
      var c = { el: slot, coin: slot.querySelector(".coin"), toss: slot.querySelector(".toss"), shadow: slot.querySelector(".shadow"), tag: slot.querySelector(".tag-res"), angle: 0 };
      coins.push(c);
    }
    $("verdict").textContent = "";
  }

  /* ---------- ses ---------- */
  var ac = null;
  function audio() { if (!ac) { var C = window.AudioContext || window.webkitAudioContext; if (C) try { ac = new C(); } catch (e) {} } if (ac && ac.state === "suspended") ac.resume(); return ac; }
  function ting(delay) {
    if (!st.sound || !ac) return;
    var t0 = ac.currentTime + (delay || 0);
    [[2350, 0.09], [3520, 0.05], [5100, 0.025]].forEach(function (p) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(p[0], t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(p[1], t0 + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.7);
      o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + 0.75);
    });
  }

  /* ---------- atış ---------- */
  function flip() {
    if (busy) return;
    audio();
    busy = true; $("flip").disabled = true;
    var res = coins.map(function () { return R.below(2) === 0 ? "y" : "t"; });
    $("verdict").textContent = "";
    var dur = reduce ? 160 : 1500, finished = 0;
    coins.forEach(function (c, i) {
      c.tag.textContent = ""; c.tag.className = "tag-res";
      var cur = c.angle, targetMod = res[i] === "y" ? 0 : 180;
      var spins = reduce ? 0 : 5 + R.below(3);
      var target = cur + spins * 360 + (((targetMod - cur) % 360) + 360) % 360;
      if (!reduce && target === cur) target += 360;
      var delay = reduce ? 0 : i * 60;
      var a = c.coin.animate([{ transform: "rotateX(" + cur + "deg)" }, { transform: "rotateX(" + target + "deg)" }], { duration: dur, delay: delay, easing: "cubic-bezier(.15,.55,.25,1)", fill: "forwards" });
      if (!reduce) {
        var h = Math.min(170, 90 + c.toss.offsetWidth * 0.5);
        c.toss.animate([{ transform: "translateY(0) scale(1)" }, { transform: "translateY(-" + h + "px) scale(1.12)", offset: 0.42 }, { transform: "translateY(0) scale(1)", offset: 0.86 }, { transform: "translateY(-10px) scale(1)", offset: 0.93 }, { transform: "translateY(0) scale(1)" }],
          { duration: dur, delay: delay, easing: "ease-in-out" });
        c.shadow.animate([{ transform: "scale(1)", opacity: 1 }, { transform: "scale(.45)", opacity: 0.35, offset: 0.42 }, { transform: "scale(1)", opacity: 1, offset: 0.86 }, { transform: "scale(1)", opacity: 1 }], { duration: dur, delay: delay });
      }
      a.onfinish = function () {
        c.angle = target % 360;
        c.coin.style.transform = "rotateX(" + c.angle + "deg)";
        a.cancel();
        c.tag.textContent = res[i] === "y" ? "YAZI" : "TURA";
        c.tag.className = "tag-res " + (res[i] === "y" ? "is-y" : "is-t");
        if (++finished === coins.length) done(res);
      };
    });
    if (!reduce) ting(dur * 0.86 / 1000);
  }
  function done(res) {
    var y = res.filter(function (r) { return r === "y"; }).length, t = res.length - y;
    $("verdict").textContent = res.length === 1 ? (y ? "Yazı" : "Tura") : y + " yazı · " + t + " tura";
    st.y += y; st.t += t;
    res.forEach(function (r) { st.seq.push(r); });
    st.seq = st.seq.slice(-400);
    /* en uzun seri (tüm geçmiş üzerinden, kesilmiş dizide) */
    var run = 1;
    for (var i = 1; i < st.seq.length; i++) { run = st.seq[i] === st.seq[i - 1] ? run + 1 : 1; if (run > st.long) { st.long = run; st.longSide = st.seq[i]; } }
    if (st.seq.length && st.long < 1) { st.long = 1; st.longSide = st.seq[0]; }
    save(); stats();
    busy = false; $("flip").disabled = false;
    UI.track("tool_use", { tool: "yazi-tura", n: res.length });
  }
  function stats() {
    var total = st.y + st.t, nf = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
    $("sTotal").textContent = total; $("sY").textContent = st.y; $("sT").textContent = st.t;
    var py = total ? st.y / total * 100 : 50;
    $("rY").style.width = py + "%"; $("rT").style.width = (100 - py) + "%";
    $("pY").textContent = "%" + nf.format(py) + " yazı"; $("pT").textContent = "%" + nf.format(100 - py) + " tura";
    var s = st.seq, run = 0;
    for (var i = s.length - 1; i >= 0 && s[i] === s[s.length - 1]; i--) run++;
    $("sStreak").textContent = s.length ? run + " × " + (s[s.length - 1] === "y" ? "yazı" : "tura") : "—";
    $("sLong").textContent = st.long ? st.long + " × " + (st.longSide === "y" ? "yazı" : "tura") : "—";
    $("chips").innerHTML = s.slice(-60).reverse().map(function (r) { return '<span class="' + r + '" title="' + (r === "y" ? "Yazı" : "Tura") + '">' + (r === "y" ? "Y" : "T") + "</span>"; }).join("");
  }

  /* ---------- olaylar ---------- */
  $("flip").addEventListener("click", flip);
  $("table").addEventListener("click", flip);
  $("reset").addEventListener("click", function () { st.y = st.t = st.long = 0; st.seq = []; st.longSide = ""; save(); stats(); $("verdict").textContent = ""; coins.forEach(function (c) { c.tag.textContent = ""; }); });
  $("count").addEventListener("change", function () { if (busy) { this.value = st.n; return; } st.n = Math.max(1, Math.min(10, +this.value)); save(); build(); });
  $("soundBtn").addEventListener("click", function () { st.sound = !st.sound; save(); this.textContent = st.sound ? "Ses açık" : "Ses kapalı"; this.setAttribute("aria-pressed", String(st.sound)); });
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, textarea, select, a, summary")) return;
    if (e.key === " " || (e.key === "Enter" && !e.target.closest("button"))) { e.preventDefault(); if (!e.repeat) flip(); }
  });
  document.addEventListener("keyup", function (e) { if (e.key === " " && e.target.closest("button")) e.preventDefault(); });
  var lw = 0;
  window.addEventListener("resize", function () { var w = $("table").clientWidth; if (!busy && Math.abs(w - lw) > 40) { lw = w; build(); } });

  $("count").value = String(st.n);
  $("soundBtn").textContent = st.sound ? "Ses açık" : "Ses kapalı"; $("soundBtn").setAttribute("aria-pressed", String(st.sound));
  lw = $("table").clientWidth;
  build(); stats();
});
