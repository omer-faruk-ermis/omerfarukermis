/* Kura çekme — sayfa davranışı */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.getElementById(s); };
  var K = window.Kura, R = window.Rastgele, KEY = "kura-v1";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var st = { mode: "draw", by: "count", list: "", ig: "" };
  try { var sv = JSON.parse(localStorage.getItem(KEY) || "null"); if (sv) st = Object.assign(st, sv); } catch (e) {}
  var last = null, timers = [], rolling = false;
  var nf = new Intl.NumberFormat("tr-TR");

  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* mevcut moda göre katılımcılar */
  function participants() {
    if (st.mode === "ig") {
      var c = K.parseInstagram($("list").value);
      var r = K.eligible(c, { minMentions: +$("igMin").value || 0, keyword: $("igKw").value, exclude: $("igEx").value, unique: $("igUnique").checked });
      return { list: r.entries, info: r };
    }
    return { list: K.parseList($("list").value, $("dedupe").checked) };
  }
  function updateCount() {
    var p = participants(), el = $("count");
    if (st.mode === "ig") {
      var i = p.info;
      el.innerHTML = nf.format(i.comments) + " yorum · " + nf.format(i.users) + " kullanıcı · <b>" + nf.format(i.eligible) + " uygun katılım</b>";
    } else el.innerHTML = "<b>" + nf.format(p.list.length) + "</b> katılımcı";
    return p;
  }
  function ui() {
    document.querySelectorAll("[data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === st.mode)); });
    document.querySelectorAll("[data-by]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.by === st.by)); });
    $("setDraw").hidden = st.mode === "teams"; $("setTeams").hidden = st.mode !== "teams"; $("setIg").hidden = st.mode !== "ig";
    $("dedupeRow").hidden = st.mode === "ig";
    $("nTeamLabel").textContent = st.by === "size" ? "Takımda kaç kişi?" : "Kaç takım?";
    $("listLabel").textContent = st.mode === "ig" ? "Instagram yorumları (kopyala-yapıştır)" : "Katılımcılar (her satıra bir isim)";
    $("list").placeholder = st.mode === "ig" ? "kullanici_adi\n2 hf\n@arkadas1 @arkadas2 katıldım\nYanıtla\n…" : "Ayşe\nMehmet\nZeynep\n…";
    $("go").textContent = st.mode === "teams" ? "Takımları oluştur" : "Kura çek";
    var val = st.mode === "ig" ? st.ig : st.list;
    if ($("list").value !== val) $("list").value = val;
    updateCount();
  }

  /* ---------- çekiliş ---------- */
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function roll(pool, final, ms, cb) {
    var drum = $("drum"), name = $("drumName");
    if (reduce || ms <= 0) { name.textContent = final; drum.classList.remove("is-rolling"); cb(); return; }
    drum.classList.add("is-rolling");
    var t = 0, step = 45;
    (function tick() {
      name.textContent = pool[Math.floor(Math.random() * pool.length)];
      t += step; step = Math.min(220, step * 1.09);
      if (t < ms) timers.push(setTimeout(tick, step));
      else { name.textContent = final; drum.classList.remove("is-rolling"); timers.push(setTimeout(cb, 120)); }
    })();
  }
  function go() {
    clearTimers();
    var p = participants(), list = p.list;
    if (!list.length) { UI.toast(st.mode === "ig" ? "Uygun yorum bulunamadı" : "Önce katılımcıları yaz"); $("list").focus(); return; }
    $("stage").hidden = false;
    var results = $("results"), at = new Date();
    results.innerHTML = "";
    if (st.mode === "teams") {
      var k = Math.max(1, +$("nTeam").value || 2);
      var teams = K.teams(list, k, st.by, R);
      last = { mode: "teams", at: at, n: list.length, teams: teams };
      $("resTitle").textContent = teams.length + " takım";
      $("drum").hidden = true; $("skip").hidden = true;
      results.innerHTML = '<div class="teams">' + teams.map(function (tm, i) {
        return '<section class="team" style="animation-delay:' + (reduce ? 0 : i * 90) + 'ms"><h3>Takım ' + (i + 1) + "<small>" + tm.length + " kişi</small></h3><ol>" + tm.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol></section>";
      }).join("") + "</div>";
      finish();
      return;
    }
    var nW = Math.max(1, +$("nWin").value || 1), nB = Math.max(0, +$("nBak").value || 0);
    if (nW + nB > list.length) { UI.toast("Katılımcı sayısı " + list.length + "; kazanan + yedek bundan fazla olamaz", 3200); nW = Math.min(nW, list.length); nB = Math.min(nB, list.length - nW); }
    var d = K.draw(list, nW, nB, R);
    last = { mode: st.mode, at: at, n: list.length, winners: d.winners, backups: d.backups, info: p.info };
    $("resTitle").textContent = d.winners.length > 1 ? d.winners.length + " kazanan" : "Kazanan";
    $("drum").hidden = false;
    var seq = d.winners.map(function (w) { return [w, false]; }).concat(d.backups.map(function (w) { return [w, true]; }));
    var ul = document.createElement("ol"); ul.className = "winners"; results.appendChild(ul);
    var per = seq.length > 10 ? 350 : seq.length > 4 ? 900 : 1600;
    rolling = true; $("skip").hidden = reduce; $("go").disabled = true;
    var i = 0;
    function next() {
      if (i >= seq.length) { rolling = false; $("skip").hidden = true; $("go").disabled = false; $("drumLabel").textContent = "Tamamlandı"; finish(); return; }
      var item = seq[i], idx = i;
      $("drumLabel").textContent = item[1] ? "Yedek " + (idx - d.winners.length + 1) : (d.winners.length > 1 ? (idx + 1) + ". kazanan" : "Kazanan");
      roll(list, item[0], per, function () { addRow(ul, item[0], item[1], item[1] ? idx - d.winners.length + 1 : idx + 1); i++; next(); });
    }
    next();
    UI.track("tool_use", { tool: "kura-cekme", mode: st.mode, n: list.length });
  }
  function addRow(ul, name, backup, no) {
    var li = document.createElement("li");
    if (backup) li.className = "is-backup";
    li.innerHTML = '<span class="no">' + no + "</span><b></b><small>" + (backup ? "Yedek" : "Kazanan") + "</small>";
    li.querySelector("b").textContent = name;
    ul.appendChild(li);
  }
  $("skip").addEventListener("click", function () {
    if (!rolling || !last) return;
    clearTimers(); rolling = false;
    var ul = $("results").querySelector(".winners"); ul.innerHTML = "";
    last.winners.forEach(function (w, i) { addRow(ul, w, false, i + 1); });
    last.backups.forEach(function (w, i) { addRow(ul, w, true, i + 1); });
    $("drumName").textContent = last.winners[0] || "—"; $("drum").classList.remove("is-rolling"); $("drumLabel").textContent = "Tamamlandı";
    this.hidden = true; $("go").disabled = false; finish();
  });

  function resultText() {
    if (!last) return "";
    if (last.mode === "teams") return last.teams.map(function (tm, i) { return "Takım " + (i + 1) + ":\n" + tm.map(function (x, j) { return "  " + (j + 1) + ". " + x; }).join("\n"); }).join("\n\n");
    var s = last.winners.map(function (w, i) { return (i + 1) + ". " + w; }).join("\n");
    if (last.backups.length) s += "\n\nYedekler:\n" + last.backups.map(function (w, i) { return (i + 1) + ". " + w; }).join("\n");
    return s;
  }
  function record() {
    var dt = last.at.toLocaleString("tr-TR", { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    var head = "ÇEKİLİŞ TUTANAĞI\nTarih: " + dt + "\n";
    if (last.mode === "ig" && last.info) head += "Kaynak: Instagram yorumları\nYorum: " + last.info.comments + " · Kullanıcı: " + last.info.users + " · Uygun katılım: " + last.info.eligible + "\n";
    else head += "Katılımcı sayısı: " + last.n + "\n";
    head += "Yöntem: tarayıcıda kriptografik rastgele seçim (crypto.getRandomValues)\nAraç: omerfarukermis.com/kura-cekme/\n\n";
    return head + resultText();
  }
  function finish() {
    $("record").textContent = record();
    $("copyRec").disabled = false;
  }
  $("copyRes").addEventListener("click", function () { if (last) UI.copy(resultText()); });
  $("dlRes").addEventListener("click", function () { if (last) UI.download(new Blob([record()], { type: "text/plain;charset=utf-8" }), "kura-sonucu.txt"); });
  $("copyRec").addEventListener("click", function () { if (last) UI.copy(record()); });
  $("again").addEventListener("click", go);
  $("go").addEventListener("click", go);

  /* ---------- girişler ---------- */
  document.querySelectorAll("[data-mode]").forEach(function (b) { b.addEventListener("click", function () { st.mode = b.dataset.mode; save(); ui(); }); });
  document.querySelectorAll("[data-by]").forEach(function (b) { b.addEventListener("click", function () { st.by = b.dataset.by; save(); ui(); }); });
  var deb = 0;
  $("list").addEventListener("input", function () {
    if (st.mode === "ig") st.ig = this.value; else st.list = this.value;
    clearTimeout(deb); deb = setTimeout(function () { save(); updateCount(); }, 120);
  });
  ["igMin", "igKw", "igEx", "igUnique", "dedupe"].forEach(function (id) { $(id).addEventListener(id === "igUnique" || id === "dedupe" ? "change" : "input", updateCount); });
  $("clearList").addEventListener("click", function () { $("list").value = ""; if (st.mode === "ig") st.ig = ""; else st.list = ""; save(); updateCount(); $("list").focus(); });
  var q = new URLSearchParams(location.search);
  if (q.get("mod") === "takim") st.mode = "teams"; else if (q.get("mod") === "instagram") st.mode = "ig";
  ui();
});
