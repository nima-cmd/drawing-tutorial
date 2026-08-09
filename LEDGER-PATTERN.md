# The Ledger Pattern — a portable spec

*The house convention for Nima's self-study repos (`dungeons-and-dragons`, `tablet-tool`,
`2D-animation-tutorial`, `jessica-henwick-character-study`, `MuseScore-tutorial`, and whatever
comes next). This repo, **The Atelier**, is the reference implementation — copy
`ledger/index.html` from here and swap the data.*

Evolved 2026-08-07 out of a real failure: a full written review existed only in a chat session,
which meant it would vanish. The rule that fell out of it is the whole point of this document.

---

## The one principle

> **Chat evaporates. Anything worth keeping must be written to a file in the repo.**

Everything below is machinery for obeying that. Two files carry the memory, and they have
different audiences:

| File | Audience | Holds |
|---|---|---|
| `ledger/index.html` | **the user** | Progress, per-lesson reviews, their work, annotations, the Grimoire |
| `CLAUDE.md` | **the agent** | Working agreement, conventions, verified environment facts, mistakes not to repeat |

If you're unsure where something goes, ask *who needs to re-read this*.

---

## Repo layout

```
CLAUDE.md            agent context — auto-loaded, agent-facing
DESIGN.md            north star: what this project IS, scope, out-of-scope
README.md            human entry point
references.md        sources & attribution, credited per milestone
tutorial/            milestone-N-slug/lesson-N.M-slug.md
ledger/index.html    two tabs: Progress (+ per-lesson records) and Grimoire
progress/            the user's own work, committed — milestone-N/N.M-name.ext
```

## Lesson format

One idea per lesson. Same five parts every time, so the shape is never a surprise:

`🎯 Goal` · `🧠 New idea(s)` · `👀 See it` · `⌨️/✏️ Your turn` (+ Hints) · `✅ Done when`

Close every lesson with an observable criterion and *Tell Claude **"done with N.M"***. At least
one "**Your call**" craft decision per milestone — the user owns some choices outright.

## The check-in loop

1. User works the lesson, saves artifacts to `progress/milestone-N/` as `N.M-short-name.ext`.
2. User says **"done with N.M"**.
3. Agent **opens the artifact directly** (image, file, or code — no screenshots, no pasting),
   reviews it against the lesson's "Done when."
4. Agent writes the review **into the ledger**, flips statuses, bumps `now`/`updated`, and adds
   anything newly taught to the **Grimoire**.

---

## `ledger/index.html`

A single self-contained HTML file — no framework, no build, no network. Opens from disk.

- **Progress tab** renders a `const LEDGER = {…}` block. **The agent edits only that block**
  for status changes: small diffs, cheap updates. Never regenerate the whole file.
- **Lessons with a record expand in place** when clicked, showing the user's work, the agent's
  annotations layered over it behind a toggle, and the full written review.
- **Grimoire tab** — an in-world, aged-parchment reference of everything taught, chaptered to
  mirror the milestones, in the project's own vocabulary. **Update it continuously** — not just
  when a lesson introduces something, but whenever the user asks a clarifying question. It
  should capture the questions actually asked, not the curriculum as planned.
- Decorative art is **hand-drawn inline SVG only** — never copyrighted character art.
- The Grimoire keeps its own fixed parchment look (CSS vars scoped under `#tab-grimoire`),
  independent of the shell's light/dark theme.

### The unified lesson record schema

This merges both ledger generations in Nima's repos: the `LEDGER`-block/Grimoire form
(`drawing-tutorial`, `dungeons-and-dragons`, `tablet-tool`) and the track-based form with
lesson links, dates and lock states (`2D-animation-tutorial`,
`jessica-henwick-character-study`, `MuseScore-tutorial`). **Migrations must not drop the
second group's fields** — they're genuinely useful and the newer ledger lacked them.

```js
const LEDGER = {
  updated:"2026-08-07",
  now:"Lesson 0.2 — References done right",
  milestones:[{ id:"M0", title:"The Studio", goal:"…",   // or a track: id:"T2", title:"Drawing"
    lessons:[
      { id:"0.1", title:"…",
        status:"done",            // done | current | todo | parallel | locked
        lesson:"tutorial/milestone-0-the-studio/lesson-0.1-how-this-works.md",  // clickable
        note:"one line — shows while collapsed",
        started:"2026-08-06", finished:"2026-08-07",     // null until they happen
        work:{ folder:"milestone-0",                      // under progress/
               image:"0.1-before-portrait.png",           // what the user made
               overlay:"0.1-notes.svg",                   // agent annotations, optional
               caption:"how it was made" },
        review:{ date:"2026-08-07",
          caveat:"only when a result is compromised — say so loudly",
          measures:[{ what:"…", got:"…", target:"…", ok:true|false|null, note:"…" }],
          working:["at least one thing that genuinely improved"],
          fix:{ title:"…", body:"…", drill:"…" },   // exactly ONE fix, never a list
          forward:["issue → the lesson id where it gets rechecked"] }}
    ]}]
};
```

