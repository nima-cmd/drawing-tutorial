# The Atelier — Design Document (North Star)

*Last updated: 2026-08-06. This is the reference for what this project IS. When lessons and
scope questions come up, this document wins.*

## One-line pitch

A self-paced, ledger-tracked drawing curriculum that takes crude-but-willing drawing skills to
the point where you can put a **real person's likeness** on paper, **translate it into an anime
style**, and draw a character **consistently enough to animate** — proven by one star capstone:
**Jessica Henwick, drawn as Frieren.**

## Why this exists

Three sibling projects all hit the same wall — the drawing itself:

- **The Adventurer's Table** (`dungeons-and-dragons`) needs hand-drawn tokens and portraits for
  the party and for the Work-Hub guest crew. The art rule there is firm: original, hand-drawn,
  inspired-by-never-copied. Somebody has to be able to actually draw those.
- **2D-animation-tutorial** teaches motion (timing, spacing, arcs, walk cycles) and touches
  drawing only far enough to animate simple props and a simple character. Faces, likeness,
  hands, clothing, and staying on-model across dozens of drawings are out of its scope —
  deliberately left to this project.
- **jessica-henwick-character-study** chases the same likeness in 3D (Blender sculpt). Its
  five-pass likeness method is proven; this project ports that method to 2D drawing.

This project is the missing skill layer: **learn to draw**, so those projects get their art and
future ones start from ability instead of workarounds.

## The three goals (in order)

1. **Fundamentals** — seeing accurately, constructing a head from any angle, enough body and
   hands to pose a character. Not art school; the working subset that everything else stands on.
2. **Likeness** — capture a specific real person on paper. Subjects come from the Work-Hub crew
   roster. Measured, reviewable, fixable — not "vibes."
3. **Style & animation-readiness** — translate that likeness into the *Frieren* / Ghibli-adjacent
   anime register, and draw the result consistently: model sheets, turnarounds, expression
   sheets. Output feeds the D&D game (tokens, portraits) and the 2D animation project directly.

## The star capstone

**Jessica Henwick as Frieren** (Milestone 4): a finished piece where her actual likeness —
tapered face, delicate chin, high cheekbones, the eyebrow-and-lip signature — reads through
Frieren's design language (the huge eyes, reduced nose, line economy, the understated
expression). Everything before it builds to this; everything after it repeats the trick for the
rest of the crew and makes it animation-ready.

## The cast (the Work-Hub crew)

Portrait and likeness subjects come from the Work-Hub messenger roster — the same "crew names
travel, crew images don't" philosophy as The Adventurer's Table. The roster (from Work-Hub's
`src/model/characters.js`):

| Universe | Characters |
|---|---|
| Played by Jessica Henwick | Jessika Pava, Colleen Wing, Bugs, Nymeria Sand |
| Frieren | Frieren, Fern |
| Spy x Family | Yor Forger, Anya Forger |
| Star Wars | Rey, Jyn Erso, Obi-Wan, Han Solo, Yoda, Poe Dameron, Leia Organa, Din Djarin, Grogu, Boba Fett, BB-8 |

