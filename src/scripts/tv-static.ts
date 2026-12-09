// Short burst of TV static over an element (e.g. when a service "channel" changes).
// Draws random noise at low resolution with Canvas 2D, scaled up so it looks pixelated.
import { reduceMotion } from './motion';

const NOISE_WIDTH = 160; // low resolution on purpose
const active = new WeakMap<HTMLElement, HTMLCanvasElement>();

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
      data[o] = v;            // warm tint: more red/green than blue,
      data[o + 1] = v * 0.85; // so the noise matches the amber screen
      data[o + 2] = v * 0.6;
      data[o + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
    canvas.style.opacity = String(0.85 * (1 - t * t));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
