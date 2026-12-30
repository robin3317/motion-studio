/* marker-kit.js: motion-studio marker + line-illustration toolkit (MIT).
 * Plain script (no modules). Load after GSAP:  <script src="lib/marker-kit.js"></script>
 * Everything is deterministic: drawings are built once at load and every move is a tween on the
 * paused master timeline, so any frame = f(t) (HyperFrames seek-safe).
 *
 * The idea of the style: ink outlines on flat paper, and ONE marker colour that means "this, now".
 * Things start unlit (white or grey) and get the marker colour when the voice says them.
 *
 * Drawings: MK.icon(name, {size, sw}) is a 200x200 line icon. Its parts carry a class:
 *   mk-l line only · mk-w white fill · mk-k ink fill · mk-a the part that LIGHTS UP · mk-s second colour · mk-r rays
 */
(function (global) {
  "use strict";
  var C = { ink: "#1e1d1f", white: "#ffffff", marker: "#fcc42c", second: "#de7857", off: "#a9a498", offDark: "#6a665f" };
  /** Colours for the drawings. Call before the first icon() with the values from BRAND. */
  function colors(o) { Object.assign(C, o || {}); }
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var arr = function (x) { return x == null ? [] : typeof x === "string" ? [].slice.call(document.querySelectorAll(x)) : x.length != null && !x.nodeType ? [].slice.call(x) : [x]; };

  // ---------- drawings (200 x 200, original, generic objects) ----------
  var p = function (k, d, x) { return '<path class="mk-' + k + '" d="' + d + '" ' + (x || "") + "/>"; };
  var r = function (k, x, y, w, h, q) { return '<rect class="mk-' + k + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (q || 0) + '"/>'; };
  var c = function (k, x, y, q) { return '<circle class="mk-' + k + '" cx="' + x + '" cy="' + y + '" r="' + q + '"/>'; };
  var ICONS = {
    laptop: r("w", 38, 38, 124, 88, 8) + r("a", 50, 50, 100, 64, 3) + p("k", "M22 134H178L170 148H30Z"),
    phone: r("w", 58, 18, 84, 164, 16) + r("a", 70, 44, 60, 62, 5) + p("l", "M72 124H128M72 142H110M91 30H109"),
    browser: r("w", 22, 36, 156, 128, 10) + p("k", "M22 62V46a10 10 0 0 1 10-10H168a10 10 0 0 1 10 10V62Z") + r("a", 38, 78, 58, 70, 4) + p("l", "M112 84H160M112 104H160M112 124H144"),
    code: r("w", 22, 36, 156, 128, 10) + p("k", "M22 62V46a10 10 0 0 1 10-10H168a10 10 0 0 1 10 10V62Z") + p("l", "M72 92 50 113 72 134M128 92 150 113 128 134") + r("a", 90, 86, 20, 54, 4),
    bulb: p("a", "M100 34C70 34 50 55 50 82c0 22 13 33 21 46 4 7 5 12 5 18h48c0-6 1-11 5-18 8-13 21-24 21-46 0-27-20-48-50-48Z") + p("l", "M80 160H120M87 174H113M84 92 100 106 116 92M100 106V146") + p("r", "M100 6V18M36 30 45 39M164 30 155 39M16 84H29M184 84H171"),
    rocket: p("s", "M70 118 46 140V164L78 148ZM130 118 154 140V164L122 148Z") + p("w", "M100 18C128 42 134 78 128 118L120 150H80L72 118C66 78 72 42 100 18Z") + c("a", 100, 82, 17) + p("a", "M86 158 100 188 114 158Z"),
    target: c("w", 94, 106, 74) + c("s", 94, 106, 50) + c("a", 94, 106, 24) + p("l", "M94 106 162 38M162 38V16M162 38H184"),
    gear: p("w", "M88 20H112L117 42 135 50 154 37 171 54 158 73 166 91 188 96V120L166 125 158 143 171 162 154 179 135 166 117 174 112 196H88L83 174 65 166 46 179 29 162 42 143 34 125 12 120V96L34 91 42 73 29 54 46 37 65 50 83 42Z", 'transform="translate(10 6) scale(.9)"') + c("a", 100, 103, 28),
    chart: p("l", "M26 28V172H178") + r("w", 46, 128, 26, 44, 3) + r("w", 84, 108, 26, 64, 3) + r("a", 122, 44, 30, 128, 3),
    trend: p("l", "M26 28V172H178") + p("a", "M40 172V146L78 118 108 132 162 62V172Z") + c("w", 162, 58, 10),
    people: c("w", 50, 78, 20) + p("w", "M16 156C16 126 30 108 50 108S84 126 84 156Z") + c("w", 150, 78, 20) + p("w", "M116 156C116 126 130 108 150 108S184 126 184 156Z") + c("a", 100, 62, 26) + p("a", "M56 170C56 126 74 100 100 100S144 126 144 170Z"),
    person: c("a", 100, 62, 34) + p("w", "M36 178C36 132 62 110 100 110S164 132 164 178Z"),
    mail: r("w", 22, 48, 156, 108, 10) + p("l", "M26 56 100 116 174 56") + c("a", 160, 48, 20),
    chat: p("w", "M72 72H168a10 10 0 0 1 10 10V136a10 10 0 0 1-10 10H160V170L136 146H72Z") + p("a", "M32 28H126a10 10 0 0 1 10 10V92a10 10 0 0 1-10 10H70L46 126V102H32a10 10 0 0 1-10-10V38a10 10 0 0 1 10-10Z") + p("l", "M44 54H114M44 76H92"),
    lock: p("l", "M64 92V66C64 42 80 28 100 28S136 42 136 66V92") + r("a", 42, 92, 116, 84, 12) + c("k", 100, 126, 9) + p("l", "M100 132V150"),
    shield: p("a", "M100 18 164 42V96C164 138 136 166 100 182 64 166 36 138 36 96V42Z") + p("l", "M70 100 92 122 132 78"),
    book: p("w", "M100 52C80 36 50 34 22 40V156C50 150 80 152 100 168 120 152 150 150 178 156V40C150 34 120 36 100 52Z") + p("a", "M100 52C80 36 50 34 22 40V156C50 150 80 152 100 168Z") + p("l", "M118 78 158 70M118 100 158 92M118 122 158 114"),
    doc: p("w", "M44 20H124L158 54V180H44Z") + p("l", "M124 20V54H158M64 84H132M64 106H132M64 128H104") + c("a", 142, 156, 26) + p("l", "M130 156 139 165 155 147"),
    search: p("l", "M130 130 176 176", 'stroke-width="16"') + c("w", 86, 86, 62) + r("a", 78, 58, 18, 58, 3) + p("l", "M56 116V96M116 116V80"),
    clock: c("w", 100, 100, 76) + p("a", "M100 100V36A64 64 0 0 1 164 100Z") + p("l", "M100 52V100H140"),
    coin: p("w", "M46 118V140C46 154 70 164 100 164S154 154 154 140V118") + p("w", "M46 90V114C46 128 70 138 100 138S154 128 154 114V90") + '<ellipse class="mk-a" cx="100" cy="78" rx="54" ry="24"/>' + p("l", "M100 68V88"),
    gift: r("w", 36, 88, 128, 86, 5) + r("w", 26, 60, 148, 30, 5) + r("a", 88, 60, 24, 114, 0) + p("a", "M100 60C74 58 58 46 66 32 76 18 96 34 100 60 104 34 124 18 134 32 142 46 126 58 100 60Z"),
    cart: p("l", "M14 36H40L62 128H154") + p("a", "M46 58H178L160 108H57Z") + c("w", 78, 154, 13) + c("w", 140, 154, 13),
    camera: p("w", "M22 58H58L72 38H128L142 58H178V160H22Z") + c("a", 100, 108, 34) + c("w", 100, 108, 13),
    mic: r("a", 72, 18, 56, 98, 28) + p("l", "M48 88C48 122 70 142 100 142S152 122 152 88M100 142V178M70 178H130M84 50H116M84 70H116"),
    play: r("w", 22, 40, 156, 120, 14) + p("a", "M80 70 130 100 80 130Z"),
    database: p("w", "M36 50V150C36 168 66 178 100 178S164 168 164 150V50") + p("a", "M36 84V118C36 134 66 144 100 144S164 134 164 118V84C164 100 134 110 100 110S36 100 36 84Z") + '<ellipse class="mk-w" cx="100" cy="50" rx="64" ry="26"/>',
    cloud: p("w", "M56 152C32 152 18 136 18 116S32 82 52 80C56 54 76 38 102 38 130 38 148 56 152 82 172 84 184 98 184 118S168 152 148 152Z") + p("a", "M100 84 134 120H114V172H86V120H66Z"),
    flag: p("l", "M50 18V184M34 184H68") + p("a", "M50 28C78 14 104 44 160 26V104C104 122 78 92 50 106Z"),
    trophy: p("l", "M60 44H28C28 80 44 96 66 98M140 44H172C172 80 156 96 134 98M100 126V152") + p("a", "M58 26H142V74C142 106 124 126 100 126S58 106 58 74Z") + r("k", 66, 152, 68, 22, 4),
    globe: c("w", 100, 100, 76) + p("a", "M100 24C70 52 70 148 100 176 130 148 130 52 100 24Z") + p("l", "M24 100H176M36 62H164M36 138H164"),
    calendar: r("w", 28, 38, 144, 134, 10) + p("k", "M28 74V48a10 10 0 0 1 10-10H162a10 10 0 0 1 10 10V74Z") + r("a", 104, 118, 40, 34, 4) + p("l", "M50 96H66M92 96H108M134 96H150M50 134H66M64 26V48M136 26V48"),
    layers: p("w", "M100 118 180 146 100 178 20 146Z") + p("w", "M100 78 180 106 100 138 20 106Z") + p("a", "M100 30 180 64 100 98 20 64Z"),
    puzzle: p("w", "M28 66H72C60 38 80 24 94 24S128 38 116 66H160V104C188 92 192 116 192 124S186 154 160 144V180H28Z", 'transform="translate(4 4) scale(.92)"') + r("a", 54, 98, 74, 48, 5),
    heart: p("a", "M100 172C40 128 22 100 22 70 22 44 42 28 62 28 80 28 94 38 100 54 106 38 120 28 138 28 158 28 178 44 178 70 178 100 160 128 100 172Z")
  };
  /** SVG string of an icon. size = px on screen, sw = stroke in px on screen (6 in cards, 9-12 as a hero). rays: keep mk-r parts. */
  function icon(name, o) {
    o = o || {};
    var size = o.size || 260, sw = (o.sw || 6) * 200 / size, body = ICONS[name];
    if (!body) throw new Error("marker-kit: no icon '" + name + "'. Available: " + Object.keys(ICONS).join(", "));
    return '<svg class="mk-ic" data-icon="' + name + '" viewBox="0 0 200 200" width="' + size + '" height="' + size + '" aria-hidden="true" style="--sw:' + sw.toFixed(2) + '">' + body + "</svg>";
  }
  /** Your own drawing in the same language: parts = SVG using the mk-* classes, box = "0 0 w h". */
  function draw(parts, box, w, h, sw) {
    var vw = +box.split(" ")[2];
    return '<svg class="mk-ic" viewBox="' + box + '" width="' + w + '" height="' + h + '" aria-hidden="true" style="--sw:' + ((sw || 10) * vw / w).toFixed(2) + '">' + parts + "</svg>";
  }

  // ---------- lighting up ----------
  /** Put a drawing in its unlit state (before the timeline). tone "white": outline only. "grey": switched off. */
  function unlit(els, tone) {
    arr(els).forEach(function (el) {
      el.querySelectorAll(".mk-a").forEach(function (n) { n.style.fill = tone === "grey" ? C.off : C.white; });
      el.querySelectorAll(".mk-s").forEach(function (n) { n.style.fill = tone === "grey" ? C.offDark : C.white; });
      el.querySelectorAll(".mk-r").forEach(function (n) { n.style.opacity = 0; });
    });
  }
  /** The signature move: the marker colour floods in, then the rays pop. */
  function light(tl, els, t, o) {
    o = o || {};
    var from = o.tone === "grey" ? [C.off, C.offDark] : [C.white, C.white];
    unlit(els, o.tone);
    arr(els).forEach(function (el) {
      var a = el.querySelectorAll(".mk-a"), s = el.querySelectorAll(".mk-s"), q = el.querySelectorAll(".mk-r");
      if (a.length) tl.fromTo(a, { fill: from[0] }, { fill: C.marker, duration: o.dur || 0.22, ease: "power1.out" }, t);
      if (s.length) tl.fromTo(s, { fill: from[1] }, { fill: C.second, duration: o.dur || 0.22, ease: "power1.out" }, t);
      if (q.length) tl.fromTo(q, { opacity: 0, scale: 0.86, transformOrigin: "50% 60%" }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)" }, t + 0.14);
    });
  }

  // ---------- the marker ----------
  /** Turns <b>words</b> inside el into a marker phrase. The bar carries its own copy of the words in ink, so the
   *  colour changes exactly at the edge of the bar on any background. Animate by phrase, never by letter. */
  function prep(el) {
    arr(el).forEach(function (n) {
      n.querySelectorAll("b").forEach(function (b) {
        var h = b.innerHTML, s = document.createElement("span");
        s.className = "mk"; s.innerHTML = '<span class="mk-t">' + h + '</span><span class="mk-bar" aria-hidden="true" data-layout-allow-overlap data-layout-ignore>' + h + "</span>";
        b.replaceWith(s);
      });
    });
  }
  /** Marker swipe, left to right (0.3 s per phrase). root: the element prep() was called on. */
  function swipe(tl, root, t, o) {
    o = o || {};
    arr(root).forEach(function (n) {
      var bars = n.classList.contains("mk-bar") ? [n] : [].slice.call(n.querySelectorAll(".mk-bar"));
      bars.forEach(function (b, i) {
        tl.fromTo(b, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: o.dur || 0.32, ease: "power2.inOut" }, t + i * 0.25);
      });
    });
  }
  /** Takes the marker off again (the bar runs back to where it started). */
  function unswipe(tl, root, t) {
    arr(root).forEach(function (n) { tl.to(n.querySelectorAll(".mk-bar"), { clipPath: "inset(0% 100% 0% 0%)", duration: 0.2, ease: "power2.in" }, t); });
  }

  // ---------- type ----------
  /** Text comes in quietly: a short fade and 10 px rise. The marker does the shouting. times: number or one time per element. */
  function say(tl, els, times, o) {
    o = o || {};
    arr(els).forEach(function (el, i) {
      var t = Array.isArray(times) ? times[Math.min(i, times.length - 1)] : times + i * (o.stagger || 0.12);
      tl.fromTo(el, { opacity: 0, y: o.y == null ? 10 : o.y }, { opacity: 1, y: 0, duration: o.dur || 0.22, ease: "power2.out" }, t);
    });
  }
  /** Shrink an element's font until every child line fits the width (once, at load). */
  function fit(el, width, min) {
    var s = parseFloat(getComputedStyle(el).fontSize), guard = 0, kids = el.children.length ? [].slice.call(el.children) : [el];
    while (kids.some(function (k) { return k.scrollWidth > width + 1; }) && s > (min || 40) && guard++ < 120) { s -= 2; el.style.fontSize = s + "px"; }
  }
  function counter(tl, el, from, to, t, dur, fmt) {
    var o = { v: from }; fmt = fmt || function (v) { return Math.round(v).toLocaleString("en-US"); };
    el.textContent = fmt(from);
    tl.fromTo(o, { v: from }, { v: to, duration: dur || 1.2, ease: "power2.out", onUpdate: function () { el.textContent = fmt(o.v); } }, t);
  }

  // ---------- cards and slots ----------
  /** A card lands: 34 px up from below with a small overshoot (0.26 s). */
  function pop(tl, els, t, o) {
    o = o || {};
    arr(els).forEach(function (el, i) {
      tl.fromTo(el, { opacity: 0, y: o.y == null ? 34 : o.y, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: o.dur || 0.26, ease: "back.out(1.8)" }, t + i * (o.stagger || 0.1));
    });
  }
  /** A dashed, numbered slot becomes a real card; its drawing lights up right after it lands. */
  function fill(tl, slot, card, t, o) {
    o = o || {};
    tl.to(slot, { opacity: 0, duration: 0.08 }, t + 0.05);
    pop(tl, card, t, o);
    var ic = card.querySelector(".mk-ic"); if (ic) light(tl, ic, t + (o.lightAfter || 0.24));
  }
  /** Slots blink once in order: "these are coming". */
  function ripple(tl, els, t, step) {
    arr(els).forEach(function (el, i) { tl.fromTo(el, { backgroundColor: C.marker + "00" }, { backgroundColor: C.marker, duration: 0.1, yoyo: true, repeat: 1, repeatDelay: 0.04, ease: "power1.inOut" }, t + i * (step || 0.12)); });
  }
  /** Moves the "now" colour to card i; the one before it goes back to white (or to `done`). */
  function now(tl, els, i, t, o) {
    o = o || {}; els = arr(els);
    if (i > 0) tl.to(els[i - 1], { backgroundColor: o.done || C.white, duration: 0.16 }, t);
    if (els[i]) tl.fromTo(els[i], { backgroundColor: C.white }, { backgroundColor: o.color || C.marker, duration: 0.16, immediateRender: false }, t);
    if (els[i] && o.nudge !== false) tl.fromTo(els[i], { scale: 1 }, { scale: 1.035, duration: 0.12, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, t);
  }
  /** Cross something out: two ink strokes drawn over it while it fades back. el must be positioned. */
  function strike(tl, el, t) {
    var w = el.offsetWidth, h = el.offsetHeight, q = Math.min(w, h) * 0.16, m = Math.max(q, (w - h * 1.5) / 2);   // never wider than 1.5 x its height
    var x = document.createElement("div"); x.className = "mk-x";
    x.innerHTML = '<svg width="' + w + '" height="' + h + '" aria-hidden="true"><path pathLength="1" d="M' + m + " " + q + "L" + (w - m) + " " + (h - q) + '"/><path pathLength="1" d="M' + (w - m) + " " + q + "L" + m + " " + (h - q) + '"/></svg>';
    el.appendChild(x);
    tl.to([].slice.call(el.children).filter(function (k) { return k !== x; }), { opacity: 0.35, duration: 0.2 }, t);
    x.querySelectorAll("path").forEach(function (l, i) {
      tl.set(l, { opacity: 0 }, 0); tl.set(l, { opacity: 1 }, t + i * 0.13);
      tl.fromTo(l, { strokeDasharray: "1 1", strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.16, ease: "power2.in" }, t + i * 0.13);
    });
  }

  // ---------- lines, wires, loops ----------
  /** A full-frame SVG layer for wires and arrows. */
  function layer(host, W, H, cls) {
    var d = document.createElement("div"); d.className = "mk-layer " + (cls || "");
    d.innerHTML = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" aria-hidden="true"></svg>';
    host.appendChild(d); return d.firstChild;
  }
  function node(svg, tag, at) { var n = document.createElementNS("http://www.w3.org/2000/svg", tag); for (var k in at) n.setAttribute(k, at[k]); svg.appendChild(n); return n; }
  /** A cable that grows from a to b with a plug on its end. Then marker-coloured pulses run along it.
   *  o = { from:[x,y], to:[x,y], sag, vertical (leaves downwards, arrives sideways), sw, t, dur, end (pulses stop, s) } */
  function wire(tl, svg, o) {
    var a = o.from, b = o.to, sag = o.sag == null ? 90 : o.sag, sw = o.sw || 12;
    var d = o.vertical ? "M" + a[0] + " " + a[1] + "C" + a[0] + " " + (a[1] + (b[1] - a[1]) * 0.75) + " " + (a[0] + (b[0] - a[0]) * 0.2) + " " + b[1] + " " + b[0] + " " + b[1]
      : "M" + a[0] + " " + a[1] + "C" + (a[0] + (b[0] - a[0]) * 0.4) + " " + (a[1] + sag) + " " + (a[0] + (b[0] - a[0]) * 0.6) + " " + (b[1] - sag) + " " + b[0] + " " + b[1];
    var path = node(svg, "path", { d: d, fill: "none", stroke: C.ink, "stroke-width": sw, "stroke-linecap": "round" });
    var len = path.getTotalLength(), dots = [0, 1, 2].map(function () { return node(svg, "circle", { r: sw * 0.95, fill: C.marker, stroke: C.ink, "stroke-width": sw * 0.3, opacity: 0 }); });
    var plug = node(svg, "g", {}); plug.innerHTML = '<path d="M20-9H38M20 9H38" stroke="' + C.ink + '" stroke-width="7" stroke-linecap="round"/><rect x="-22" y="-21" width="44" height="42" rx="9" fill="' + C.marker + '" stroke="' + C.ink + '" stroke-width="8"/>';
    var s = { p: 0, q: 0 }, stop = o.stub == null ? 0.16 : o.stub;
    function paint() {
      var L = Math.max(1, len * s.p), e = path.getPointAtLength(L), k = path.getPointAtLength(Math.max(0, L - 14));
      path.setAttribute("stroke-dasharray", L + " " + (len + 40));
      plug.setAttribute("transform", "translate(" + e.x.toFixed(1) + " " + e.y.toFixed(1) + ") rotate(" + (Math.atan2(e.y - k.y, e.x - k.x) * 180 / Math.PI).toFixed(1) + ")");
      dots.forEach(function (c0, i) { var f = (s.q + i / 3) % 1, pt = path.getPointAtLength(len * (0.03 + f * 0.9)); c0.setAttribute("cx", pt.x.toFixed(1)); c0.setAttribute("cy", pt.y.toFixed(1)); c0.setAttribute("opacity", s.q > 0 ? Math.min(1, f * 12, (1 - f) * 12).toFixed(2) : 0); });
    }
    var t = o.t || 0, dur = o.dur || 0.45, hit = t + dur;
    tl.fromTo(s, { p: 0 }, { p: stop, duration: 0.25, ease: "power2.out", onUpdate: paint }, t - (o.wait == null ? 0.7 : o.wait));
    tl.fromTo(s, { p: stop }, { p: 1, duration: dur, ease: "power3.in", onUpdate: paint, immediateRender: false }, t);
    var end = o.end || hit + 3;
    tl.fromTo(s, { q: 0.001 }, { q: 0.001 + (end - hit) * 0.55, duration: end - hit, ease: "none", onUpdate: paint, immediateRender: false }, hit);
    s.p = 0; paint();
    return hit;   // the moment of contact: light the object here
  }
  /** Curved arrow between two points, drawn in 0.3 s. bend: px to the left of the direction of travel. */
  function arrow(tl, svg, a, b, bend, t, o) {
    o = o || {}; a = a.slice(0, 2); b = b.slice(0, 2);
    var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, sw = o.sw || 7;
    var q = [mx + dy / L * (bend || 0), my - dx / L * (bend || 0)], an = Math.atan2(b[1] - q[1], b[0] - q[0]), h = o.head || 24;
    var l = node(svg, "path", { d: "M" + a + "Q" + q + " " + b, fill: "none", stroke: o.color || C.ink, "stroke-width": sw, "stroke-linecap": "round", pathLength: 1 });
    var hd = node(svg, "path", { d: "M" + (b[0] - h * Math.cos(an - 0.55)) + " " + (b[1] - h * Math.sin(an - 0.55)) + "L" + b + "L" + (b[0] - h * Math.cos(an + 0.55)) + " " + (b[1] - h * Math.sin(an + 0.55)), fill: "none", stroke: o.color || C.ink, "stroke-width": sw, "stroke-linecap": "round", "stroke-linejoin": "round" });
    tl.set([l, hd], { opacity: 0 }, 0); tl.set(l, { opacity: 1 }, t);
    tl.fromTo(l, { strokeDasharray: "1 1", strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: o.dur || 0.3, ease: "power2.inOut" }, t);
    tl.set(hd, { opacity: 1 }, t + (o.dur || 0.3) - 0.04);
    return l;
  }
  /** A cycle: boxes on an ellipse, joined by curved arrows, the "now" colour walking round it.
   *  o = { host, svg, cx, cy, rx, ry, labels, t, step, turns } -> the box elements */
  function loop(tl, o) {
    var n = o.labels.length, pts = o.labels.map(function (_, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [o.cx + Math.cos(a) * o.rx, o.cy + Math.sin(a) * o.ry]; });
    var els = o.labels.map(function (s, i) { var e = document.createElement("div"); e.className = "mk-box"; e.innerHTML = esc(s); e.style.left = pts[i][0] + "px"; e.style.top = pts[i][1] + "px"; o.host.appendChild(e); e.style.marginLeft = -e.offsetWidth / 2 + "px"; e.style.marginTop = -e.offsetHeight / 2 + "px"; return e; });
    function edge(i, a) { // where the ellipse leaves box i: step along it until outside the box
      var w = els[i].offsetWidth / 2 + 26, h = els[i].offsetHeight / 2 + 26, base = -Math.PI / 2 + i * 2 * Math.PI / n;
      for (var k = 0; k < 200; k++) { var g = base + a * k * 0.01, x = o.cx + Math.cos(g) * o.rx, y = o.cy + Math.sin(g) * o.ry; if (Math.abs(x - pts[i][0]) > w || Math.abs(y - pts[i][1]) > h) return [x, y, g]; }
      return [pts[i][0], pts[i][1], base];
    }
    els.forEach(function (e, i) {
      pop(tl, e, o.t + i * 0.22);
      var a = edge(i, 1), b = edge((i + 1) % n, -1), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
      var gm = (a[2] + b[2] + (i === n - 1 ? 2 * Math.PI : 0)) / 2, m = [o.cx + Math.cos(gm) * o.rx, o.cy + Math.sin(gm) * o.ry];
      var off = ((m[0] - (a[0] + b[0]) / 2) * dy - (m[1] - (a[1] + b[1]) / 2) * dx) / L;   // distance of the ellipse from the chord
      arrow(tl, o.svg, a, b, off * 2, o.t + 0.2 + i * 0.22);
    });
    var t0 = o.t + n * 0.22 + 0.5, step = o.step || 0.9;
    for (var k = 0; k < n * (o.turns || 1); k++) { var cur = els[k % n], prv = els[(k - 1 + n) % n], tt = t0 + k * step; tl.to(cur, { backgroundColor: C.marker, duration: 0.16 }, tt); if (k) tl.to(prv, { backgroundColor: C.white, duration: 0.16 }, tt); }
    return els;
  }

  // ---------- data ----------
  /** Bars on a ground line; bar `hi` is the outlier. The ground and the calm bars are there from the first frame. Bars are HTML so they stay crisp. Values must be REAL (facts.json).
   *  o = { host, x, y, w, h, values, hi, gap } -> { bars, hot, grow(t), shoot(t) } */
  function bars(tl, o) {
    var n = o.values.length, max = Math.max.apply(null, o.values), gap = o.gap || 0.32, bw = o.w / (n + (n - 1) * gap), els = [];
    o.values.forEach(function (v, i) {
      var b = document.createElement("div"); b.className = "mk-barv" + (i === o.hi ? " hot" : ""); b.style.cssText = "left:" + (o.x + i * bw * (1 + gap)).toFixed(1) + "px;width:" + bw.toFixed(1) + "px;top:" + (o.y - Math.max(8, o.h * v / max)).toFixed(1) + "px;height:" + Math.max(8, o.h * v / max).toFixed(1) + "px";
      o.host.appendChild(b); els.push(b);
    });
    var g = document.createElement("div"); g.className = "mk-ground"; g.style.cssText = "left:" + (o.x - bw * 0.4) + "px;top:" + o.y + "px;width:" + (o.w + bw * 0.8) + "px"; o.host.appendChild(g);
    var calm = els.filter(function (_, i) { return i !== o.hi; });
    return { bars: els, hot: els[o.hi], left: o.x + o.hi * bw * (1 + gap), bw: bw,
      grow: function (t) { tl.fromTo(calm, { scaleY: 0.35, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.3, stagger: 0.03, ease: "power3.out" }, t); },
      shoot: function (t) { tl.fromTo(els[o.hi], { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.5, ease: "back.out(1.15)" }, t); } };
  }

  /** Show/hide scenes at absolute times: hard cuts only. scenes: [{sel, start, end}] */
  function cuts(tl, scenes) { scenes.forEach(function (s) { tl.set(s.sel, { autoAlpha: 1 }, s.start); if (s.end != null) tl.set(s.sel, { autoAlpha: 0 }, s.end); }); }

  global.MarkerKit = { colors: colors, C: C, icon: icon, names: Object.keys(ICONS), draw: draw, unlit: unlit, light: light, prep: prep, swipe: swipe, unswipe: unswipe,
    say: say, fit: fit, counter: counter, pop: pop, fill: fill, ripple: ripple, now: now, strike: strike, layer: layer, wire: wire, arrow: arrow, loop: loop, bars: bars, cuts: cuts };
})(window);
