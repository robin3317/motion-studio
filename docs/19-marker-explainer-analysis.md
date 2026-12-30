# Marker Explainer: style analysis (2026-12-30)

Source: Robin's reference, ["How to Build a Full Business With Claude in 30 Days"](https://www.youtube.com/watch?v=v7mprNOEn2I) by Hasan Aboul Hasan (10:01, 16:9). The talking-head parts were left out. We copy *techniques*, not his scenes, artwork or copy: the template has its own scenes, its own 35 drawings and its own objects.

**How it was studied:** the whole film at one frame every 2 s (300 frames), the signature moves at 7–15 frames per second, colours and line widths read from 1920 px frames, and a scan every 0.5 s for background changes and movement (1,201 samples). The soundtrack was **not** analysed; the preset's music and SFX lines are our own choice.

## Measured
| What | Value |
|---|---|
| Background sections | 61 in 601 s; median 9 s. Layouts change several times inside a section |
| Time per background | white 24%, sand 22%, cream 22%, dark 17%, solid terracotta 12%, full-frame footage 3% |
| Movement | 74% of the half-second samples differ from the one before; longest still moment 5 s |
| Colours | cream #f0ece8, sand #e4dcd0, white #f8f8f8, terracotta #dc7854, dark #1c1c1c, marker #f8c428 (sampled, ±4) |
| Lines at 1920 px | card border 8 px, card icons 6 px, big objects 13 px |
| Cards | about 500 × 560 px, 105 px apart, three in a row |

## Timing (seen at 0.07–0.1 s steps)
- Card lands in 0.2–0.3 s from slightly below; its icon goes from white to yellow within the next 0.2 s, then small rays appear
- Marker swipe about 0.3 s, left to right, starting 0.2–0.3 s after the words
- Outlier bar 0.5 s; its label fades in as the bar arrives
- One panel becomes four cards in 0.3–0.4 s, the labels appear in the second half
- Cross-out: two strokes, about 0.2 s each, while the card behind fades to grey
- Cable: a short stub waits about 1.3 s, then plugs in within 0.3–0.4 s; the building switches from grey to colour on contact

## Rules we took from it
1. One accent colour with one meaning: *this, now*. Everything else is ink, white and grey.
2. Unlit first. Show the whole list as dashed slots, then fill it as it is spoken.
3. 2–4 words on screen. The voice explains.
4. The same object survives between beats and changes state, instead of a new picture every sentence.
5. Flat backgrounds change by hard cut, and the new frame is never empty.
6. One stroke width per size class, one lit part per drawing.

## Where ours differs
Own palette defaults and brand mapping, Figtree instead of his typeface, numbered ink headers instead of calendar pages, a rocket on its pad instead of phone and shop, vertical and square layouts, Bangla support, and a rule to keep holds under 4 s.
