# The Atelier — Learning to Draw

A self-paced, ledger-tracked curriculum for learning to draw: **fundamentals → head
construction → real-person likeness → anime-style translation → animation-ready character
drawing.** Star capstone: **Jessica Henwick, drawn as Frieren.**

Built in the same tradition as its sibling projects — the D&D tutorial app
(`dungeons-and-dragons`), the `2D-animation-tutorial`, and the
`jessica-henwick-character-study` — and it feeds them: hand-drawn tokens and portraits for the
D&D table, on-model character sheets for the animation desk.

## The three parts of this repo

| Folder | What it is |
|---|---|
| [`tutorial/`](tutorial/README.md) | The lessons. Bite-sized, one idea each. Start here. |
| [`ledger/index.html`](ledger/index.html) | Two tabs: your **Progress** dashboard, and **The Apprentice's Grimoire** — everything taught so far, kept like a spellbook. |
| `progress/` | Your drawings, one folder per milestone. Committed — this is the record of the journey. |

(`references/` also exists for reference photos — it is gitignored and stays local. See
[references/README.md](references/README.md).)

## How to use it

1. **Open the ledger** (`ledger/index.html`) in your browser to see where you are.
2. **Open the current lesson** and do the drills — paper or Krita, the lesson says which.
3. **Save your work** into `progress/milestone-N/` as `N.M-short-name.png`
   (Krita export, or a phone photo of the paper page).
4. **Tell Claude "done with N.M"** — Claude looks at the actual drawings, reviews them against
   the lesson's "Done when," gives specific corrections, updates the ledger, and writes what
   you learned into the Grimoire.

No screenshots, no ceremony: Claude reads your exported PNGs directly.

## The rules of the atelier

- **You draw. Claude teaches, reviews, corrects — never draws for you.**
- **Reference photos never enter the repo.** Your drawings always do.
- **Mileage over talent.** The warmup ritual (Lesson 0.3) runs for the life of the project.
- **Half your drawing time is for fun.** Lessons are the other half. (Drawabox's 50% rule —
  it's in the curriculum on purpose.)

## The map

| # | Milestone | Delivers |
|---|---|---|
| M0 | The Studio | The check-in loop, reference protocol, warmup ritual, practice canvas |
| M1 | Learning to See | Accuracy: seeing past symbols, negative space, sighting, value, the master copy |
| M2 | The Head | The Loomis head from any angle, planes, every feature, hair, expression |
| M3 | Likeness | A real person on paper — the five-pass method, portraits of Jessica Henwick |
| M4 | Style — Photo to Anime | The Frieren translation. ⭐ **Capstone: Jessica Henwick as Frieren** |
| M5 | The Body | Proportions, the mannequin, hands, folds, a full styled character |
| M6 | Drawing for Animation | On-model consistency, model sheets, expressions, key poses — hand-off 🎓 |
| M7 | The Drill Machine *(optional)* | A practice app you write yourself: gesture timer, line judge, ellipse judge |

Sources every lesson stands on are credited in [references.md](references.md).
