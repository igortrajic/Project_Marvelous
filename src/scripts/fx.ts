// One full-screen Canvas 2D layer for small pixel effects:
//  - a pixel trail behind the mouse (mouse users only)
//  - coin bursts (e.g. on the "Let's chat" button)
// Nothing is created when the visitor asks for reduced motion.
// The animation loop only runs while there are particles on screen.
import { reduceMotion } from './motion';
import { onResize } from './offscreen';

const PIXEL = 6; // size of one "pixel", in CSS px
const MAX_PARTICLES = 400;

interface Particle {
  kind: 'pixel' | 'coin';
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  age: number;  // ms
  life: number; // ms
  size: number;
  color: string;
  spin: number; // coin rotation phase
}

// Colors come from the tokens, re-read when the secret palette is toggled
let AMBER = '';
let AMBER_SOFT = '';
let INK = '';
function readColors() {
  const css = getComputedStyle(document.documentElement);
  AMBER = css.getPropertyValue('--amber').trim();
  AMBER_SOFT = css.getPropertyValue('--amber-soft').trim();
  INK = css.getPropertyValue('--ink').trim();
}
readColors();
document.addEventListener('palettechange', readColors);

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
const particles: Particle[] = [];
let running = false;
let last = 0;

function setup() {
  canvas = document.createElement('canvas');
  canvas.className = 'fx-layer';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  ctx = canvas.getContext('2d');
  resize();
  onResize(resize);
}

function resize() {
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;
}

function add(p: Particle) {
  if (!ctx) return;
  if (particles.length >= MAX_PARTICLES) particles.shift();
  particles.push(p);
  if (!running) {
    running = true;
    last = performance.now();
    requestAnimationFrame(tick);
  }
}

function tick(now: number) {
  if (!ctx || !canvas) return;
  const dt = Math.min(now - last, 50);
  last = now;
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.age += dt;
    if (p.age >= p.life) {
      particles.splice(i, 1);
      continue;
    }
    p.vy += p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.spin += dt * 0.02;

    // Fade out in 3 hard steps, like old hardware
    const left = 1 - p.age / p.life;
    ctx.globalAlpha = Math.ceil(left * 3) / 3;
    if (p.kind === 'pixel') drawPixel(p);
    else drawCoin(p);
  }
  ctx.globalAlpha = 1;

  if (particles.length) requestAnimationFrame(tick);
  else running = false;
}

function drawPixel(p: Particle) {
  // Snap to the pixel grid so the trail looks like real low-res pixels
  const x = Math.round(p.x / PIXEL) * PIXEL;
  const y = Math.round(p.y / PIXEL) * PIXEL;
  ctx!.fillStyle = p.color;
  ctx!.fillRect(x, y, p.size, p.size);
}

function drawCoin(p: Particle) {
  const s = p.size;
  // Spinning = squashing the width; quantized to 4 frames like a sprite sheet
  const frame = Math.floor(p.spin) % 4;
  const w = [1, 0.6, 0.2, 0.6][frame] * s;
  const x = Math.round(p.x - w / 2);
  const y = Math.round(p.y - s / 2);
  const c = ctx!;
  const unit = s / 6;
  // Octagon-ish pixel coin: a tall bar + a wide bar
  c.fillStyle = AMBER;
  c.fillRect(x + w * 0.2, y, w * 0.6, s);
  c.fillRect(x, y + unit, w, s - unit * 2);
  // Shine and outline detail
  c.fillStyle = AMBER_SOFT;
  if (frame !== 2) c.fillRect(x + w * 0.25, y + unit, Math.max(1, w * 0.18), unit * 2);
  c.fillStyle = INK;
  if (frame === 0) c.fillRect(x + w / 2 - unit / 2, y + unit * 2, unit, s - unit * 4);
}

/** Burst of spinning pixel coins from a point on screen (viewport coordinates). */
export function coinBurst(x: number, y: number, count = 14) {
  if (!ctx) return;
  for (let i = 0; i < count; i++) {
    // A small hop up and out, then gravity makes them rain down the screen
    // (the button sits at the top, so a big upward burst would leave the screen)
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
    const speed = 0.18 + Math.random() * 0.22;
    add({
      kind: 'coin',
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 0.0012,
      age: 0,
      life: 1100 + Math.random() * 500,
      size: 12 + Math.round(Math.random()) * 6,
      color: AMBER,
      spin: Math.random() * 4,
    });
  }
}

function startTrail() {
  let px: number | null = null;
  let py: number | null = null;
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const x = e.clientX;
    const y = e.clientY;
    if (px === null || py === null) {
      px = x;
      py = y;
    }
    // Fill the gap between two mouse events so fast moves leave a continuous trail
    const dist = Math.hypot(x - px, y - py);
    const steps = Math.min(Math.floor(dist / (PIXEL * 1.5)), 12);
    for (let i = 1; i <= steps; i++) {
      add({
        kind: 'pixel',
        x: px + ((x - px) * i) / steps,
        y: py + ((y - py) * i) / steps,
        vx: 0,
        vy: -0.01,
        gravity: 0,
        age: 0,
        life: 260 + Math.random() * 220,
        size: PIXEL,
        color: Math.random() < 0.7 ? AMBER : AMBER_SOFT,
        spin: 0,
      });
    }
    px = x;
    py = y;
  });
  // Forget the last point when the mouse leaves the window or the tab loses focus,
  // so coming back elsewhere doesn't draw a line across the screen.
  // (pointerleave fires on elements, not on document, so it listens on <html>.)
  const reset = () => (px = py = null);
  document.documentElement.addEventListener('pointerleave', reset);
  window.addEventListener('blur', reset);
}

if (!reduceMotion) {
  setup();
  if (window.matchMedia('(pointer: fine)').matches) startTrail();
}
