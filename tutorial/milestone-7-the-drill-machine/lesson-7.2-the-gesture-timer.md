# Lesson 7.2 — The gesture timer: your references, on a clock

> **Milestone 7 · Lesson 2 of 4**

## 🎯 Goal
Build the gesture timer: scan a reference folder, show images one at a time with a visible
countdown, advance automatically — the tool 5.2's timed sessions will run on.

## 🧠 New idea(s): a slideshow is a list, an index, and a clock

Three small pieces of programming, each honest on its own:

- **Finding the images:** Python's `pathlib` lists a folder; filter by suffix
  (`.jpg`, `.jpeg`, `.png`), `random.shuffle` the list. Point it at
  `references/` subfolders — the gitignored library finally pays double.
- **Showing an image:** `pygame.image.load()` gives a surface; scale it to fit the window
  (compare aspect ratios: scale by width or by height, whichever fits — a classic small
  algorithm worth deriving yourself on paper first).
- **The countdown:** you already know the frame clock (D&D M2 / the game loop). A countdown
  is just *remaining = end_time − now*, drawn as text each frame; when it hits zero,
  `index += 1`. Round length and folder come from the menu (or a tiny config dict — config
  vs. code is a `tablet-tool` lesson paying rent).

Design touches that make it a *practice* tool rather than a slideshow: a 3-second "get
ready" gap between images; a big low-contrast timer (you glance, not read); a session
summary at the end (n images × t seconds) that appends to the practice log (7.4 will formalize
the log — for now, print it).

## 👀 See it

quickposes.com's timed mode (link in `references.md`) is the UX you're rebuilding — note
how little chrome it has: image, seconds, next. That's the entire spec.

## ✏️ Your turn

1. Build it as its own module (`src/gesture_timer.py`) with a `run(screen, folder,
   seconds)` entry point the menu calls — and a self-test block that runs it standalone.
2. Type every line yourself; ask Claude *before* googling — deriving the scale-to-fit math
   with a hint beats pasting it.
3. Wire it into the 7.1 menu: choose folder (hardcode two or three favorites first —
   `references/crew/` and a poses folder), choose 30/60/120s, go. `Esc` ends a session
   early but still prints the summary.
4. **Use it for real:** one genuine 10-minute gesture session (8×60s + settling), drawings
   on paper as ever — photograph the page to `progress/milestone-7/7.2-first-session.png`.
   The screenshot of the tool itself: `7.2-timer.png`.

**Hints**
- `pygame.transform.smoothscale` over `scale` for photos.
- Load the *next* image during the get-ready gap, not when the timer expires — the
  no-stutter version is a one-line reorder and a good taste of why real apps preload.

## ✅ Done when

A real session ran start to finish on your own references, summary printed, page drawn.
Tell Claude **"done with 7.2"**.

---
**Next:** Lesson 7.3 — The line judge: your stroke as data.
