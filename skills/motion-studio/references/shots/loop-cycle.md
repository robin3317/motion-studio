# loop-cycle
**Use for:** a process that repeats: publish → measure → improve; request → response; habit loops.  **Length:** 4–6 s
**Needs:** 3–5 step names, one or two words each.
**Beats**
- 0.0: the first box; every 0.22 s the next box pops and a curved arrow draws itself to it (0.3 s), clockwise from the top
- +0.5 s after the loop closes: the marker colour walks round, one box per spoken step (0.7–1.0 s each)
- the last step ends back at the first box: that is the point of the shot
- the empty middle can hold one short line or three small icons for the step being explained
**Build:** `MarkerKit.loop({host, svg, cx, cy, rx, ry, labels, t, step})` with an SVG from `MarkerKit.layer`. In 9:16 use `rx` ≈ 300 and `ry` ≈ 380.
**SFX:** pop per box, tick per step, a swish when it returns to the start.
**Avoid:** more than 5 boxes; arrows through boxes; a loop for something that happens once (use `panel-split`).
**Registry starting points:** none fit exactly. Build from the kit.
