// Each page's sections, in order, as shown in the header's world label.
// id = the section's id in the page. num = world number (null for the title screen and credits).

export interface World {
  id: string;
  num: number | null;
  name: string;
}

export const homeWorlds: World[] = [
  { id: 'top', num: null, name: 'Title screen' },
  { id: 'level-select', num: 1, name: 'Services' },
  { id: 'projects', num: 2, name: 'Projects' },
  { id: 'articles', num: 3, name: 'Articles' },
  { id: 'clients', num: 4, name: 'Clients' },
  { id: 'continue', num: 5, name: 'Contact' },
  { id: 'credits', num: null, name: 'Credits' },
];

export const agencyWorlds: World[] = [
  { id: 'top', num: null, name: 'The agency' },
  { id: 'quest', num: 1, name: 'Main quest' },
  { id: 'story', num: 2, name: 'Story mode' },
  { id: 'crew', num: 3, name: 'The crew' },
  { id: 'join', num: 4, name: 'Join us' },
  { id: 'credits', num: null, name: 'Credits' },
];
