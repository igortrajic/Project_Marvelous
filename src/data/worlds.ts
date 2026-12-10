// Each page's sections, in order, as shown in the header's world label and in each section's kicker.
// id = the section's id in the page. The world number comes from the order: reorder the list, the numbers follow.
// bookend = the title screen and credits, which get no number.
import { pad2 } from '../lib/format';

export interface World {
  id: string;
  num: number | null;
  name: string;
}

interface WorldEntry {
  id: string;
  name: string;
  bookend?: true;
}

function numbered(list: WorldEntry[]): World[] {
  let n = 0;
  return list.map(({ id, name, bookend }) => ({ id, name, num: bookend ? null : ++n }));
}

export const homeWorlds = numbered([
  { id: 'top', name: 'Title screen', bookend: true },
  { id: 'level-select', name: 'Services' },
  { id: 'projects', name: 'Projects' },
  { id: 'articles', name: 'Articles' },
  { id: 'clients', name: 'Clients' },
  { id: 'continue', name: 'Contact' },
  { id: 'credits', name: 'Credits', bookend: true },
]);

export const agencyWorlds = numbered([
  { id: 'top', name: 'The agency', bookend: true },
  { id: 'quest', name: 'Main quest' },
  { id: 'story', name: 'Story mode' },
  { id: 'crew', name: 'The crew' },
  { id: 'join', name: 'Join us' },
  { id: 'credits', name: 'Credits', bookend: true },
]);

// "World 01" for a section id, used in the section kickers so they always match the header.
// Numbered ids are unique across both pages; an unknown id stops the build instead of showing a wrong label.
export function worldLabel(id: string): string {
  const world = [...homeWorlds, ...agencyWorlds].find((w) => w.id === id && w.num !== null);
  if (!world) throw new Error(`worldLabel: no numbered world with id "${id}" in src/data/worlds.ts`);
  return `World ${pad2(world.num!)}`;
}
