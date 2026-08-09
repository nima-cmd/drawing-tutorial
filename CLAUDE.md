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

## XFCE session bootstrap (root cause found 2026-08-09 — do not re-diagnose)

`cosmic-greeter` launches XFCE by running **`startxfce4` directly**, which execs
`~/.config/xfce4/xinitrc` and **never goes through `/etc/X11/Xsession`**. The entire
`Xsession.d` chain is therefore skipped — including `20dbus_xdg-runtime` (which normally sets
`DBUS_SESSION_BUS_ADDRESS`) and `~/.xsessionrc` (which already contained a fix that was never
being sourced).

Symptom: `DBUS_SESSION_BUS_ADDRESS="disabled:"` across the whole XFCE session → the keyring is
unreachable (sign-ins don't persist), and anything expecting a session bus misbehaves.
`light-locker` core-dumped repeatedly from this ("session_id is not set", then a trap in
libglib). It also explains the wall of D-Bus errors from launching `claude-desktop` bare.

The same bypass has a second consequence: **`graphical-session.target` is never reached**, so
`xdg-desktop-autostart.target` (dependency-only, refuses manual start) never activates and the
`~/.config/autostart` entries — including tablet-setup and tablet-tool — silently never run.

**Fix in place:** `~/.config/xfce4/xinitrc` (1) repairs the bus address if it's empty or
`disabled:`, (2) pushes it into `systemd --user` and the D-Bus activation environment,
(3) backgrounds `~/.local/bin/tablet-session-start.sh`, then (4) `exec`s the stock
`/etc/xdg/xfce4/xinitrc`. Delete that file to undo everything.

`tablet-session-start.sh` waits for the pen, runs `tablet-setup.sh`, applies the monitor
mapping and pressure curve via **tablet-tool's own `map_pen.py` / `pressure.py` and
`src/config.json`**, then starts `detect.py` for the express keys. Use that script — don't
hand-roll `xsetwacom`/`xinput` calls; tablet-tool is the tool for this.

## The tablet's mouse mode (why "cursor OR pressure" was never a compositor problem)

The XP-Pen driver's **mouse mode physically re-enumerates the tablet**: with it ON the device
appears only as `UGTABLET Deco Pro MW Mouse` with **no pressure axis at all** — the `Pen`
device disappears. So "cursor or pressure, never both" under COSMIC is not the compositor
choosing; in mouse mode there is no pressure to route. **Drawing needs mouse mode OFF.** If the
pen device is missing, unplug/replug the dongle or toggle mouse mode off in the driver UI.

## Session hygiene (XFCE drawing sessions)

Two leftovers autostart in **both** sessions and only make sense in XFCE — they should be
session-gated: `~/.local/bin/tablet-setup.sh` (xrandr with NVIDIA X11 output names + the
`xsetwacom` pad setup; fails on every COSMIC boot) and `tablet-tool/src/detect.py` (reads the
pad, fires `xdotool` — a no-op under Wayland). Neither breaks anything; both are noise.

## Keeping Nima on track (he asked for this, 2026-08-09)

**`ROADMAP.md` is the cross-project running order.** Read it at the start of a session and
**say what the current focus is.** Nima has five learning repos open and asked to be kept
focused and told which project to work on when — so:

- If a session drifts to a repo that isn't the current focus, **name it out loud** rather than
  quietly following along. Not a lecture; one line is enough.
- A stage is finished when its "done when" is true, not when it feels done. Say so plainly.
- When a stage completes, move the ▶ NOW marker in `ROADMAP.md` and update its table.
- The parked list is parked on purpose. Don't volunteer that work.

## The reusable pattern

The ledger/review/overlay workflow is written up portably in **`LEDGER-PATTERN.md`** — this
repo is its reference implementation, and the other tutorial repos are meant to adopt it.
When the workflow changes here, update that file too.

## Where things live (the division Nima asked for, 2026-08-07)

- **`ledger/index.html` = Nima's record.** Everything he should be able to re-read — reviews,
  measurements, his drawing, the annotations — lives in the `LEDGER` block and renders when he
  clicks a lesson. **Chat evaporates; the ledger is the memory.** Never leave a review only in
  conversation.
- **`CLAUDE.md` = Claude's record.** Working agreement, conventions, hard-won facts, mistakes
  not to repeat. Things *Claude* must carry between sessions.
- **No separate review `.md` files** — they duplicate the ledger and drift. Tried on 0.1,
  removed.

## Writing a review (the per-lesson record)

Add `work` and `review` to that lesson's object in the `LEDGER` block. Rendering is automatic;
`review` may be omitted while a lesson is still in progress.

```js
{ id:"0.1", title:"…", status:"done",
  note:"one line — shows collapsed",
  work:{ folder:"milestone-0", image:"0.1-before-portrait.png",
         overlay:"0.1-notes.svg", caption:"how it was drawn" },
  review:{ date:"2026-08-07",
    caveat:"optional — only when a result is compromised",
    measures:[{ what:"…", got:"…", target:"…", ok:true|false|null, note:"…" }],
    working:["at least one thing that genuinely improved — HTML allowed"],
    fix:{ title:"…", body:"…", drill:"…" },     // exactly ONE fix, never a list
    forward:["issue → the lesson id where it gets rechecked"] }}
```

Then bump `now` / `updated`, flip statuses, and add anything newly taught to the **Grimoire**.

## Annotation overlays (`N.M-notes.svg`)

Written by Claude next to the drawing, same pixel dimensions as the image, transparent
background; the ledger layers it over the drawing behind a toggle, and Krita imports it via
`Layer ▸ Import/Export ▸ Import Layer…`. **SVG, not PNG** — plain text, so it diffs in git and
needs no image library (this box has no Pillow/ImageMagick).

- Convention: **blue** = neutral reference geometry, **green** = where it should land,
  **orange** = where it actually landed.
- **Only measurement marks — never drawn features or "the correct stroke."** Rules, boxes,
  brackets, arrows, labels: yes. An inked jawline showing how it should look: no — that is an
  answer key, it invites tracing, and it breaks the working agreement. *Show where and by how
  much; never show the answer.*
- **Never write into the user's `.kra`.** Layer data is Krita's tiled LZF format, not PNG;
  editing it risks destroying the only copy of their work. Separate overlay file, always.

## Reviews & baselines (learned the hard way, 0.1)

- **Never state the measurement a diagnostic drawing is testing, before it's drawn.** In 0.1
  Claude said "eyes sit at the halfway line" while teaching, then praised the user for putting
  them at halfway — a worthless result, and the user caught it. For any baseline/diagnostic
  drawing, give the *task* and the *motivation*, never the target number. Rules are taught
  **in the review**, after the evidence exists.
- **If a result is contaminated, say so** in the review's `caveat` field and exclude it from
  later before/after comparisons. An honest partial baseline beats a flattering fake one.
- **Lead with measurements, not praise** (Nima's call): the table first, commentary after.
  Every conclusion should trace to a number that's on the page.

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

- **OS:** Pop!_OS 24.04, NVIDIA RTX 3070. Two sessions at the greeter: **COSMIC (Wayland)**
  and **XFCE (X11)**.
- **DRAW IN XFCE/X11. The pen cannot draw in COSMIC.** (Settled empirically 2026-08-07 after
  a wrong call earlier the same day — read this whole entry before revisiting it.)
- **Why the tablet fails in COSMIC — and the trap to avoid.** COSMIC *looks* like it supports
  the tablet and does not:
  - `cosmic-comp` advertises `zwp_tablet_manager_v2` (+ pad/ring/strip/dial), and XWayland
    duly creates `xwayland-tablet stylus/eraser/cursor` proxies carrying **Abs Pressure
    (0–65535)** and **Abs Tilt X/Y**. **This proves nothing.** Those objects appear when a
    tablet is *advertised*, not when events are *delivered*.
  - Measured reality, single self-validating 45s window (counts pen events and cursor
    movement together, so an idle pen can't fake a pass): **36,859 pen events, 8,210
    pressure samples, cursor moved 0 times**, while `cosmic-comp` held
    `/dev/input/event4` open throughout. Hardware perfect, compositor inert.
  - Test hygiene that mattered: an earlier run showed "0 cursor movement" only because the
    user had stepped away. **Always measure input and output in the same window** — a null
    result is meaningless unless you can prove the input was live.
  - Upstream confirms it: [cosmic-comp#313](https://github.com/pop-os/cosmic-comp/issues/313)
    (drawing-tablet support, open and unimplemented since Feb 2024) and
    [cosmic-epoch#2826](https://github.com/pop-os/cosmic-epoch/issues/2826). A tablet UI is
    targeted at **COSMIC epoch 2**. OpenTabletDriver's absolute mode can recover cursor
    movement but **still loses pressure**, so it does not help us.
  - **Never re-derive "COSMIC supports tablets" from protocol strings or `xinput` output.**
    The only valid test is: move the pen and see whether the cursor moves.
- **XFCE/X11 is fully working** and stays the drawing session: `xsetwacom`, the pressure
  curve, pen→monitor mapping, and the pad's 8 express keys all function there.
  (`xsetwacom` refuses to run under Wayland at all.)
- **Displays:** 2 active — DP-3 2560×1440 at +0+0 and DP-1 3440×1440 at +2560+0 (6000×1440
  desktop) under COSMIC. Under XFCE/X11 the same outputs use NVIDIA names (`DP-4`, `DP-0`).
- **The shortcut path that works here (verified 2026-08-07, no root needed):** read the pad
  with `evdev` (`UGTABLET Deco Pro MW Pad`, `/dev/input/event24`, 8 keys + `EV_REL` dial) and
  send keystrokes through a **`uinput` virtual keyboard** — `/dev/uinput` is `crw-rw-rw-`, and
  a `python-evdev` `UInput` device registers with the kernel as `Handlers=kbd`, which is what
  libinput/cosmic-comp enumerate. **Do NOT use `xdotool`** (X11-only). This replaces
  tablet-tool's original xdotool design and works in *both* sessions.
- **Freezes:** the freeze is the **Claude Desktop Electron app** + NVIDIA, not a session
  problem — already worked around in `~/bin/claude-launch.sh` (ANGLE/SwiftShader). The
  `claude` **CLI has no Electron and no freeze risk**; prefer it for drawing sessions.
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
**The ledger's `now` field is the authority on which lesson is current — read it, don't
trust a number written here.** (0.1 is done; 0.2 is current as of 2026-08-07.)

## Parked — pick these up when relevant, none are blocking

- **Grimoire chapters** are stubs in `jessica-henwick-character-study`, `2D-animation-tutorial`,
  `MuseScore-tutorial` and `first-game-frieren-rpg`. **Don't batch-backfill them** — a chapter
  gets written when a lesson is finished, capturing the questions actually asked. That's the
  design; a stub is the correct state mid-flight.
- **`CLAUDE.md` is missing** in those same four repos. Worth writing the next time work happens
  in one of them — ~15 minutes each, using `LEDGER-PATTERN.md`'s adoption checklist.
- **`tablet-tool` is on branch `claude/repo-review-ln9o0f`**, ~29 commits ahead of `main`,
  carrying lessons 4.1–4.2. Needs merging at some point. It's on lesson 4.3 (a Tkinter GUI) and
  **`python3-tk` is not installed** — `sudo apt install python3-tk` is the blocker there.
- ~~COSMIC tablet retest~~ — **done 2026-08-09, and COSMIC is definitively out for drawing.**
  Tested with the full documented stack running (XP-Pen vendor driver started, Krita confirmed
  x11-socket-only i.e. XWayland): pen mode gave 14,368 events and 3,294 pressure samples to the
  kernel while the cursor moved **0** times, and Krita produced no stroke at all. With mouse
  mode ON the cursor works but the pressure axis ceases to exist (see above). Both halves are
  now explained by mechanism, not inference. **Drawing happens in XFCE.** Don't reopen this
  without new upstream news ([cosmic-comp#313](https://github.com/pop-os/cosmic-comp/issues/313)
  is still open).
