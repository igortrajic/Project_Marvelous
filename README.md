# Marvelous · Arcade Studio redesign

Redesign exercise (homepage and agency page) built with Astro, GSAP (ScrollTrigger + SplitText) and Lenis.

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # type check
npm run build    # static site in dist/
```

- Colors, fonts and spacing: `src/styles/tokens.css`
- Sections: `src/components/` (one file per section)
- Shared motion setup (smooth scroll, cursor glow): `src/scripts/motion.ts`

Scoreboard numbers in `src/components/Hero.astro` are placeholders.

## Docs

- **Full documentation (what I built and why): `docs/documentation.md`**
- What v1 is: `docs/contract.md`
- Decisions and why: `docs/decision-log.md`
- Glossary (Level, Boss, Loot…): `CONTEXT.md`
- Parked ideas: `docs/ideas/`
- For the AI agent: `CLAUDE.md`