Jessica Henwick is the standing top pick (she's on the roster four times over) — which is why
she is the likeness subject for Milestone 3 and the capstone for Milestone 4.

## The art rules (firm — same as the sibling projects)

- **Reference photos never enter the repo.** They live in `references/` which is gitignored.
  Collect them freely for study; they are copyrighted and stay local.
- **Your drawings are yours and get committed.** Practice pages, studies, portraits, capstones —
  everything you draw goes in `progress/` and is committed. That IS the record of the journey.
- **Studies vs. shipped assets.** Copying is how artists have always learned — master copies,
  style studies of *Frieren* frames, drawing from photos are all encouraged *as practice* and
  live in `progress/`. But anything that ships to another project (a D&D token, a model sheet
  for animation) must be **original work, inspired by, never copied or traced from** copyrighted
  art. Same rule The Adventurer's Table already lives by.
- **Likeness respect.** Drawings of real people (the crew actors) are personal practice — not
  for commercial use or public distribution. Same footing as the Henwick 3D study.

## Tools (all free)

- **Paper and pencil** — most fundamentals lessons start here on purpose. Cheap, honest, fast.
- **Krita 5.3** (flatpak) — the digital drawing home. Already familiar from the 2D animation
  project's Track 1; this project reuses that knowledge instead of re-teaching it.
- **OpenToonz 1.7** (flatpak) — downstream target for animation; this project only hands off
  to it (model sheets), never teaches it.
- **XP-Pen Deco Pro MW** on XFCE/X11 — pen setup, buttons, and pressure are already solved by
  `tablet-tool` and the 2D project's Track 4. This project assumes that work; it doesn't redo it.
- **The Drill Machine** (Milestone 7, optional) — a small practice app *you write yourself*
  with Claude guiding, in the `tablet-tool` tradition: a gesture timer, a line-steadiness judge,
  an ellipse judge, a practice log. Purpose-built practice tools, not a Krita replacement.

## How Claude sees your work (no screenshots needed)

- You draw; then **export a PNG** (or photograph the paper page) into the matching
  `progress/milestone-N/` folder. Claude reads image files directly and reviews the actual
  drawing against the actual reference — specific corrections ("the jaw reads too wide in the
  ¾"), the same review loop proven in the Henwick 3D study.
- Krita's `.kra` files carry a `mergedimage.png` inside (a `.kra` is a zip); Claude can read
  that too, but an exported PNG is the standard check-in artifact.
- **Claude guides, demonstrates by description and diagram, reviews, and corrects — but never
  draws for you.** The point is your hand learning, not the picture existing.

## The curriculum shape (8 milestones)

| # | Milestone | What it delivers |
|---|---|---|
| M0 | The Studio | Setup: check-in loop, reference protocol, warmup ritual, measuring kit, Krita practice canvas |
| M1 | Learning to See | Accuracy: seeing vs. symbols, negative space, sighting, value, the master copy |
| M2 | The Head | Construction: Loomis ball, turning the head, planes, each feature, hair, expression |
| M3 | Likeness | A real person on paper: the five-pass likeness method, measured portraits of Jessica Henwick + one more crew member |
| M4 | Style — Photo to Anime | The Frieren translation method. ⭐ Capstone: Jessica Henwick as Frieren. Then more of the crew |
| M5 | The Body | Proportions, mannequin figure, hands, clothing folds, one full-body styled character |
| M6 | Drawing for Animation | On-model consistency, model sheet/turnaround, expression sheet, key poses — then hand-off to the sibling projects |
| M7 | The Drill Machine *(optional, parallel)* | Your own practice app: gesture timer, line judge, ellipse judge, practice log |

Milestone order is a spine, not a cage: M7 can run alongside anything from M1 on, and daily
warmups (0.3) continue forever.

## Cross-project gates

- **Recommended before M1:** the 2D animation project's T2-01 (line control) and T2-02
  (form & volume). This project builds on them and does not repeat them.
- **M6 output feeds:** the 2D animation project's character work (T2-04 onward, and Track 3's
  capstone) and The Adventurer's Table's token/portrait art (its Milestone 3.4).
- **M3's method imports:** the five-pass likeness hierarchy from the Henwick 3D study's T2-05,
  ported from clay to pencil.

## Sources policy

Every lesson stands on the most commonly recommended, trusted material for its topic — Loomis,
Betty Edwards, Drawabox, Proko, Preston Blair, Richard Williams, the Disney 12 principles —
adapted and credited in `references.md`, never pasted. Free sources are preferred and linked.

## Deliberately out of scope (v1)

- Color theory and painting/rendering beyond flat values (the anime register is line + flat
  color; painting is a future project).
- Perspective and environments/backgrounds (parked; the 2D project's parallax lesson covers
  what animation needs short-term).
- Full anatomy (bones-and-muscles depth) — M5 teaches the working simplification only.
- Teaching Krita or OpenToonz themselves — owned by the 2D animation project.
