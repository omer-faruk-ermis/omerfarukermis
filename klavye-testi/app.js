/* Klavye testi: Türkçe Q düzeni, basılı/test edilmiş tuş vurgusu, rollover sayacı, çift basma (chatter) uyarısı, keycode tablosu. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = MT.$;
  /* [code, etiket, genişlik(birim), yükseklik(satır), alt etiket] ; null kodu = boşluk */
  var MAIN = [
    [["Escape", "Esc"], [null, "", 1], ["F1"], ["F2"], ["F3"], ["F4"], [null, "", .5], ["F5"], ["F6"], ["F7"], ["F8"], [null, "", .5], ["F9"], ["F10"], ["F11"], ["F12"]],
    [["Backquote", "\"", 1, 1, "é"], ["Digit1", "1", 1, 1, "!"], ["Digit2", "2", 1, 1, "'"], ["Digit3", "3", 1, 1, "^ #"], ["Digit4", "4", 1, 1, "+ $"], ["Digit5", "5", 1, 1, "% ½"], ["Digit6", "6", 1, 1, "&"], ["Digit7", "7", 1, 1, "/ {"], ["Digit8", "8", 1, 1, "( ["], ["Digit9", "9", 1, 1, ") ]"], ["Digit0", "0", 1, 1, "= }"], ["Minus", "*", 1, 1, "? \\"], ["Equal", "-", 1, 1, "_ |"], ["Backspace", "⌫ Sil", 2]],
    [["Tab", "Tab ⇥", 1.75], ["KeyQ", "Q", 1, 1, "@"], ["KeyW", "W"], ["KeyE", "E", 1, 1, "€"], ["KeyR", "R"], ["KeyT", "T"], ["KeyY", "Y"], ["KeyU", "U"], ["KeyI", "I"], ["KeyO", "O"], ["KeyP", "P"], ["BracketLeft", "Ğ", 1, 1, "¨"], ["BracketRight", "Ü", 1, 1, "~"], ["Enter", "Enter ↵", 1.25, 2]],
    [["CapsLock", "Caps", 1.75], ["KeyA", "A"], ["KeyS", "S"], ["KeyD", "D"], ["KeyF", "F"], ["KeyG", "G"], ["KeyH", "H"], ["KeyJ", "J"], ["KeyK", "K"], ["KeyL", "L"], ["Semicolon", "Ş", 1, 1, "´"], ["Quote", "İ"], ["Backslash", ",", 1, 1, "; `"]],
    [["ShiftLeft", "Shift", 1.25], ["IntlBackslash", "<", 1, 1, "> |"], ["KeyZ", "Z"], ["KeyX", "X"], ["KeyC", "C"], ["KeyV", "V"], ["KeyB", "B"], ["KeyN", "N"], ["KeyM", "M"], ["Comma", "Ö"], ["Period", "Ç"], ["Slash", ".", 1, 1, ":"], ["ShiftRight", "Shift", 2.75]],
    [["ControlLeft", "Ctrl", 1.25], ["MetaLeft", "Win", 1.25], ["AltLeft", "Alt", 1.25], ["Space", "Boşluk", 6.25], ["AltRight", "AltGr", 1.25], ["MetaRight", "Win", 1.25], ["ContextMenu", "Menü", 1.25], ["ControlRight", "Ctrl", 1.25]]
  ];
  var NAV = [
    [["PrintScreen", "PrtSc"], ["ScrollLock", "ScrLk"], ["Pause", "Pause"]],
    [["Insert", "Ins"], ["Home", "Home"], ["PageUp", "PgUp"]],
    [["Delete", "Del"], ["End", "End"], ["PageDown", "PgDn"]],
    [[null, "", 3]],
    [[null, "", 1], ["ArrowUp", "↑"], [null, "", 1]],
    [["ArrowLeft", "←"], ["ArrowDown", "↓"], ["ArrowRight", "→"]]
  ];
  var PAD = [
    [[null, "", 4]],
    [["NumLock", "Num"], ["NumpadDivide", "/"], ["NumpadMultiply", "*"], ["NumpadSubtract", "−"]],
    [["Numpad7", "7"], ["Numpad8", "8"], ["Numpad9", "9"], ["NumpadAdd", "+", 1, 2]],
    [["Numpad4", "4"], ["Numpad5", "5"], ["Numpad6", "6"]],
    [["Numpad1", "1"], ["Numpad2", "2"], ["Numpad3", "3"], ["NumpadEnter", "Ent", 1, 2]],
    [["Numpad0", "0", 2], ["NumpadDecimal", ","]]
  ];
  function build(el, rows) {
    var h = "";
    rows.forEach(function (row, r) {
      row.forEach(function (k) {
        if (k[1] == null) k[1] = k[0];
        var w = k[2] || 1, hh = k[3] || 1, style = "grid-row:" + (r ? r + 2 : 1) + " / span " + hh + ";grid-column:span " + Math.round(w * 4);
        if (!k[0]) { h += '<span class="kb-gap" style="' + style + '"></span>'; return; }
        h += '<span class="kb-key' + (w >= 1.25 || k[1].length > 2 ? " kb-key--mod" : "") + (k[4] ? " kb-key--two" : "") + '" data-code="' + k[0] + '" style="' + style + '">' + (k[4] ? '<small>' + MT.esc(k[4]) + "</small>" : "") + "<b>" + MT.esc(k[1]) + "</b></span>";
      });
    });
    el.innerHTML = h;
  }
  build($("#kbMain"), MAIN); build($("#kbNav"), NAV); build($("#kbPad"), PAD);

  var kb = $("#kb"), keys = {}, tested = {}, down = {}, maxRoll = 0, chatter = 0, lastUp = {}, lastT = 0, log = [];
  Array.prototype.forEach.call(kb.querySelectorAll("[data-code]"), function (e) { (keys[e.dataset.code] = keys[e.dataset.code] || []).push(e); });
  if (window.innerWidth < 700) { ["full","tkl","compact"].forEach(function (v) { $("#layout [data-v=" + v + "]").setAttribute("aria-pressed", String(v === "compact")); }); }
  var getLayout = MT.seg($("#layout"), function (v) { kb.dataset.layout = v; count(); });
  kb.dataset.layout = getLayout();

  function visibleCodes() {
    return Object.keys(keys).filter(function (c) { return keys[c].some(function (e) { return e.offsetParent !== null; }); });
  }
  function count() {
    var vis = visibleCodes(), t = vis.filter(function (c) { return tested[c]; }).length;
    $("#cnt").textContent = t + " / " + vis.length;
    $("#cntBar").style.setProperty("--p", (vis.length ? t / vis.length * 100 : 0).toFixed(1) + "%");
  }
  count();
  window.addEventListener("resize", count);

  var LOC = ["Standart", "Sol", "Sağ", "Sayısal tuş takımı"];
  function show(e, type) {
    var k = e.key === " " ? "Boşluk" : e.key === "Dead" ? "Ölü tuş (^ ¨ ´ ~)" : e.key;
    $("#bigKey").textContent = k.length > 14 ? k.slice(0, 14) + "…" : k;
    $("#iCode").textContent = e.code || "—";
    $("#iKeyCode").textContent = e.keyCode || e.which || "—";
    $("#iLoc").textContent = LOC[e.location] || "—";
    var mods = ["Shift", "Control", "Alt", "AltGraph", "Meta", "CapsLock", "NumLock"].filter(function (m) { try { return e.getModifierState(m); } catch (x) { return false; } });
    $("#iMods").textContent = mods.length ? mods.map(function (m) { return m === "Control" ? "Ctrl" : m === "AltGraph" ? "AltGr" : m; }).join(" + ") : "—";
    var now = performance.now();
    log.unshift([type, k, e.code, e.keyCode, lastT ? Math.round(now - lastT) : 0]); lastT = now;
    log = log.slice(0, 14);
    $("#log").innerHTML = log.map(function (r) { return "<tr><td>" + (r[0] === "down" ? "↓ basıldı" : "↑ bırakıldı") + "</td><td>" + MT.esc(r[1]) + "</td><td>" + MT.esc(r[2]) + "</td><td>" + r[3] + "</td><td>+" + r[4] + " ms</td></tr>"; }).join("");
  }
  function inField(e) { return e.target && e.target.closest && e.target.closest("textarea, input, select"); }
  function onDown(e) {
    var c = e.code || ("Key" + (e.key || "").toUpperCase());
    if (!inField(e) && !e.ctrlKey && !e.metaKey) e.preventDefault();
    if (!e.repeat) {
      var now = performance.now();
      if (lastUp[c] && now - lastUp[c] < 35) { chatter++; $("#iChatter").textContent = chatter + " (son: " + c + ")"; $("#iChatter").className = "is-warn"; }
    }
    if (/^Numpad/.test(c) && kb.dataset.layout !== "full") { $("#layout [data-v=full]").click(); }
    down[c] = 1;
    if (!tested[c]) { tested[c] = 1; count(); }
    (keys[c] || []).forEach(function (el) { el.classList.add("is-down", "is-tested"); });
    var held = Object.keys(down).length; if (held > maxRoll) maxRoll = held;
    $("#iHeld").textContent = held; $("#iMax").textContent = maxRoll;
    show(e, "down");
    if (!keys[c]) $("#iUnknown").textContent = c;
  }
  function onUp(e) {
    var c = e.code || ("Key" + (e.key || "").toUpperCase());
    if (!inField(e) && !e.ctrlKey && !e.metaKey) e.preventDefault();
    /* PrintScreen yalnız keyup gönderir */
    if (!tested[c]) { tested[c] = 1; count(); (keys[c] || []).forEach(function (el) { el.classList.add("is-tested"); }); }
    delete down[c]; lastUp[c] = performance.now();
    (keys[c] || []).forEach(function (el) { el.classList.remove("is-down"); });
    $("#iHeld").textContent = Object.keys(down).length;
    show(e, "up");
    /* Windows'ta Shift ikisi birden bırakılınca tek keyup gelebilir: takılı kalanları temizle */
    if (!e.shiftKey) ["ShiftLeft", "ShiftRight"].forEach(function (s) { if (down[s]) { delete down[s]; (keys[s] || []).forEach(function (el) { el.classList.remove("is-down"); }); } });
  }
  document.addEventListener("keydown", onDown);
  document.addEventListener("keyup", onUp);
  window.addEventListener("blur", function () { down = {}; Array.prototype.forEach.call(kb.querySelectorAll(".is-down"), function (e) { e.classList.remove("is-down"); }); $("#iHeld").textContent = 0; });
  /* fareyle tıklama: ekran klavyesini göstermek için (test sayılmaz) */
  $("#reset").addEventListener("click", function () {
    tested = {}; down = {}; maxRoll = 0; chatter = 0; log = []; lastUp = {};
    Array.prototype.forEach.call(kb.querySelectorAll(".is-tested, .is-down"), function (e) { e.classList.remove("is-tested", "is-down"); });
    $("#log").innerHTML = ""; $("#iHeld").textContent = "0"; $("#iMax").textContent = "0"; $("#iChatter").textContent = "0"; $("#iChatter").className = ""; $("#bigKey").textContent = "Bir tuşa bas";
    count(); this.blur();
  });
  if (MT.isMobile && !matchMedia("(pointer: fine)").matches) MT.state($("#st"), { type: "info", title: "Telefonda ekran klavyesi test edilemez", html: "Dokunmatik klavyeler tuş kodu göndermez. Telefona ya da tablete Bluetooth / USB klavye bağlarsan test çalışır." });
  var used = false;
  document.addEventListener("keydown", function () { if (!used) { used = true; UI.track("tool_use", { tool: "klavye-testi" }); } }, { once: true });
});
