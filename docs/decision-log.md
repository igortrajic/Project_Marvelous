# Decision log: Marvelous homepage redesign

## Day 1 (December 9, 2026)

**Stay close to Marvelous.** I'm redesigning *their* page, so I kept their name, their sections and their colors and fonts. I changed the experience, not the identity.

**Concept: the agency as a game studio ("Arcade Studio").** Their dark background with one glowing amber color already felt like an arcade screen. Turning the visit into a game makes the page memorable and playful, which suits a digital agency. The order of the sections stays the same, so the visitor's path doesn't change. I keep the retro style to small details, so it still looks like a premium agency and not a gaming site.

**Astro for the code.** The page is mostly content, so I wanted something light and fast, not a heavy framework.

**GSAP and Lenis for motion.** The concept depends on motion (things "switching on", letters loading, smooth scrolling). These are the most reliable tools for that.

**Hero = title screen.** The first screen should say "this is a game" right away. "Press start" is a more fun call to action than a plain button.

**Services = level select.** Going from first idea to maintenance is a real progression, so levels fit naturally. Each level shows the problem it defeats (the "boss") and what the client gets (the "loot"). That explains each service in a fun but clear way.

**Projects = cartridges on a shelf.** Each project is a game cartridge you pick from a sideways shelf, so browsing the work feels like choosing a game. I chose a normal swipe shelf instead of a "scroll down to move sideways" effect because it's easier to use, works the same on phones, and was safer for the deadline. Each cartridge gets pixel art that hints at the client (a stage for the opera, mountains for Vevey…).

**Articles = patch notes.** In games, patch notes are where the studio says what's new, which is exactly what an agency blog does. So the latest articles print into a terminal like a changelog, each with a version number, a category and the read time. The newest one is bigger with a short summary, so the page still shows which article matters most.

**Clients = hall of fame.** In arcades, the hall of fame lists the best players, so here it lists the clients who trusted the agency. Their names scroll in two rows in opposite directions: big serif names for the well-known brands, smaller caps for the project clients. I used names as text instead of logos, so the section stays consistent with the site's style, and I added a Pause button because moving content should always be stoppable.

**Contact = "Continue?" screen.** The end of the page is the moment to ask for contact, and in games that's the "Continue?" countdown. It adds a little friendly urgency without pressure: when it reaches zero it says "Game over", then gives a free credit and starts again. The main button is "Yes, let's talk", the second is "No, back to the start", so the choice feels like part of the game.

**Footer = end credits.** A game ends with credits, so the page does too: "Thanks for playing", then the agency's real address, email, phone and socials, laid out like film credits (role on the left, name on the right). "Play again" takes you back to the top. The contact buttons don't lead anywhere yet, because I may build a dedicated contact page later, like the agency has.

**A world label and a progress bar, but no score.** The page is long, so the header shows which "world" you're in and a pixel bar fills up as you scroll, like a level map. It helps people find their way. I decided against a coin or score counter: the header is already full, and a score for scrolling means nothing to a client. A score belongs in the mini-game.

**A pixel "M" as the logo mark.** Instead of copying the agency's logo file, the header and the browser tab use a pixel "M" in their amber color. I first used "P1" (Player 1), but an "M" ties the game look back to the Marvelous brand.

**Accessible from the start.** Animations can be turned off by the visitor's system setting, and everything works with a keyboard. A fun site shouldn't exclude anyone.

**Fun, but measured.** A playful site must not be a slow one, so I tested it with Lighthouse instead of guessing, and fixed what it found: fewer fonts, smaller page structure, and animations that don't hide content from screen readers.

**Effects that stay in the background.** The pixel trail, coins and TV static are short and never block anything. They're turned off for people who ask their system for less motion, and the trail is only for mouse users. The "Let's chat" coins pop up and then rain down the screen, because the button sits at the top and coins flying upward would be gone instantly.

**Small effects now, mini-game at the end.** I'll add three small effects that fit the theme: a pixel cursor trail, a coin burst on the contact button, and TV static between levels. A secret mini-game is planned for the end, only if there's time, so it never puts the main page at risk.

**A Konami code that unlocks a secret palette.** Typing ↑↑↓↓←→←→BA (or tapping the world label 5 times on a phone) turns the site into an old green phosphor monitor, and the same code switches back. I chose a palette switch because it's a real reward for curious visitors but can't break anything: it only changes the color tokens, and it passes the same contrast checks as the main palette.

