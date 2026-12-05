/* IP adresim: ipify (IPv4/IPv6) + ipwho.is (konum/operatör, yedek geojs) ve tarayıcıdan okunan cihaz bilgileri. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$;
  var st = $("#st"), ipEl = $("#ip"), v6El = $("#ip6"), info = {};

  function get(url, ms) {
    var ac = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ac) ac.abort(); }, ms || 7000);
    return fetch(url, { cache: "no-store", signal: ac && ac.signal, credentials: "omit", referrerPolicy: "no-referrer" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .finally(function () { clearTimeout(t); });
  }
  function set(id, v, cls) { var e = $("#" + id); if (!e) return; e.textContent = v == null || v === "" ? "—" : v; e.className = cls || ""; info[id] = e.textContent; }
  function flag(cc) { return cc && cc.length === 2 ? String.fromCodePoint.apply(null, cc.toUpperCase().split("").map(function (c) { return 127397 + c.charCodeAt(0); })) + " " : ""; }

  function lookup() {
    MT.state(st, null);
    ipEl.textContent = "Bulunuyor…"; ipEl.classList.add("is-wait"); v6El.hidden = true;
    ["gCountry", "gCity", "gIsp", "gAsn", "gTz", "gType"].forEach(function (k) { set(k, "…"); });
    var v4 = get("https://api.ipify.org?format=json").then(function (d) { return d.ip; }).catch(function () { return null; });
    var any = get("https://api64.ipify.org?format=json").then(function (d) { return d.ip; }).catch(function () { return null; });
    Promise.all([v4, any]).then(function (r) {
      var a = r[0], b = r[1], main = a || b;
      if (!main) {
        ipEl.textContent = "Bulunamadı"; ipEl.classList.remove("is-wait");
        MT.state(st, { type: "error", title: "IP servisine ulaşılamadı", html: "İnternet bağlantını kontrol et. Reklam engelleyici ya da gizlilik eklentisi (uBlock, Brave Shields) IP sorgusunu engelliyor olabilir; bu sayfa için kapatıp tekrar dene.", action: { label: "Tekrar dene", fn: lookup } });
        ["gCountry", "gCity", "gIsp", "gAsn", "gTz", "gType"].forEach(function (k) { set(k, "—"); });
        return;
      }
      ipEl.textContent = main; ipEl.classList.remove("is-wait"); info.ip = main;
      if (b && b !== a && b.indexOf(":") > -1) { v6El.hidden = false; $("#ip6v").textContent = b; info.ip6 = b; }
      $("#ipVer").textContent = main.indexOf(":") > -1 ? "IPv6" : "IPv4";
      $("#v6Support").textContent = b && b.indexOf(":") > -1 ? "Var" : "Yok (yalnız IPv4)";
      $("#v6Support").className = b && b.indexOf(":") > -1 ? "is-good" : "";
      return geo(main);
    });
  }
  function geo(ip) {
    return get("https://ipwho.is/" + encodeURIComponent(ip)).then(function (d) {
      if (d && d.success === false) throw new Error(d.message || "ipwho");
      set("gCountry", flag(d.country_code) + (d.country || ""));
      set("gCity", [d.city, d.region].filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(", "));
      set("gIsp", d.connection && (d.connection.isp || d.connection.org));
      set("gAsn", d.connection && d.connection.asn ? "AS" + d.connection.asn : "");
      set("gTz", d.timezone && (d.timezone.id + " (UTC" + d.timezone.utc + ")"));
      set("gType", d.type);
    }).catch(function () {
      return get("https://get.geojs.io/v1/ip/geo/" + encodeURIComponent(ip) + ".json").then(function (d) {
        set("gCountry", flag(d.country_code) + (d.country || ""));
        set("gCity", [d.city, d.region].filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(", "));
        set("gIsp", d.organization_name);
        set("gAsn", d.asn ? "AS" + d.asn : "");
        set("gTz", d.timezone);
        set("gType", ip.indexOf(":") > -1 ? "IPv6" : "IPv4");
      });
    }).catch(function () {
      ["gCountry", "gCity", "gIsp", "gAsn", "gTz", "gType"].forEach(function (k) { set(k, "—"); });
      UI.toast("Konum bilgisi alınamadı; IP adresin yukarıda.", 3500);
    }).then(function () { UI.track("tool_use", { tool: "ip-adresim" }); });
  }

  /* ---- cihaz ve tarayıcı ---- */
  function device() {
    var n = navigator, ua = n.userAgent, s = screen;
    var ver = (ua.match(/(Edg|OPR|YaBrowser|SamsungBrowser|Firefox|FxiOS|CriOS|Chrome|Version)\/([\d.]+)/) || [])[2] || "";
    set("dBrowser", MT.browser + (ver ? " " + ver.split(".")[0] : ""));
    var os = /Windows NT 10/.test(ua) ? "Windows 10/11" : /Windows NT 6\.1/.test(ua) ? "Windows 7" : /Windows/.test(ua) ? "Windows" :
      /iPhone|iPad|iPod/.test(ua) ? "iOS " + ((ua.match(/OS (\d+)_(\d+)/) || []).slice(1).join(".")) :
      /Mac OS X/.test(ua) ? (n.maxTouchPoints > 1 ? "iPadOS" : "macOS") : /Android/.test(ua) ? "Android " + ((ua.match(/Android ([\d.]+)/) || [])[1] || "") :
      /CrOS/.test(ua) ? "ChromeOS" : /Linux/.test(ua) ? "Linux" : "Bilinmiyor";
    set("dOs", os);
    if (n.userAgentData && n.userAgentData.getHighEntropyValues) {
      n.userAgentData.getHighEntropyValues(["platformVersion", "model"]).then(function (h) {
        if (n.userAgentData.platform === "Windows") set("dOs", parseInt(h.platformVersion, 10) >= 13 ? "Windows 11" : "Windows 10");
        if (h.model) set("dModel", h.model);
      }).catch(function () {});
    }
    var dpr = window.devicePixelRatio || 1;
    set("dScreen", s.width + " × " + s.height + (dpr !== 1 ? " (gerçek " + Math.round(s.width * dpr) + " × " + Math.round(s.height * dpr) + ")" : ""));
    set("dWin", window.innerWidth + " × " + window.innerHeight);
    set("dDpr", UI.fmt(dpr, 2) + "×");
    set("dLang", (n.languages && n.languages.length ? n.languages.slice(0, 3).join(", ") : n.language));
    var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
    set("dTz", tz);
    set("dCookie", n.cookieEnabled ? "Açık" : "Kapalı");
    var c = n.connection || n.mozConnection || n.webkitConnection;
    set("dNet", c ? (c.effectiveType ? c.effectiveType.toUpperCase() : "") + (c.downlink ? " · ~" + c.downlink + " Mbps" : "") + (c.saveData ? " · veri tasarrufu" : "") : "Tarayıcı bildirmiyor");
    set("dCpu", n.hardwareConcurrency ? n.hardwareConcurrency + " çekirdek" : "");
    set("dMem", n.deviceMemory ? "≥ " + n.deviceMemory + " GB" : "Tarayıcı bildirmiyor");
    set("dTouch", n.maxTouchPoints > 0 ? "Var (" + n.maxTouchPoints + " nokta)" : "Yok");
    set("dDnt", n.doNotTrack === "1" || window.doNotTrack === "1" ? "Açık" : "Kapalı");
    set("dColor", s.colorDepth ? s.colorDepth + " bit" : "");
    $("#ua").textContent = ua; info.ua = ua;
  }
  device();
  lookup();

  $("#copyIp").addEventListener("click", function () { if (info.ip) UI.copy(info.ip); });
  $("#copyIp6").addEventListener("click", function () { if (info.ip6) UI.copy(info.ip6); });
  $("#refresh").addEventListener("click", lookup);
  $("#copyAll").addEventListener("click", function () {
    var lines = ["IP: " + (info.ip || "—")];
    if (info.ip6) lines.push("IPv6: " + info.ip6);
    Array.prototype.forEach.call(document.querySelectorAll("#tool dl > div"), function (d) { lines.push(d.querySelector("dt").textContent + ": " + d.querySelector("dd").textContent); });
    lines.push("User-Agent: " + info.ua);
    UI.copy(lines.join("\n"));
  });
});
