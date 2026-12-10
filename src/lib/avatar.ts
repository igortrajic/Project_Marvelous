// Pixel avatars generated from a name, at build time. The same name always gives the same avatar.
// They are generic little characters, not portraits: no attempt to look like the real person.
// Output: 12 rows of 12 characters, one letter per pixel:
//   '.' empty, 'h' hair, 's' skin, 'e' eyes, 'g' glasses, 'm' mouth, 'b' shirt, 'c' collar
// Colors are chosen in PixelAvatar.astro from the palette tokens, so the secret palette follows.

// FNV-1a hash: turns the name into a number
function hash(text: string): number {
  let h = 2166136261;
  for (const ch of text) {
    h ^= ch.codePointAt(0)!;
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// mulberry32: small seeded random generator, so results repeat for the same name
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FACE = [
  '............',
  '............',
  '............',
  '...ssssss...',
  '..ssssssss..',
  '..sesssses..',
  '..ssssssss..',
  '..ssssssss..',
  '...ssssss...',
  '....ssss....',
  '.bbbbbbbbbb.',
  'bbbbbbbbbbbb',
];

// Hair styles: drawn over the face, '.' leaves what's under it
const HAIR = {
  short: [
    '............',
    '...hhhhhh...',
    '..hhhhhhhh..',
    '..hhhhhhhh..',
    '..h......h..',
  ],
  long: [
    '............',
    '...hhhhhh...',
    '..hhhhhhhh..',
    '.hhhhhhhhhh.',
    '.hh......hh.',
    '.h........h.',
    '.h........h.',
    '.h........h.',
    '.hh......hh.',
  ],
  spiky: [
    '..h.h..h.h..',
    '..hhhhhhhh..',
    '..hhhhhhhh..',
    '..hhhhhhhh..',
  ],
  bun: [
    '....hhhh....',
    '...hhhhhh...',
    '..hhhhhhhh..',
    '..hhhhhhhh..',
    '..h......h..',
  ],
  buzz: [
    '............',
    '............',
    '...hhhhhh...',
    '..hhhhhhhh..',
  ],
  cap: [
    '............',
    '...hhhhhh...',
    '..hhhhhhhh..',
    '..hhhhhhhhhh',
  ],
};

const MOUTHS = ['....mmmm....', '.....mm.....', '...m....m...\n....mmmm....'];

export type HairStyle = keyof typeof HAIR;

export interface Avatar {
  rows: string[];
  hairTone: number;  // index into the hair colors
  shirtTone: number; // index into the shirt colors
  bgTone: number;    // index into the background tints
}

// Writes a pattern over the grid, starting at row y
function overlay(grid: string[][], pattern: string[], y = 0) {
  pattern.forEach((row, dy) =>
    [...row].forEach((c, x) => {
      if (c !== '.' && grid[y + dy]) grid[y + dy][x] = c;
    }),
  );
}

export function avatarFor(name: string): Avatar {
  const rand = random(hash(name));
  const pick = <T>(list: readonly T[]) => list[Math.floor(rand() * list.length)];

  const grid = FACE.map((row) => [...row]);
  const styles = Object.keys(HAIR) as HairStyle[];
  overlay(grid, HAIR[pick(styles)]);

  const mouth = pick(MOUTHS).split('\n');
  overlay(grid, mouth, mouth.length === 2 ? 6 : 7);

  // Glasses for about one in three
  if (rand() < 0.33) overlay(grid, ['..geggggeg..'], 5);
  // Collar for about half
  if (rand() < 0.5) overlay(grid, ['.....cc.....'], 10);

  return {
    rows: grid.map((r) => r.join('')),
    hairTone: Math.floor(rand() * 4),
    shirtTone: Math.floor(rand() * 4),
    bgTone: Math.floor(rand() * 3),
  };
}
