# Marvelous · Arcade Studio redesign

Homepage redesign exercise for the agency Marvelous, built as a static site with Astro 7, GSAP (ScrollTrigger, SplitText) and Lenis.
Solo project, 2-day deadline.

- What v1 is: `docs/contract.md` (human-owned: read it, don't edit it).
- Words (Level, Boss, Loot…): `CONTEXT.md`.
- Parked ideas, not to build: `docs/ideas/`.
- Decision log: `docs/decision-log.md`. Add a short entry after each choice or finished stage: one bold choice + 1–3 sentences of reasoning, first person, about the thinking, not the code.

## Commands

```bash
npm install
npm run dev     # http://localhost:4321
npm run check   # type check (astro check)
npm run build   # check + build must pass before "done" (CI runs the same)
```

## Where things live

| To change… | Go to |
|---|---|
| Colors, fonts, spacing | `src/styles/tokens.css` |
| Global styles (scanlines, focus, `.hud`) | `src/styles/global.css` |
| A section | `src/components/<Section>.astro` |
| Section content (texts, lists) | `src/data/` |
| Section order | `src/pages/index.astro` |
| Smooth scroll, cursor glow, reduced motion | `src/scripts/motion.ts` |
| CI | `.github/workflows/ci.yml` |

## Code rules

- Content goes in `src/data/`, not hard-coded in components, when a section has a list.
- Use the tokens (`var(--amber)`), never raw brand colors in components. For transparency use `color-mix(in srgb, var(--amber) 30%, transparent)`, so a palette change follows. Pure black/white for shadows, highlights and masks is fine.
- Every animation checks `reduceMotion` from `src/scripts/motion.ts`. The page must work without JavaScript and with the keyboard.
- Check current docs before using a library API.

## Working with me

- One step at a time: do it, explain it shortly, wait for my OK. When a task is done, stop.
- Answers: max 50 lines, no filler.
- Commit or push only when I ask. Commits go straight to `main` (solo project).
- Commit messages: `<type>: <what changed>` (feat, fix, docs, chore). Never add `Co-Authored-By` AI trailers or "Generated with" lines.
