// Pauses an element's endless CSS animations while it is off screen (see .is-offscreen in global.css).
// Used by the Hero floor and the Clients rows, which would otherwise animate forever.
export function pauseWhenOffscreen(el: Element) {
  new IntersectionObserver(([entry]) => el.classList.toggle('is-offscreen', !entry.isIntersecting)).observe(el);
}

// Runs fn at most once per frame while the window is being resized
export function onResize(fn: () => void) {
  let queued = false;
  window.addEventListener('resize', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      fn();
    });
  });
}
