// Shared motion setup: GSAP + ScrollTrigger + Lenis smooth scroll.
// Everything is skipped when the visitor asks for reduced motion.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export let lenis: Lenis | null = null;

if (!reduceMotion) {
  // anchors: smooth-scroll to #links. The offset under the fixed header comes from scroll-padding-top in global.css
  lenis = new Lenis({ anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Soft amber glow that follows the mouse
  if (window.matchMedia('(pointer: fine)').matches) {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.setAttribute('aria-hidden', 'true');
    document.body.append(glow);
    const x = gsap.quickTo(glow, 'x', { duration: 0.6, ease: 'power3' });
    const y = gsap.quickTo(glow, 'y', { duration: 0.6, ease: 'power3' });
    window.addEventListener('pointermove', (e) => {
      x(e.clientX);
      y(e.clientY);
    });
  }
}

export { gsap, ScrollTrigger, SplitText };
