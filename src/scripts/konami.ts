// Konami code easter egg: ↑ ↑ ↓ ↓ ← → ← → B A switches to a secret phosphor-green palette.
// On touch screens (no arrow keys): tap the world label in the header 5 times quickly.
// The same code switches back. Reloading the page returns to the classic palette.
import { reduceMotion } from './motion';
import { playStatic } from './tv-static';

const CODE = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
const TAPS = 5;
const TAP_WINDOW = 2000; // ms

const root = document.documentElement;
const toast = document.querySelector<HTMLElement>('.toast');
let toastTimer = 0;

function showToast(text: string) {
  if (!toast) return;
  toast.textContent = text; // role="status": screen readers announce it
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3000);
}

function fullScreenStatic() {
  if (reduceMotion) return;
  const host = document.createElement('div');
  host.className = 'screen-static';
  host.setAttribute('aria-hidden', 'true');
  document.body.append(host);
  playStatic(host, 450);
  setTimeout(() => host.remove(), 500);
}

function togglePalette() {
  const secret = root.classList.toggle('palette-secret');
  fullScreenStatic();
  // Browser bar color follows the background
  const ink = getComputedStyle(root).getPropertyValue('--ink').trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', ink);
  document.dispatchEvent(new CustomEvent('palettechange'));
  showToast(secret ? 'Secret palette unlocked!' : 'Classic palette restored');
  // Other features listen for this event: CharacterSelect unlocks Pocket (and later, the secret mini-game)
  if (secret) document.dispatchEvent(new CustomEvent('secret:unlock'));
}

// Keyboard: keep the last 10 keys and compare them with the code
let recent: string[] = [];
document.addEventListener('keydown', (e) => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  recent = [...recent, e.key.toLowerCase()].slice(-CODE.length);
  if (recent.join() === CODE.join()) {
    recent = [];
    togglePalette();
  }
});

// Touch: 5 quick taps on the world label
let taps: number[] = [];
document.querySelector('.world')?.addEventListener('click', () => {
  const now = performance.now();
  taps = [...taps.filter((t) => now - t < TAP_WINDOW), now];
  if (taps.length >= TAPS) {
    taps = [];
    togglePalette();
  }
});
