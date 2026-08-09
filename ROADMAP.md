# Roadmap — what to work on, and when

*Cross-project running order for Nima's five learning repos. Set 2026-08-09.*
*Claude: read this at the start of any session and name the current focus. Nima asked to be
kept on track — if the session drifts to a project that isn't the current focus, say so.*

---

## The rule

**One project at a time, finished before the next.** Five repos are open at once; the risk
was never difficulty, it was spreading thin. A stage is done when its "done when" is true —
not when it feels done.

---

## ▶ NOW — `tablet-tool`, lessons 4.3 → 4.4

24 of 26 lessons complete. Two left: the Tkinter GUI, then per-application profiles.

- **Blocker:** `sudo apt install python3-tk` — `tkinter` is not installed and 4.3's first
  snippet fails without it.
- **Note:** 4.3 assumes one flat list of shortcuts; your `config.json` actually has *two*
  dicts (`pad_shortcuts`, `pen_shortcuts`) plus `monitor` and `pressure_curve`, which aren't
  shortcuts at all. Two labelled sections in the window; ignoring the non-shortcut keys is a
  fine v1.
- **Done when:** a window lists your real mappings from `config.json`, 4.4 is complete, and
  the branch `claude/repo-review-ln9o0f` (29 commits ahead) is merged to `main`.

---

## Then, in order

### 1. `2D-animation-tutorial` — **T2-01 and T2-02 only**

Line & shape control, then form & volume. **Do not start the whole repo** — skip Track 1
(Krita setup you've effectively done) and stop after T2-02.

*Why here:* pure mechanical hand-training, and The Atelier names these two as its on-ramp and
deliberately never repeats them.
**Done when:** T2-02's "flat and dead" fix drills are done — contour-wrapped forms, overlap
stacks, line weight.

### 2. `drawing-tutorial` — **M0 → M1** (Learning to See)

Lessons 0.2–1.5. Reference gathering, the warmup ritual, the practice canvas, then the five
seeing skills: symbols vs. seeing, negative space, sighting, value, the master copy.

**Done when:** M1 is complete — you can measure a subject by eye with a pencil and say what's
wrong with your own drawing in numbers.

### 3. `jessica-henwick-character-study` — **t2-05**, the likeness reshape ⭐

Return to the milestone you're stuck on, with the seeing skill you didn't have before.

*Why it waits until here:* **t2-05 is not a Blender problem, it's a seeing problem.** Its five
passes — skull ratio → jaw/chin → eye spacing → nose/mouth → cheekbones — are proportional
measurement against reference, which is exactly what M1 trains and what The Atelier's M3
ports to pencil. Doing it now means only the sculpt tools are unfamiliar, not the method.
That's the "one difficulty at a time" principle that repo was built on.
**Done when:** all five passes check out against the reference planes.

### 4. `drawing-tutorial` — **M2 → M4** (the main spine)

Head construction → likeness → style translation, ending in the capstone: **Jessica Henwick
as Frieren.** The longest stretch and the point of the whole thing.
**Done when:** 4.4 hangs in `progress/milestone-4/`, and the 0.1 → 4.4 before/after exists.

### 5. `drawing-tutorial` M5 → M6, then `2D-animation-tutorial` Track 3

Body and drawing-for-animation, which produce the model sheet Track 3 needs. Its T3-04 walk
cycle then unblocks henwick's t5-02 rig walk, and M6's tokens feed the D&D table.

---

## Parked — do not start these

- **`MuseScore-tutorial`** and **`first-game-frieren-rpg`** — both migrated and healthy, both
  wait. Frieren RPG is 15/30 and will still be there.
- **Grimoire backfills** in the four repos with stubs. A chapter gets written when a lesson is
  *finished*, capturing the questions actually asked. A stub is the correct state mid-flight.
- **`CLAUDE.md`** is missing in four repos — write one the next time work happens *in that
  repo*, not as a batch.
- **COSMIC for drawing.** Settled by mechanism 2026-08-09; don't reopen without upstream news.

---

## Progress

| Stage | Repo | State |
|---|---|---|
| ▶ Now | tablet-tool 4.3–4.4 | 24/26 |
| 1 | 2D-animation T2-01→02 | 0/16 |
| 2 | drawing-tutorial M0→M1 | 1/42 |
| 3 | henwick t2-05 | 5/20 |
| 4 | drawing-tutorial M2→M4 | — |
| 5 | drawing M5→M6, 2D Track 3 | — |
