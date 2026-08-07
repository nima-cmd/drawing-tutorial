# Lesson 0.4 — The practice canvas: your Krita template and export path

> **Milestone 0 · Lesson 4 of 4**

## 🎯 Goal
Set up a reusable Krita practice file — construction layer under clean layer, reference
alongside — and rehearse the export-to-`progress/` path once, so check-ins are frictionless
from here on.

## 🧠 New idea: construction lives on its own layer

Every constructed drawing in this course has two lives: the **scaffolding** (guide lines,
Loomis ball, measurement ticks) and the **drawing** (the lines you'd show someone). On paper
you draw scaffolding lightly and the drawing darker. In Krita you get something better —
layers:

- **`construction`** — a layer set to a light blue or light red brush color (the digital
  descendant of the animator's non-photo blue pencil). Loose, ugly, fearless.
- **`clean`** — a normal black-ink layer *above* it, where the real lines go, informed by the
  scaffolding underneath.
- **`ref`** — your reference image placed *beside* (never under!) the drawing area, on its
  own locked layer. Drawing next to a reference is study; drawing on top of one is tracing.

When you export a PNG for check-in, **keep the construction layer visible** — Claude reviews
the scaffolding as much as the finished line, because that's where likeness and proportion
problems are actually visible. (You already know Krita's layers and export from the 2D
project's Track 1 — this lesson only adds our conventions on top.)

One convention completes the studio: **file names are the check-in protocol.**
`progress/milestone-N/N.M-short-name.png` — e.g. `progress/milestone-2/2.4-eyes.png`. If a
lesson produces several pages, suffix them: `2.4-eyes-a.png`, `2.4-eyes-b.png`.

## 👀 See it

`.kra` files secretly carry a full-resolution `mergedimage.png` inside (a `.kra` is a zip in
disguise) — so even an unsaved-as-PNG file is reviewable in a pinch. But the exported PNG is
the standard: one file, one drawing, named for its lesson.

## ✏️ Your turn

1. In Krita (XFCE/X11 session for pen pressure — as established): new file, A4-ish at 300dpi
   or your 2D-project default. Build the three layers: `ref` (locked), `construction`
   (pick your blue/red — **Your call #3**), `clean`.
2. Save as `practice-template.kra` in the repo root. From now on: open it, *Save As* into the
   right `progress/` folder, work, export.
3. Test-drive it: drop any reference photo onto `ref`, and on `construction` + `clean` draw a
   simple object near you (mug, mouse, hand cream tube — 10 minutes, no pressure).
4. Export to `progress/milestone-0/0.4-canvas-test.png` and check in.

**Hints**
- Krita: `Layer ▸ Import/Export ▸ Export Layer` exists, but plain `File ▸ Export…` of the
  whole visible image is what we want — scaffolding included.
- Set the construction brush opacity ~40%: visible to review, quiet under black ink.

## ✅ Done when

`practice-template.kra` exists, `0.4-canvas-test.png` is in `progress/milestone-0/`, and
you've told Claude **"done with 0.4"**. The studio is open. 🎨

---
**Next:** Lesson 1.1 — Symbols vs. seeing: why faces from memory go wrong.
