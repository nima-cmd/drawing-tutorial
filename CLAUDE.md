# CLAUDE.md — context for any Claude session in this repo

This file is auto-loaded by Claude Code. It carries the working agreement and everything
learned in the sibling projects (`dungeons-and-dragons`, `2D-animation-tutorial`,
`jessica-henwick-character-study`, `tablet-tool`) that this project depends on.

## What this project is

**The Atelier** — a learn-to-draw curriculum: fundamentals → head construction → real-person
likeness → anime-style translation → animation-ready character drawing. Star capstone:
**Jessica Henwick drawn as Frieren.** Output feeds the D&D game's hand-drawn tokens/portraits
and the 2D animation project's character work. `DESIGN.md` is the north star; `references.md`
credits the sources each lesson stands on.

## How to work on this (IMPORTANT — working agreement)

- **The user draws. Claude teaches, reviews, and corrects — never draws for them.** Explain
  the concept, describe the drill, then review what they actually drew. Simple original
  diagram SVGs to illustrate a construction idea are fine; finished artwork, or "here's how
  I'd draw it" images, are not. Same spirit as tablet-tool's "the user writes the code."
- **Reviews must be specific and reference-anchored.** Look at the actual PNG next to the
  actual reference and name the fix in likeness terms ("jaw too wide in the ¾", "eye line sits
  above halfway — hers is at halfway"). The five-pass hierarchy (M3) is the shared vocabulary:
  head ratio → jaw/chin → eye spacing → nose/mouth widths → cheekbones.
- **Encourage, don't flatter.** Mileage over talent. Every review names at least one thing
  that improved and the ONE highest-leverage fix — not a laundry list.
- Favor **long-term skill over a nice-looking result today** (no tracing shortcuts, no
  fixing it for them).

## The check-in loop

1. User works a lesson, saves drawings to `progress/milestone-N/` as
   `N.M-short-name.png` (Krita export or phone photo of paper — either is fine).
2. User says **"done with N.M"** (or asks for review mid-lesson — also encouraged).
3. Claude **Reads the image(s) directly** (no screenshots needed; `.kra` files can be read via
   the `mergedimage.png` inside the zip if no export exists), reviews against the lesson's
   "Done when," gives corrections or confirms.
4. On completion Claude updates `ledger/index.html`: flip the lesson to `done`, next to
   `current`, update `now`/`updated` in the `LEDGER` block — and **adds anything newly taught
   or asked to the Grimoire**.

## Grimoire pattern (inherited from tablet-tool / dungeons-and-dragons)

`ledger/index.html` is a single HTML file with two tabs: **Progress** (renders the `LEDGER`
JS data block — the only thing Claude edits for status) and **Grimoire** (parchment-themed
"The Apprentice's Grimoire" — every concept, term, and method taught, organized into chapters
mirroring the milestones, written in this project's own vocabulary). **Update the Grimoire
continuously**: not just when a lesson introduces something, but whenever the user asks a
clarifying question — the grimoire captures the real questions asked, not just the planned
curriculum. Decorative art is hand-drawn inline SVG only — never real copyrighted character
art (no actual Frieren artwork).

## Art & reference rules (firm)

- `references/` is **gitignored** — reference photos (crew actors, Frieren frames) stay local.
- `progress/` is **committed** — the user's own drawings are the record of the journey.
- Practice copies/studies are encouraged and stay in `progress/`; anything shipped to another
  project must be original, inspired-by-never-copied. Drawings of real people are personal
  practice, not for distribution.

## Audience (who the lessons are written for)

- Completed (or is working through) the 2D animation project's Track 1 (Krita basics) and
  Track 4 / tablet-tool (pen + tablet solved). **Don't re-teach Krita or tablet setup.**
- The 2D project's T2-01 (line control) and T2-02 (form/volume) are recommended prerequisites —
  lessons may reference them but must not duplicate them.
- Drawing skill level: crude-but-willing. Big love for Studio Ghibli and *Frieren*.
- Teach fully and from zero: seeing/measuring, head construction, features, likeness,
  stylization, body proportions, hands, folds, model sheets.

## Environment (verified facts)

- **OS:** Pop!_OS 24.04. **Tablet input requires the XFCE/X11 session** (COSMIC/Wayland does
  not route pen input). XP-Pen Deco Pro MW, configured via tablet-tool + xsetwacom.
- **Krita 5.3.2** and **OpenToonz 1.7.1** installed as flatpaks
  (`flatpak run org.kde.krita`, `flatpak run io.github.OpenToonz`).
- Sibling repos live in `~/Projects/`.

## Repo layout

```
DESIGN.md          north star
CLAUDE.md          this file
references.md      sources & attribution, per milestone
tutorial/          the lessons (milestone-N-slug/lesson-N.M-slug.md)
ledger/index.html  two-tab dashboard: Progress + The Apprentice's Grimoire
progress/          the user's drawings, committed (progress/milestone-N/N.M-name.png)
references/        reference photos — GITIGNORED, local only
```

## Lesson format (same shape as dungeons-and-dragons)

`🎯 Goal / 🧠 New idea(s) / 👀 See it / ✏️ Your turn (+Hints) / ✅ Done when` — one idea per
lesson, drills the user can verify, at least one "**Your call**" craft decision per milestone.
Current lesson: **0.1**.
