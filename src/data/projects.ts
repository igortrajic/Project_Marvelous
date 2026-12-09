// The 6 projects, shown as game cartridges.
// Client names are real (from the agency's site). Tags and blurbs are PLACEHOLDERS to check with the agency.
// art: generated pixel "label art" until real screenshots exist (then set image: '/projects/<file>.webp').

export type ArtPattern = 'curtain' | 'paw' | 'mountains' | 'pulse' | 'crates' | 'waves';

export interface Project {
  id: string;
  client: string;
  tag: string;
  blurb: string;
  href: string;
  art: {
    pattern: ArtPattern;
    // bg = background, a/b/c/d = the pattern's colors
    colors: { bg: string; a: string; b: string; c: string; d: string };
  };
  image?: string;
}

export const projects: Project[] = [
  {
    id: 'lausanne-opera',
    client: 'Lausanne Opera',
    tag: 'Website · Culture',
    blurb: 'A season programme, tickets and backstage stories, as dramatic as the stage itself.',
    href: '#',
    art: {
      pattern: 'curtain',
      colors: { bg: '#2a1416', a: '#b8323a', b: '#8e2229', c: '#ffd480', d: '#5a3a22' },
    },
  },
  {
    id: 'animalia',
    client: 'Animalia',
    tag: 'Website · Animals',
    blurb: 'A friendly home for animal lovers, easy to explore on any screen.',
    href: '#',
    art: {
      pattern: 'paw',
      colors: { bg: '#203226', a: '#f1ede4', b: '#2e4a37', c: '#ffab05', d: '#2e4a37' },
    },
  },
  {
    id: 'explore-vevey',
    client: 'Explore Vevey',
    tag: 'Website · Tourism',
    blurb: 'The lake, the vineyards and the Alps, packed into one inviting guide to the region.',
    href: '#',
    art: {
      pattern: 'mountains',
      colors: { bg: '#f7c58a', a: '#4d5a7a', b: '#f1ede4', c: '#ffab05', d: '#2f5f8a' },
    },
  },
  {
    id: 'ardentis',
    client: 'Ardentis',
    tag: 'Website · Health',
    blurb: 'Clear information and easy booking, so patients find the right care quickly.',
    href: '#',
    art: {
      pattern: 'pulse',
      colors: { bg: '#10262b', a: '#5fe3c0', b: '#17383f', c: '#f1ede4', d: '#17383f' },
    },
  },
  {
    id: 'aligro',
    client: 'Aligro',
    tag: 'Web app · Retail',
    blurb: 'Thousands of products made simple to browse, compare and order.',
    href: '#',
    art: {
      pattern: 'crates',
      colors: { bg: '#2b2335', a: '#ffab05', b: '#5b4a6e', c: '#c86544', d: '#f1ede4' },
    },
  },
  {
    id: 'lavey-baths',
    client: 'Lavey Baths',
    tag: 'Website · Wellness',
    blurb: 'Warm water, calm design: a site that makes you want to book a day off.',
    href: '#',
    art: {
      pattern: 'waves',
      colors: { bg: '#1c2a3a', a: '#3f7cb0', b: '#9fd0f0', c: '#f1ede4', d: '#ffd480' },
    },
  },
];