- `review` may be omitted while a lesson is in progress; `work` alone still renders.
- `parallel` = runnable alongside the main spine; `locked` = gated on something earlier.
- Adapt field names to the domain — a coding project might put test results in `measures` and
  a source path in `work.file` — but keep the **shape**: evidence, what worked, one fix, where
  it gets rechecked.
- **Don't store progress in `localStorage`.** The older ledgers keep per-step checkboxes there;
  it's invisible to the agent, lost on cache clear, and not in git. Committed data block only.

---

## Review rules (domain-independent)

- **Lead with evidence, not praise.** The measurement table comes first; commentary after.
  Every conclusion should trace to something on the page.
- **Exactly one fix.** Name the single highest-leverage correction, not a list. A list is a
  way of avoiding the judgement call.
- **Always name one thing that genuinely improved** — and only if it's true.
- **Never state the thing a diagnostic is testing, before it's produced.** Give the task and
  the motivation, never the target number. Rules get taught *in the review*, once evidence
  exists. Violating this produces a worthless baseline.
- **If a result is contaminated, record it** in `caveat` and exclude it from later
  before/after comparisons. An honest partial record beats a flattering fake one.
- **Carry issues forward explicitly**, naming the lesson id where each gets rechecked. That
  turns a review into a thread instead of a one-off.

## Annotation overlays

For visual domains, the agent writes `N.M-notes.svg` beside the artifact — **same pixel
dimensions**, transparent background. The ledger layers it over the work behind a toggle.

- **SVG, not PNG.** Plain text: diffs in git, needs no image library, never rots.
- Colour convention: **blue** = neutral reference geometry, **green** = where it should land,
  **orange** = where it actually landed.
- **Measurement marks only — never a corrected version of the user's work.** Rules, brackets,
  boxes, arrows, labels: yes. Redrawing it "properly": no. That is an answer key, it invites
  tracing, and it breaks the working agreement. *Show where and by how much; never show the
  answer.*
- **Never write into the user's native working file** (`.kra`, `.blend`, `.ora`…). Those
  formats hold proprietary binary layer data; a bad write destroys the only copy. Always a
  separate sidecar file.

## What gets committed

- **Commit:** the exported artifact the agent reviews (PNG/export), the `.svg` overlays, the
  ledger, all docs. These are the record.
- **Gitignore:** native working files (`*.kra`, `*.blend1`), editor backups, and anything
  copyrighted — reference photos live in a gitignored `references/`.
- Force-add (`git add -f`) the handful of working files genuinely worth preserving editable —
  the capstone, reusable model sheets.

## The working agreement

**The user does the work. The agent teaches, reviews, and corrects — never produces the
deliverable.** Explain the concept, describe the drill, review what they actually made.
Scaffolding and diagrams of ideas are fine; finished work, or "here's how I'd do it," is not.

Favour long-term skill over a good-looking result today.

---

## Adopting this in another repo

1. Copy `ledger/index.html`; replace the `LEDGER` block, the header text, and the Grimoire
   chapter list. Keep the CSS and the render/expand/toggle JS as-is.
2. Write `CLAUDE.md` with the working agreement, audience calibration, verified environment
   facts, and a pointer to this file.
3. Write `DESIGN.md` (north star) and `references.md` (attribution) before authoring lessons.
4. Keep `progress/` committed and `references/` gitignored.

## Migrating an existing ledger (state of Nima's repos, 2026-08-07)

Two generations exist. **Never hand-retype progress — port the data, then verify counts match
before and after.**

| Repo | Ledger | Generation | Migration |
|---|---|---|---|
| `drawing-tutorial` | `ledger/index.html` | ✅ current | reference implementation |
| `dungeons-and-dragons` | `ledger/index.html` | A — `LEDGER` + Grimoire | swap template, keep data, add `lesson:` paths |
| `tablet-tool` | `ledger/index.html` | A — `LEDGER` + Grimoire | same; 24/26 done, Grimoire already written |
| `2D-animation-tutorial` | `ledger.html` | B — `MILESTONES` + localStorage | convert schema, **write Grimoire** |
| `jessica-henwick-character-study` | `ledger.html` | B — `MILESTONES` + localStorage | convert schema, **write Grimoire** |
| `MuseScore-tutorial` | `ledger.html` | B — `MILESTONES` + localStorage | convert schema, **write Grimoire** |
| `first-game-frieren-rpg` | — | not cloned locally | clone from GitHub, then assess |

**Generation A → current** is mostly mechanical: same `LEDGER` shape, so copy the new template,
paste the existing block, add `lesson:` paths and dates. An hour each, low risk.

**Generation B → current** is two distinct jobs, and they should be separate commits:

1. **Structural** — convert `MILESTONES[{id,track,title,lesson,state,note,started,finished}]`
   into the unified schema, grouping by `track` into `milestones[]`. Every field maps across;
   `state` becomes `status` unchanged. Retire the localStorage checkboxes. **Verify:** same
   number of lessons, same done/current counts, every `lesson:` path resolves to a real file.
2. **Grimoire backfill** — the new tab is only worth having if populated. Read the lessons the
   user has actually completed and write chapters in that project's own vocabulary. This is
   real authoring work, not a port, and it's where the value is. Do it per repo, not in bulk.

Migrate **one repo per session** — each needs its lessons read to write the Grimoire, and that
doesn't fit alongside anything else.
