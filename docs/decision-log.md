# Decision log: Marvelous homepage redesign

## Day 1 (December 9, 2026)

**Stay close to Marvelous.** I'm redesigning *their* page, so I kept their name, their sections and their colors and fonts. I changed the experience, not the identity.

**Concept: the agency as a game studio ("Arcade Studio").** Their dark background with one glowing amber color already felt like an arcade screen. Turning the visit into a game makes the page memorable and playful, which suits a digital agency. The order of the sections stays the same, so the visitor's path doesn't change. I keep the retro style to small details, so it still looks like a premium agency and not a gaming site.

**Astro for the code.** The page is mostly content, so I wanted something light and fast, not a heavy framework.

**GSAP and Lenis for motion.** The concept depends on motion (things "switching on", letters loading, smooth scrolling). These are the most reliable tools for that.

**Hero = title screen.** The first screen should say "this is a game" right away. "Press start" is a more fun call to action than a plain button.

**Services = level select.** Going from first idea to maintenance is a real progression, so levels fit naturally. Each level shows the problem it defeats (the "boss") and what the client gets (the "loot"). That explains each service in a fun but clear way.

**Accessible from the start.** Animations can be turned off by the visitor's system setting, and everything works with a keyboard. A fun site shouldn't exclude anyone.

**Effects that stay in the background.** The pixel trail, coins and TV static are short and never block anything. They're turned off for people who ask their system for less motion, and the trail is only for mouse users. The "Let's chat" coins pop up and then rain down the screen, because the button sits at the top and coins flying upward would be gone instantly.

**Small effects now, mini-game at the end.** I'll add three small effects that fit the theme: a pixel cursor trail, a coin burst on the contact button, and TV static between levels. A secret mini-game is planned for the end, only if there's time, so it never puts the main page at risk.
