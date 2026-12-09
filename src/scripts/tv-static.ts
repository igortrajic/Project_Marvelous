// Short burst of TV static over an element (e.g. when a service "channel" changes).
// Draws random noise at low resolution with Canvas 2D, scaled up so it looks pixelated.
import { reduceMotion } from './motion';

const NOISE_WIDTH = 160; // low resolution on purpose
const active = new WeakMap<HTMLElement, HTMLCanvasElement>();

// Half grey, half the palette's main color (--amber): warm on the classic palette, green on the secret one
function paletteTint(): [number, number, number] {
  const hex = getComputedStyle(document.documentElement).getPropertyValue('--amber').trim().replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(hex)) return [1, 0.85, 0.6];
  return [0, 2, 4].map((i) => 0.5 + parseInt(hex.slice(i, i + 2), 16) / 510) as [number, number, number];
}

export function playStatic(host: HTMLElement, duration = 280) {
  if (reduceMotion || !host.clientWidth) return;

  active.get(host)?.remove();
  const canvas = document.createElement('canvas');
  canvas.className = 'tv-static';
  canvas.setAttribute('aria-hidden', 'true');
  const w = NOISE_WIDTH;
  const h = Math.max(1, Math.round((w * host.clientHeight) / host.clientWidth));
  canvas.width = w;
  canvas.height = h;
  host.append(canvas);
  active.set(host, canvas);

  const tint = paletteTint();
  const ctx = canvas.getContext('2d')!;
  const image = ctx.createImageData(w, h);
  const data = image.data;
  const start = performance.now();

  function frame(now: number) {
    const t = (now - start) / duration;
    if (t >= 1 || !canvas.isConnected) {
      canvas.remove();
      return;
    }
    // A bright band rolls down the screen, like a badly tuned TV
    const band = (t * h * 1.6) % h;
    for (let i = 0; i < w * h; i++) {
      const y = (i / w) | 0;
      let v = Math.random() * 255;
      if (Math.abs(y - band) < 3) v = Math.min(255, v + 100);
      const o = i * 4;
      data[o] = v * tint[0]; // tinted so the noise matches the screen color
      data[o + 1] = v * tint[1];
      data[o + 2] = v * tint[2];
      data[o + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
    canvas.style.opacity = String(0.85 * (1 - t * t));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
