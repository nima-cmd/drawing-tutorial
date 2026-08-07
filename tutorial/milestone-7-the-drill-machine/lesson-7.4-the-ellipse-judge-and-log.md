# Lesson 7.4 — The ellipse judge & the practice log

> **Milestone 7 · Lesson 4 of 4**

## 🎯 Goal
Finish the Drill Machine: an ellipse drill scored against a target ellipse, and the JSON
practice log that makes months of warmups plottable — then hand the whole tool over to your
daily ritual.

## 🧠 New idea(s): score against the target, and let the log tell the story

**The ellipse judge** dodges the hard math gracefully: instead of fitting an arbitrary
ellipse to your stroke (real least-squares fitting — heavier than we need), the app *shows
you the target first* — an ellipse of random size/ratio inside two guide lines, exactly like
the warmup ritual's paper drill — and you trace around it in one stroke. Scoring is then
7.3's trick again: for each stroke point, its distance to the target ellipse (Claude will
help you derive the near-enough version: normalize the point into the ellipse's own
coordinates, measure how far from 1.0 the radius lands). Average deviation = roundness
score; also count how far your stroke *closed* — gap between start and end — because closing
an ellipse is the drill's hidden second skill.

**The practice log** is the piece that outlives the app: every drill round appends one JSON
entry — `{"date": …, "tool": "line" | "ellipse", "scores": {…}}` — to `drill-machine/log.json`
(gitignored or committed — **your call #12**; committed means your improvement curve is in
the repo's history forever, which is very much this project's aesthetic). Claude reads the
log at any check-in and can tell you things no single session shows: your Tuesday scores,
your improvement rate, whether shoulder-day beats wrist-day. The 2D project tracks lessons;
this file tracks *hours* — together they're the honest picture of mileage.

## 👀 See it

Draw one warmup-ritual ellipse row on paper, then imagine each ellipse with a number under
it and a graph of those numbers across three months. That graph is what this lesson buys —
and `log.json` is where it comes from.

## ✏️ Your turn

1. `src/ellipse_judge.py`: target ellipse renderer first (random size/ratio between guide
   lines), then stroke capture (7.3's code — notice it wants to be a shared module;
   refactoring it into one is the lesson's programming payoff), then the deviation score,
   self-tested on a synthetic perfect ellipse (should score ~0).
2. Build the log: a tiny `src.log` module — `append(entry)` and `load()` — used by both
   judges and the gesture timer's session summaries. Self-test: append two entries, load,
   assert shapes.
3. Wire everything into the menu; play a full session: 10 lines, 10 ellipses, one gesture
   round. Screenshot: `progress/milestone-7/7.4-ellipse-judge.png`.
4. **Retire the app into service:** add it to the warmup ritual — ritual page on paper,
   then five scored strokes in the app as the "official measurement" of the day. Two weeks
   from now, ask Claude what the log says.

**Hints**
- The synthetic-ellipse self-test will catch the classic bug (mixing up radius-x and
  radius-y) before your real strokes confuse the matter — pure functions + known answers,
  the pattern every project in this family runs on.
- If the refactor (shared stroke-capture module) feels scary, that's the `tablet-tool`
  "long-term over quick hack" rule telling you it matters. Claude guides; you type.

## ✅ Done when

Full session played across all three tools, log has real entries, self-tests pass. Tell
Claude **"done with 7.4"** — the Drill Machine is yours, the atelier is fully equipped. 🛠️

---
**Next:** nothing — this was the optional track's last lesson. The log is now quietly
counting your mileage. Let it.
