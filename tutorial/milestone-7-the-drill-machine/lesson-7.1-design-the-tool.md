# Lesson 7.1 — Design the tool: what a practice app is (and isn't)

> **Milestone 7 · Lesson 1 of 4 — optional track, runnable in parallel from M1 on**

## 🎯 Goal
Scope the Drill Machine — a small Python practice app *you* write, Claude guiding — and make
the three design decisions that keep it buildable in evenings, not months.

## 🧠 New idea: purpose-built practice tools, not an art app

The rule from `tablet-tool` applies verbatim: **you write the code, Claude guides, teaches,
and reviews.** And the scope rule that saved that project applies too: we are NOT building a
drawing app — Krita exists, is free, and is better than anything we'd make. We're building
what Krita *doesn't* have: **a practice harness**. Three tools, one app:

1. **The gesture timer** (7.2) — shows your own reference images full-screen on a countdown
   (30s/60s/120s rounds). Replaces the browser-tab juggling of line-of-action.com with your
   own gitignored reference library. You draw on *paper* while it runs — the app never sees
   those drawings; it's a metronome with pictures.
2. **The line judge** (7.3) — a blank canvas that records a single stroke (mouse, or pen —
   your tablet works as a pointer in X11 apps) and scores its *steadiness*: how far did you
   wobble from the ideal line between your start and end points?
3. **The ellipse judge + practice log** (7.4) — same idea for ellipses (warmup ritual,
   quantified), and every drill result appended to a JSON log so improvement becomes a
   *number over time*.

Why this is within your wheelhouse: it's `pygame` (the D&D project teaches it — event loop,
drawing, mouse input are its Milestone 2), plus lists of (x, y) points, plus a little
geometry that Claude will teach when you get there. No pressure sensitivity needed, no
brushes, no undo stacks — strokes as point-lists is the whole data model. And because your
strokes become *data*, Claude can review a practice session's numbers, not just its
pictures.

## 👀 See it

Run `python3 -m src.dice` in the D&D repo (if you've reached its M1) — that self-test
pattern is exactly how each Drill Machine module will prove itself. One repo convention,
three projects.

## ✏️ Your turn

*(A design lesson — decisions and a skeleton, no features yet.)*

1. Decide the three design questions, with Claude as sounding board, and write the answers
   into a `drill-machine/DESIGN.md`:
   - **Where it lives:** a `drill-machine/` folder in this repo (simplest; recommended) or
     its own repo. **Your call #11.**
   - **The menu:** how you pick a tool at launch — keyboard number menu is plenty.
   - **The log format:** one JSON file, one entry per drill: date, tool, score(s). Sketch
     three example entries by hand — that sketch *is* the schema design.
2. Set up the skeleton, typing it yourself: a venv, `pip install pygame`, a `src/main.py`
   that opens a window, shows a text menu, and quits cleanly on `Esc`. (All of this is
   D&D-repo M0/M2 knowledge; if you haven't gotten there yet, Claude walks you through it
   here — it's ~30 lines.)
3. Run it. Window opens, menu shows, Esc quits: that's the whole "Done when."

**Hints**
- Resist every feature idea that isn't the three tools (color? brushes? saving drawings?
  → Krita). Write tempting ideas into DESIGN.md's "not doing" list — the graveyard IS the
  design.
- The window is fine at a fixed size for v1. Fullscreen is a 7.2 problem.

## ✅ Done when

`drill-machine/DESIGN.md` has the three decisions + the not-doing list, and the skeleton
window runs and quits. Tell Claude **"done with 7.1"**.

---
**Next:** Lesson 7.2 — The gesture timer: your references, on a clock.
