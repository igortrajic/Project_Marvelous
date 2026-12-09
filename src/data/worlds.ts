// The page's sections, in order, as shown in the header's world label.
// id = the section's id in the page. num = world number (null for the title screen and credits).

export interface World {
  id: string;
  num: number | null;
  name: string;
}

export const worlds: World[] = [
  { id: 'top', num: null, name: 'Title screen' },
  { id: 'level-select', num: 1, name: 'Services' },
  { id: 'projects', num: 2, name: 'Projects' },
  { id: 'articles', num: 3, name: 'Articles' },
  { id: 'clients', num: 4, name: 'Clients' },
  { id: 'continue', num: 5, name: 'Contact' },
  { id: 'credits', num: null, name: 'Credits' },
];

export const worldCount = worlds.filter((w) => w.num !== null).length;
