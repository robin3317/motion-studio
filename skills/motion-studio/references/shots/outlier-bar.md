# outlier-bar
**Use for:** one number that stands out from the rest.  **Length:** 3–4.5 s
**Needs:** a **real** series (5–14 values from `facts.json`) and the index of the one that matters. No series, no bars: use `stat-counter`.
**Beats**
- 0.0: ground line and calm grey bars, the outlier's place empty
- 0.0–0.6: the calm bars settle to their height, 0.03 s apart
- on the number: the outlier shoots up in 0.5 s (slight overshoot) in the marker colour while the big counter runs for 0.8 s
- +0.55: the label under the number, its marker swipe 0.3 s later
- hold: the bar glows softly twice; hard cut
**Build:** Marker Explainer scene S4: `MarkerKit.bars({values, hi})` + `counter`. Heights are true to the values: never exaggerate the outlier.
**Variants:** dashed empty bars after it for "what comes next"; two or three hot bars with value labels.
**SFX:** rising whoosh into the bar, one hit when the counter lands.
**i18n:** format the number for the audience (`DIGITS`).
**Avoid:** invented values; axis labels nobody can read; a legend.
**Registry starting points:** `npx hyperframes add data-chart`, restyled flat.
