# Lesson 0.1 — How this works: the draw → check-in → grimoire loop

> **Milestone 0 · Lesson 1 of 4**

## 🎯 Goal
Understand the loop this whole project runs on — and prove it once, end to end, with the
first (deliberately bad) drawing of the course.

## 🧠 New idea: the check-in loop

Learning to draw fails in private. The classic failure mode is: draw a little, feel it's bad,
have no idea *why* it's bad, stop. What fixes it is a **review loop** — someone who looks at
the actual drawing next to the actual goal and names the one thing to change. That's Claude's
job here, and the mechanics are simple:

1. **You draw** — paper or Krita, whatever the lesson says.
2. **You save the evidence** into `progress/milestone-N/` named `N.M-short-name.png`.
   A phone photo of a paper page is completely fine (flat-ish, decent light — it doesn't
   need to be pretty, it needs to be legible).
3. **You say "done with N.M"** in a Claude session in this repo. Claude reads the image
   files directly — no screenshots, no pasting — reviews against the lesson's "Done when,"
   and either confirms or gives you a specific correction to try.
4. On completion, Claude updates the **ledger** (progress ticks up) and writes what you
   learned into the **Grimoire** — including any questions you asked along the way. The
   grimoire is built from your actual questions, not just the planned curriculum.

Two rules make the loop honest:

- **Claude never draws for you.** Explanations, diagrams of ideas, reviews, corrections — yes.
  The drawing itself — never. A picture existing was never the goal; your hand learning is.
- **Bad drawings are data, not shame.** Today's drawing is the "before" photo the whole
  project gets measured against. It is *supposed* to be bad.

## 👀 See it

Open `ledger/index.html` in your browser. Two tabs: **Progress** (this lesson should be
marked "Now") and **The Apprentice's Grimoire** (Chapter I has a few entries already — the
rules you're reading right now live there too).

## ✏️ Your turn

1. Draw the "before" portrait: **from memory, no reference**, draw a face — 10 to 15 minutes,
   paper or Krita. Any face; a specific one if you like. It will be bad. That's the point —
   at the end of Milestone 4 you'll redraw from the same prompt and put them side by side.
2. Save it as `progress/milestone-0/0.1-before-portrait.png`.
3. Underneath or on the back, jot three honest notes: what felt hardest, what you avoided
   drawing (nose? hands? even starting?), and what you'd love to be able to draw in a year.
   Add those notes to the check-in message.

**Hints**
- Don't warm up, don't reference, don't restart the page. The untouched "before" is the
  valuable part.
- If drawing a face from memory feels impossible — that feeling has a name (symbol drawing)
  and Lesson 1.1 attacks it directly. You're in the right place.

## ✅ Done when

`progress/milestone-0/0.1-before-portrait.png` exists and you've told Claude
**"done with 0.1"** with your three notes. The loop has run once.

---
**Next:** Lesson 0.2 — References done right: the folder that never gets committed.
