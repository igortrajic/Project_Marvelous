// Pixel art helper: turns a grid of cells into horizontal runs, so each run of same-colored
// cells becomes one <rect> instead of one per pixel (smaller HTML and fewer SVG nodes).
// Used by PixelAvatar (from rows of letters) and CartridgeArt (from a painter function).

export interface PixelRun<K extends string> {
  x: number;
  y: number;
  w: number;
  key: K;
}

// keyAt(x, y) gives each cell's color key; cells whose key is `empty` are left out.
export function pixelRuns<K extends string>(
  width: number,
  height: number,
  keyAt: (x: number, y: number) => K,
  empty: K,
): PixelRun<K>[] {
  const runs: PixelRun<K>[] = [];
  for (let y = 0; y < height; y++) {
    let x = 0;
    while (x < width) {
      const key = keyAt(x, y);
      let w = 1;
      while (x + w < width && keyAt(x + w, y) === key) w++;
      if (key !== empty) runs.push({ x, y, w, key });
      x += w;
    }
  }
  return runs;
}
