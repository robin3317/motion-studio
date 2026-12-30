/* icons.js: arrows and ticks that always line up with the words next to them (MIT, motion-studio).
 *
 * Why: most text fonts have no arrow glyph (no Bengali font does, and Latin fonts keep it in a subset we
 * don't load). A typed "→" then comes from whatever system font the machine has, and each of those draws
 * it at another height: one machine shows it too low, the next one too high. So arrows are drawn as SVG
 * and placed on the middle of the letters, measured from the font the text really uses.
 *
 * Plain script, no modules:  <script src="lib/icons.js"></script>  in <head>, then
 *   MSIcons.apply();                      once, after the text is in the page and before the timeline:
 *                                         turns every typed arrow or tick under #root into an icon
 *   el.innerHTML = MSIcons.html("A → B")  for text written later by JavaScript
 *   <svg class="ico" data-ico="right"></svg>  by hand; apply() fills in the drawing
 * Leave a typed arrow alone with data-keep-arrows on an ancestor.
 * Tune with CSS: --ico-size (0.8em), --ico-stroke (from the font weight), --ico-shift (0em, + is up).
 * SVG <text> and canvas text can't hold an icon: draw the arrow there as a shape.
 */
(function (global) {
  "use strict";
  var DRAW = {
    right: "M3 12H20.5M13 4.5 20.5 12 13 19.5", left: "M21 12H3.5M11 4.5 3.5 12 11 19.5",
    up: "M12 21V3.5M4.5 11 12 3.5 19.5 11", down: "M12 3V20.5M4.5 13 12 20.5 19.5 13",
    "up-right": "M5.5 18.5 18.5 5.5M8 5.5H18.5V16", "down-right": "M5.5 5.5 18.5 18.5M18.5 8V18.5H8",
    both: "M3.5 12H20.5M8.5 6.5 3 12 8.5 17.5M15.5 6.5 21 12 15.5 17.5",
    check: "M3.5 12.8 9.3 18.5 20.5 6", cross: "M5 5 19 19M19 5 5 19"
  };
  var CHARS = { "→": "right", "➔": "right", "➜": "right", "➝": "right", "➞": "right", "➡": "right", "⟶": "right", "⇒": "right",
    "←": "left", "⬅": "left", "⟵": "left", "↑": "up", "⬆": "up", "↓": "down", "⬇": "down", "↗": "up-right", "↘": "down-right",
    "↔": "both", "✓": "check", "✔": "check", "✕": "cross", "✖": "cross", "✗": "cross", "✘": "cross" };
  var RE = new RegExp("([" + Object.keys(CHARS).join("") + "])\\uFE0F?");
  // One letter per script whose height is the body of that script: the letters' middle is half of it.
  var BODY = [[/[\u0980-\u09FF]/, "ক"], [/[\u0900-\u097F]/, "क"], [/[\u0A00-\u0DFF]/, null], [/[\u0600-\u06FF\u0750-\u077F]/, "ه"],
    [/[\u0E00-\u0E7F]/, "ก"], [/[\u3040-\u30FF\u3400-\u9FFF]/, "口"], [/[\uAC00-\uD7AF]/, "미"]];
  var CSS = ".ico{display:inline-block;flex:none;width:var(--ico-size,.8em);height:var(--ico-size,.8em);overflow:visible;" +
    "fill:none;stroke:currentColor;stroke-width:var(--ico-stroke,3);stroke-linecap:round;stroke-linejoin:round;" +
    "vertical-align:calc(var(--ico-mid,.5cap) - var(--ico-size,.8em)/2 + var(--ico-shift,0em))}";
  var NS = "http://www.w3.org/2000/svg", pen = null;

  function style() {
    if (document.getElementById("ms-icons-css")) return;
    var s = document.createElement("style"); s.id = "ms-icons-css"; s.textContent = CSS;
    document.head.insertBefore(s, document.head.firstChild);   // first, so the page's own rules win
  }
  function inner(name) { return '<path d="' + (DRAW[name] || DRAW.right) + '"/>'; }
  function html(text) {
    return String(text).split(RE).map(function (p) {
      return CHARS[p] ? '<svg class="ico" data-ico="' + CHARS[p] + '" viewBox="0 0 24 24" aria-hidden="true">' + inner(CHARS[p]) + "</svg>" : p;
    }).join("");
  }
  function icon(name) {
    var s = document.createElementNS(NS, "svg"); s.setAttribute("class", "ico"); s.setAttribute("data-ico", name); return s;
  }
  function convert(node) {
    var parts = node.nodeValue.split(RE), box = document.createDocumentFragment();
    parts.forEach(function (p) { if (CHARS[p]) box.appendChild(icon(CHARS[p])); else if (p) box.appendChild(document.createTextNode(p)); });
    if (/flex|grid/.test(getComputedStyle(node.parentElement).display)) {   // keep the line one item, with its spaces
      var line = document.createElement("span"); line.appendChild(box); box = line;
    }
    node.parentNode.replaceChild(box, node);
  }
  /* The letter whose height the icon is centred on: it follows the words on the same line, nearest first. */
  function bodyLetter(svg) {
    var host = svg.parentElement, w = document.createTreeWalker(host, NodeFilter.SHOW_TEXT), n, before = "", after = "";
    while (host && !host.textContent.trim() && host.parentElement) { host = host.parentElement; w = document.createTreeWalker(host, NodeFilter.SHOW_TEXT); }
    while ((n = w.nextNode())) { if (svg.compareDocumentPosition(n) & 4) after += n.nodeValue; else before += n.nodeValue; }
    var ch = letterFor(after.trim() || before.trim());
    return ch === "x" && letterFor(before + after) === "H" ? "H" : ch;   // one capital on the line sets the height
  }
  function letterFor(text) {
    for (var i = 0; i < BODY.length; i++) { var hit = text.match(BODY[i][0]); if (hit) return BODY[i][1] || hit[0]; }
    return /[A-ZÀ-ÞΑ-ΩА-Я0-9]/.test(text) || !/[a-zß-ÿα-ωа-я]/.test(text) ? "H" : "x";
  }
  function measure(svg) {
    var cs = getComputedStyle(svg.parentElement), size = 200, ch = bodyLetter(svg);
    var font = cs.fontStyle + " " + cs.fontWeight + " " + size + "px " + cs.fontFamily;
    function half(c) { var m = pen.measureText(c); return (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2 / size; }
    function set() {
      pen = pen || document.createElement("canvas").getContext("2d"); pen.font = font;
      var mid = half(ch); if (ch === "x") mid = (mid + half("H")) / 2;   // all lowercase: between the x and the capitals
      if (mid > 0.1 && mid < 0.7) svg.style.setProperty("--ico-mid", mid.toFixed(4) + "em");   // em: survives auto-fit
    }
    if (svg.nextSibling) svg.style.marginInlineEnd = ".07em";
    if (svg.previousSibling) svg.style.marginInlineStart = ".07em";
    var weight = parseFloat(cs.fontWeight) || 400;
    svg.style.setProperty("--ico-stroke", (2 + Math.max(0, Math.min(500, weight - 400)) / 300 * 1.4).toFixed(2));
    return document.fonts.load(font, ch).then(set, set);
  }
  function apply(root) {
    style();
    root = root || document.getElementById("root") || document.body;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, hits = [];
    while ((n = w.nextNode())) {
      if (RE.test(n.nodeValue) && !n.parentElement.closest("script,style,svg,canvas,[data-keep-arrows]")) hits.push(n);
    }
    hits.forEach(convert);
    return Promise.all([].map.call(root.querySelectorAll("svg.ico"), function (s) {
      s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
      if (!s.firstElementChild) s.innerHTML = inner(s.getAttribute("data-ico"));
      return measure(s);
    }));
  }
  global.MSIcons = { apply: apply, html: html, letterFor: letterFor };
})(window);