**A second page: the agency, as "the crew".** If the homepage is the game, the agency page is the making-of: their history becomes save points and their team becomes a character select. I use the team's real names and roles, because they're public and the page is about real people, but I draw pixel avatars instead of using their photos, so the style stays consistent and I don't copy their images.

**The agency page opens on a chapter card, not a second title screen.** The homepage already has the big "Press start" moment, so here I use a quieter card: the question "Who are we?" typed out letter by letter, a huge faint "1998" behind it, and a small save file (since 1998, based in Vevey, crew size). The facts come from the history and team data, so the crew number stays right when the team changes.

**The mission as a quest log that is never finished.** A mission statement on its own is easy to skip, so I show it as an open quest: a goal, four objectives and a reward. Its status stays "In progress since 1998", because an agency's mission isn't something you tick off. I wrote the text myself from what the agency says about itself, so it still has to be checked against their real wording.

**History as save points that light up as you scroll.** A timeline is the usual way to show a company's history, so I made it feel like a game: a pixel line fills as you scroll down, and each year "saves" when you reach it. Scrolling back up dims the points again, so the line always shows how far into the story you are. Without JavaScript or with reduced motion, every save point is shown lit, so nobody misses part of the story.

**The 2019 rename as a glitch.** In 2019 Creatives became Marvelous Digital, and that's the turning point of the story, so it deserves more than a sentence. When the 2019 save point lights up, the old name glitches into the new one, with TV static and torn red and amber copies, like a game switching to a new version. Screen readers get a plain sentence, and without animation it simply reads "Creatives → Marvelous Digital".

**The team as a character select, with a filter by class.** Thirty people in one block is a lot to read, so I group them by class (leadership, projects, design, tech, support), like choosing a character type in a game. The filter is made of normal buttons that say which one is pressed, and a hidden message tells screen readers how many people are shown. Without JavaScript the filter doesn't appear and the whole crew is listed, so nobody is hidden by default.

**Generated pixel avatars, in the palette's colors only.** Each avatar is built from the person's name (hair style, glasses, collar, colors), so it always looks the same without me drawing 29 by hand. They're generic characters, not portraits, and I only use the site's own colors, so I don't guess anyone's skin tone and the avatars also turn green with the secret palette.

**Two bonus characters outside the filter.** The agency's joke card (Jean-Claude Van Damme) becomes a locked character, and their mascot Pocket is a secret one that the Konami code unlocks. I keep them in a separate bonus row so the filter counts only the real crew. Without JavaScript Pocket stays hidden, because a secret that is always on screen isn't a secret.

**Joining the crew as a two-player lobby.** "Player 2 wanted" shows the crew as player one, ready, and an empty dashed slot for player two that lights up when you point at the button. I don't know which jobs are open, so I didn't invent listings: the button opens an email to the agency with a ready subject, and LinkedIn is the second option.

**CSS stays inside each page, even with two pages.** A review pointed out that inline CSS can't be cached between the homepage and the agency page. I measured it: about 7 KB and 5 KB gzipped, so a visitor who opens both pages downloads around 5 KB twice. I keep it inline because it makes the first screen appear faster, and that matters more on a homepage people land on than a few KB on the second page. If the site grows to many pages, switching back is one line in the config.

**A Content Security Policy that is strict on scripts, relaxed on style attributes.** The site is static, with no forms and no third-party scripts, so there's little to attack, but a CSP is a cheap safety net in case a script ever gets injected. Astro adds it as a meta tag with a fingerprint of every script and style block, so only those can run. I allow inline style attributes (avatar backgrounds, the level grid, the progress bar) because they can't run code, and removing all 42 would have made the layout code more fragile. I tested both pages in a real browser with the policy on: nothing is blocked. A review then caught something my test missed: Astro doesn't fingerprint the small inline script in the page head (the one that marks JavaScript as on), and it only ran because it sits above the policy tag. I now add its fingerprint myself, computed from the script's own text, and I tested the policy as a real HTTP header too, where the old version failed and the fixed one passes. Two limits: a meta tag can't stop other sites from embedding the page (that needs a header from the future hosting), and anything added later, like analytics or a map embed, has to be added to the policy.
