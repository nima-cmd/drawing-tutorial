# Lesson 7.3 — The line judge: your stroke as data

> **Milestone 7 · Lesson 3 of 4**

## 🎯 Goal
Build the line judge: two target dots, one stroke, a wobble score — turning the warmup
ritual's ghosted-line drill into a number that can improve.

## 🧠 New idea(s): a stroke is a list of points, and "wobble" is distance from an ideal

Two ideas, one small and one genuinely lovely:

- **Capturing a stroke:** on `MOUSEBUTTONDOWN` start collecting; every `MOUSEMOTION` append
  `(x, y)` to a list; on `MOUSEBUTTONUP` the stroke is done. That list *is* the drawing —
  the entire data model of this tool. Draw it back to the screen with
  `pygame.draw.lines`. (Your tablet pen in X11 delivers these same events — the Drill
  Machine gets pen input for free, minus pressure, which we don't need.)
- **Scoring it:** the ideal line runs dot A → dot B. For each captured point, compute its
  **perpendicular distance to the line AB** — a formula Claude will help you *derive* (it
  falls out of vector projection; one evening, pencil first, and worth it — this is the
  same math that will fit ellipses in 7.4 and that graphics code leans on everywhere).
  Then: **average distance = smoothness score; max distance = your worst flinch;** first
  and last point distance to their dots = accuracy at the endpoints. Lower is better,
  pixels are the unit.

Design the drill loop like a coach would: dots appear (varying angle and length — vertical,
horizontal, diagonals both ways), you ghost as many times as you like *in the air*, one
committed stroke, instant score + the ideal line drawn over your stroke in another color
(the visual comparison teaches more than the number), `Space` for next.

## 👀 See it

Do one warmup-ritual line row on paper right now, and honestly try to say which line was
your best. Hard, right? That fuzziness is exactly what the judge removes.

## ✏️ Your turn

1. `src/line_judge.py`, same module + self-test pattern. Build capture first (draw your
   stroke back; no scoring) — feel how *seeing* the captured stroke already changes how you
   draw it.
2. Derive the point-to-line distance on paper with Claude, then implement it as a pure
   function `distance_to_line(p, a, b)` with a tiny self-test of known cases (a point ON
   the line scores 0 — test that!).
3. Wire the drill loop: random dot pairs, one stroke, score + overlay, Space to continue,
   ten strokes per round, round summary (mean of means).
4. Play three rounds. Note your score on shoulder-strokes vs. wrist-strokes — the app just
   proved the 0.3 lesson empirically. Screenshot with overlay visible:
   `progress/milestone-7/7.3-line-judge.png`.

**Hints**
- Ignore strokes under ~10 points (a click, not a line) — the first of many small "real
  input is messy" rules; welcome to tools programming.
- Score against the *segment* AB, not the infinite line — points beyond the dots should
  count as error (clamp the projection; Claude will show you where).

## ✅ Done when

Three rounds played, scores visibly responding to how you stroke, the zero-distance
self-test passing. Tell Claude **"done with 7.3"**.

---
**Next:** Lesson 7.4 — The ellipse judge & the practice log.
