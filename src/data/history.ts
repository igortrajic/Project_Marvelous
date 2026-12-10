// The agency's story, as "save points" on the agency page. Facts from their site, written in my own words.

export interface SavePoint {
  year: number;
  title: string;
  text: string;
  // Optional name change shown at this save point (2019: the glitch from Creatives to Marvelous Digital)
  rename?: { from: string; to: string };
}

export const history: SavePoint[] = [
  {
    year: 1998,
    title: 'New game',
    text: 'The studio starts as Creatives, a 360° agency, with events as its first playground.',
  },
  {
    year: 2012,
    title: 'Entering the digital world',
    text: 'First websites and social campaigns, for brands like Cailler, Thomy and Nespresso.',
  },
  {
    year: 2019,
    title: 'Evolution: Marvelous Digital',
    text: 'Advertising gives way to digital and tech. Creatives becomes Marvelous Digital.',
    rename: { from: 'Creatives', to: 'Marvelous Digital' },
  },
  {
    year: 2026,
    title: 'A full party',
    text: 'Around thirty digital heroes, all based in Vevey.',
  },
];

// The year of the first save point: when the studio was founded
export const founded = history[0].year;
