/* Lorem ipsum, URL encode/decode ve UUID sayfalarının arayüzü (sayfada hangi kök varsa o çalışır). */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  function seg(root, name, cb) {
    root.querySelectorAll("[data-" + name + "]").forEach(function (b) {
      b.addEventListener("click", function () {
        root.querySelectorAll("[data-" + name + "]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        cb(b.getAttribute("data-" + name));
      });
    });
    var on = root.querySelector("[data-" + name + '][aria-pressed="true"]');
    return on ? on.getAttribute("data-" + name) : null;
  }

  /* ---------------- lorem ipsum ---------------- */
  var lr = $("#lorem");
  if (lr) (function () {
    var st = { type: "latin", unit: "p" }, used = false;
    st.type = seg(lr, "type", function (v) { st.type = v; $("#lClassicBox").hidden = v !== "latin"; gen(); }) || "latin";
    st.unit = seg(lr, "unit", function (v) { st.unit = v; var max = v === "w" ? 2000 : v === "s" ? 200 : 50; $("#lCount").max = max; if (+$("#lCount").value > max) $("#lCount").value = max; gen(); }) || "p";
    function gen() {
      var n = Math.max(1, Math.min(+$("#lCount").max || 50, parseInt($("#lCount").value, 10) || 1));
      var t = Lorem.generate({ type: st.type, unit: st.unit, count: n, classic: $("#lClassic").checked, html: $("#lHtml").checked });
      $("#lOut").value = t;
      var c = Lorem.count(t);
      $("#lStats").innerHTML = "<span>Kelime: <b>" + c.words.toLocaleString("tr-TR") + "</b></span><span>Karakter: <b>" + c.chars.toLocaleString("tr-TR") + "</b></span>";
      if (!used) { used = true; } else UI.track("tool_use", { tool: "lorem-ipsum-olusturucu", type: st.type });
    }
    $("#lCount").addEventListener("input", gen);
    ["#lClassic", "#lHtml"].forEach(function (s) { $(s).addEventListener("change", gen); });
    $("#lGen").addEventListener("click", gen);
    $("#lMinus").addEventListener("click", function () { $("#lCount").value = Math.max(1, (+$("#lCount").value || 1) - 1); gen(); });
    $("#lPlus").addEventListener("click", function () { $("#lCount").value = Math.min(+$("#lCount").max, (+$("#lCount").value || 0) + 1); gen(); });
    $("#lCopy").addEventListener("click", function () { UI.copy($("#lOut").value); });
    $("#lDown").addEventListener("click", function () { UI.download(new Blob([$("#lOut").value], { type: "text/plain;charset=utf-8" }), "dolgu-metin.txt"); });
    gen();
  })();

  /* ---------------- URL encode / decode ---------------- */
  var ur = $("#urlTool");
  if (ur) (function () {
    var mode = "enc", used = false;
    mode = seg(ur, "mode", function (v) { var o = $("#uOut").value; mode = v; if (o && !$("#uMsg").classList.contains("dv-msg--err")) $("#uIn").value = o; labels(); run(); }) || "enc";
    function labels() {
      $("#uInLbl").textContent = mode === "enc" ? "Kodlanacak metin" : "Kodlu URL / metin";
      $("#uOutLbl").textContent = mode === "enc" ? "URL kodlu (percent-encoding)" : "Çözülmüş metin";
    }
    function say(t, kind) { var m = $("#uMsg"); m.hidden = !t; m.className = "dv-msg" + (kind ? " dv-msg--" + kind : ""); m.innerHTML = t || ""; }
    function badPct(s) {
      var re = /%(?![0-9a-fA-F]{2})/g, m = re.exec(s);
      if (m) return m.index;
      try { decodeURIComponent(s); } catch (e) {
        var r = /(?:%[0-9a-fA-F]{2})+/g, mm;
        while ((mm = r.exec(s))) { try { decodeURIComponent(mm[0]); } catch (e2) { return mm.index; } }
        return 0;
      }
      return -1;
    }
    function run() {
      var v = $("#uIn").value, full = $("#uScope").value === "full", plus = $("#uPlus").checked, out = "";
      say("");
      if (!v) { $("#uOut").value = ""; parts(""); return; }
      if (mode === "enc") {
        out = full ? encodeURI(v) : encodeURIComponent(v).replace(/[!'()*]/g, function (c) { return "%" + c.charCodeAt(0).toString(16).toUpperCase(); });
        if (plus) out = out.replace(/%20/g, "+");
      } else {
        var s = plus ? v.replace(/\+/g, " ") : v;
        var bad = badPct(s);
        if (bad > -1) {
          say("<b>Hatalı yüzde kodu</b> · " + (bad + 1) + ". karakter: <code>" + esc(s.slice(bad, bad + 9)) + "</code>. % işaretinden sonra iki onaltılık rakam (ör. %20) ve geçerli bir UTF-8 dizisi gelmeli. Düz % için %25 yazılır.", "err");
          $("#uOut").value = ""; parts(v); return;
        }
        out = full ? decodeURI(s) : decodeURIComponent(s);
      }
      $("#uOut").value = out;
      $("#uInfo").textContent = v.length + " → " + out.length + " karakter";
      parts(mode === "enc" ? v : out);
      if (!used) { used = true; UI.track("tool_use", { tool: "url-encode-decode", mode: mode }); }
    }
    function parts(s) {
      var box = $("#uParts"), u = null;
      try { if (/^[a-z][a-z0-9+.-]*:\/\//i.test(s.trim())) u = new URL(s.trim()); } catch (e) {}
      if (!u) { box.hidden = true; return; }
      var rows = [["Protokol", u.protocol.replace(":", "")], ["Alan adı", u.hostname], u.port && ["Port", u.port], ["Yol", decodeSafe(u.pathname)], u.hash && ["Çapa (#)", decodeSafe(u.hash.slice(1))]].filter(Boolean);
      var qp = []; u.searchParams.forEach(function (val, key) { qp.push([key, val]); });
      $("#uPartsBody").innerHTML = rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + '</dd><button type="button" class="btn btn--ghost btn--sm" data-c="' + esc(r[1]) + '">Kopyala</button></div>'; }).join("");
      $("#uQuery").innerHTML = qp.length ? "<h3 style=\"font-size:var(--fs-md);margin:14px 0 6px\">Sorgu parametreleri (" + qp.length + ")</h3><dl class=\"cv-kv\">" + qp.map(function (p) { return "<div><dt>" + esc(p[0]) + "</dt><dd>" + esc(p[1]) + '</dd><button type="button" class="btn btn--ghost btn--sm" data-c="' + esc(p[1]) + '">Kopyala</button></div>'; }).join("") + "</dl>" : "";
      box.hidden = false;
    }
    function decodeSafe(x) { try { return decodeURIComponent(x); } catch (e) { return x; } }
    ur.addEventListener("click", function (e) { var b = e.target.closest("[data-c]"); if (b) UI.copy(b.getAttribute("data-c")); });
    $("#uIn").addEventListener("input", run);
    $("#uScope").addEventListener("change", run); $("#uPlus").addEventListener("change", run);
    $("#uCopy").addEventListener("click", function () { if ($("#uOut").value) UI.copy($("#uOut").value); });
    $("#uSwap").addEventListener("click", function () { var o = $("#uOut").value; ur.querySelector('[data-mode="' + (mode === "enc" ? "dec" : "enc") + '"]').click(); $("#uIn").value = o; run(); });
    $("#uClear").addEventListener("click", function () { $("#uIn").value = ""; run(); $("#uIn").focus(); });
    $("#uSample").addEventListener("click", function () { if (mode === "enc") $("#uIn").value = "https://www.ornek.com/arama?q=çiğ köfte & ayran&şehir=İzmir#sonuçlar"; else $("#uIn").value = "https://www.ornek.com/arama?q=%C3%A7i%C4%9F%20k%C3%B6fte%20%26%20ayran&%C5%9Fehir=%C4%B0zmir"; run(); });
    labels(); run();
  })();

  /* ---------------- UUID ---------------- */
  var uu = $("#uuidTool");
  if (uu) (function () {
    var ver = "4", list = [], used = false;
    ver = seg(uu, "ver", function (v) { ver = v; gen(); }) || "4";
    function style() { return { upper: $("#gUpper").checked, noDash: $("#gNoDash").checked, braces: $("#gBraces").checked, quotes: $("#gQuotes").checked }; }
    function render() {
      var s = style(), lines = list.map(function (u) { return Uuid.style(u, s); });
      $("#gOne").textContent = lines[0] || "";
      $("#gOut").value = $("#gQuotes").checked ? lines.join(",\n") : lines.join("\n");
      $("#gInfo").textContent = list.length + " adet · UUID v" + ver;
    }
    function gen() {
      var n = Math.max(1, Math.min(1000, parseInt($("#gCount").value, 10) || 1));
      list = []; for (var i = 0; i < n; i++) list.push(ver === "7" ? Uuid.v7() : Uuid.v4());
      render();
      if (used) UI.track("tool_use", { tool: "uuid-olusturucu", ver: ver, n: n }); used = true;
    }
    ["#gUpper", "#gNoDash", "#gBraces", "#gQuotes"].forEach(function (s) { $(s).addEventListener("change", render); });
    $("#gCount").addEventListener("change", gen);
    $("#gGen").addEventListener("click", gen);
    $("#gCopyOne").addEventListener("click", function () { UI.copy($("#gOne").textContent); });
    $("#gCopy").addEventListener("click", function () { UI.copy($("#gOut").value); });
    $("#gDown").addEventListener("click", function () { UI.download(new Blob([$("#gOut").value + "\n"], { type: "text/plain" }), "uuid-listesi.txt"); });
    $("#vIn").addEventListener("input", function () {
      var v = this.value.trim(), box = $("#vOut");
      if (!v) { box.innerHTML = ""; return; }
      var r = Uuid.parse(v);
      if (!r.valid) { box.innerHTML = '<p class="dv-msg dv-msg--err">Geçerli bir UUID değil. Biçim: 8-4-4-4-12 onaltılık karakter (ör. 550e8400-e29b-41d4-a716-446655440000).</p>'; return; }
      var rows = [["Biçim", r.uuid], ["Sürüm", r.nil ? "Nil UUID (tamamı sıfır)" : r.max ? "Max UUID" : "v" + r.version + ({ 1: " (zaman + MAC)", 3: " (MD5 ad tabanlı)", 4: " (rastgele)", 5: " (SHA-1 ad tabanlı)", 6: " (sıralı zaman)", 7: " (Unix zaman + rastgele)", 8: " (özel)" }[r.version] || "")], ["Varyant", r.variant]];
      if (r.time) rows.push(["Oluşturulma", r.time.toLocaleString("tr-TR", { dateStyle: "long", timeStyle: "medium" }) + " (" + r.time.toISOString() + ")"]);
      box.innerHTML = '<p class="dv-msg dv-msg--ok">Geçerli UUID.</p><dl class="cv-kv" style="margin-top:10px">' + rows.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd><span></span></div>"; }).join("") + "</dl>";
    });
    gen();
  })();
});
