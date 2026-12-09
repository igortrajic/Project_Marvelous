# Contract (v1)

Owned by me: only I edit it. Agents read it, never change it.

## 1. What it is
A redesign of the Marvelous agency homepage, made as an exercise they gave me.
The visit is presented as an arcade game ("Arcade Studio") while keeping their identity: name, colors, fonts and section order.
The goal is a homepage that is memorable and playful, but still clear and professional for a potential client looking for an agency.
Main flow: title screen → services → projects → articles → clients → call to action → contact.

## 2. In v1
- Header: navigation, language switch (visual only), "Let's chat" button, pause menu on mobile.
- Hero (title screen): headline, "Press start", scoreboard.
- Services (level select): 6 levels with boss and loot.
- Projects (cartridges): 6 projects.
- Articles (patch notes): 4 articles.
- Clients (hall of fame): logo strip.
- Continue screen: final call to action.
- Credits: footer.
- Effects: pixel cursor trail, coin burst on "Let's chat", TV static between service levels.
- Works on mobile and desktop, with the keyboard, without JavaScript, and with reduced motion.
- A short decision log for each day (`docs/decision-log.md`).

## 3. Not in v1
- Secret mini-game (see `docs/ideas/secret-level.md`): only if time is left at the end.
- Other pages (project details, blog, contact form).
- Real French translation.

## 4. Technical decisions
- Astro 7, static site: the page is mostly content, so it stays light and fast.
- GSAP + Lenis for motion, plain Canvas 2D for small effects.
- The agency's fonts (DM Serif Display, DM Sans), self-hosted.
- Hosting: not decided (the build output is plain static files).
