# power-up
**Use for:** cause → effect: your idea powers the launch, the page feeds the shop, the API drives the app.  **Length:** 3.5–5 s
**Needs:** a small source (icon card + label), a big target drawing that can be "off", a name for the target with one accent word.
**Beats**
- 0.0: the source card and the switched-off target (grey fills) are both there
- 0.2–0.4: the source lights up; a short cable with a plug pokes out of it and waits
- on the verb ("powers", "connects", "becomes"): the cable shoots across in 0.45 s (`power3.in`)
- contact: the target floods with colour in 0.22 s, rays pop, it shakes 8 px for 0.35 s
- +0.15: the target's name; +0.42 its marker swipe. Pulses keep travelling along the cable until the cut
**Build:** Marker Explainer scene S3: `MarkerKit.wire` returns the time of contact; give it to `light(..., {tone: "grey"})`. Draw the target with `MarkerKit.draw`: ink outline 12 px, 3–5 lit parts at most.
**SFX:** short whoosh with the cable, one low thud + click at contact.
**i18n:** the cable runs in reading direction; mirror it for RTL.
**Avoid:** a target that is already coloured; the cable crossing text; more than one cable per scene.
**Registry starting points:** none fit exactly. Build from the template.
