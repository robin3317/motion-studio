# slot-fill
**Use for:** any list of 2–5 things: features, ingredients, what you'll learn, requirements. The viewer sees the length of the list before the first item.  **Length:** 3.5–6 s (0.7–1.2 s per item)
**Needs:** a title of ≤ 4 words with one accent word; per item an icon and a 1–2 word label.
**Beats**
- 0.0: title + dashed numbered slots, all there on frame one
- 0.25: the slots blink once in order (0.12 s apart); the title's marker swipes at 0.3
- on each item's spoken word (or beat): the slot becomes a card, landing from 34 px below in 0.26 s; its drawing lights up 0.24 s later
- after the last card: hold ≥ 0.6 s, hard cut
**Build:** Marker Explainer scene S2: `MarkerKit.ripple`, `fill`, `swipe`. 9:16 stacks the cards as rows (icon left, label right).
**Variants:** `strike` the things you *don't* need, one per word; a last slot that stays "?" to open a loop for later; cards that move up and shrink to become the next scene's header.
**SFX:** pop per card, soft click when it lights.
**i18n:** labels are single words; allow 20% more width. Digits: `DIGITS` in the template.
**Avoid:** more than 5 slots; filling two at once; empty slots left at the end without a reason.
**Registry starting points:** none fit exactly. Build from the template.
