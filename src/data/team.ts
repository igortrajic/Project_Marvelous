// The crew, in the same order as on marvelous.digital/en/who-we-are (real names and public roles).
// crewClass groups people for the "character select" filter. Portraits are generated pixel avatars, not photos.

export type CrewClass = 'leadership' | 'projects' | 'design' | 'tech' | 'support';

export interface Member {
  name: string;
  role: string;
  crewClass: CrewClass;
  special?: 'locked' | 'secret';
  // Hand-drawn 12x12 avatar (letters in src/lib/avatar.ts and PixelAvatar.astro); otherwise generated from the name
  avatar?: string[];
}

export const crewClasses: { id: CrewClass; label: string }[] = [
  { id: 'leadership', label: 'Leadership' },
  { id: 'projects', label: 'Projects' },
  { id: 'design', label: 'Design & marketing' },
  { id: 'tech', label: 'Tech' },
  { id: 'support', label: 'Support' },
];

export const team: Member[] = [
  { name: 'Mathieu Croset', role: 'Managing Director & Partner', crewClass: 'leadership' },
  { name: 'Azizah Boo', role: 'Managing Director & Partner', crewClass: 'leadership' },
  { name: 'Dorotea Coi', role: 'Finance Director & Partner', crewClass: 'leadership' },
  { name: 'Stéphanie Di Marco', role: 'HR Executive', crewClass: 'support' },
  { name: 'Cayan Frey', role: 'Web & Apps Department Director', crewClass: 'leadership' },
  { name: 'Tim Nguyen', role: 'Game Designer & Software Engineer', crewClass: 'tech' },
  { name: 'Paul Lucas', role: 'Game Designer & Software Engineer', crewClass: 'tech' },
  { name: 'Gillian Wichert', role: 'Junior Designer', crewClass: 'design' },
  { name: 'Rackel Waser', role: 'Designer', crewClass: 'design' },
  { name: 'Mehdi Mele', role: 'Digital Project Manager', crewClass: 'projects' },
  { name: 'Joao Mendes', role: 'Technical Lead', crewClass: 'tech' },
  { name: 'Grégoire Gavin', role: 'Digital Project Coordinator', crewClass: 'projects' },
  { name: 'Vitor Pinto', role: 'Digital Project Manager', crewClass: 'projects' },
  { name: 'Léontine Parolini', role: 'Digital Marketing Strategist', crewClass: 'design' },
  { name: 'Raphael Baumann', role: 'Fullstack Developer', crewClass: 'tech' },
  { name: 'Steve Aguet', role: 'Fullstack Developer', crewClass: 'tech' },
  { name: 'Thomas Miller', role: 'Fullstack Developer', crewClass: 'tech' },
  { name: 'Gwenaël Magnenat', role: 'Fullstack Developer', crewClass: 'tech' },
  { name: 'Nicolas Loison', role: 'Junior Developer', crewClass: 'tech' },
  { name: 'David Hausmann', role: 'Product Owner', crewClass: 'projects' },
  { name: 'Jean-Léonard Kayaleh', role: 'Digital Project Manager', crewClass: 'projects' },
  // Their own joke card, kept as a locked character
  { name: 'Jean-Claude Van Damme', role: 'Loves water. Does not work for us.', crewClass: 'support', special: 'locked' },
  { name: 'Camille Husson-Stengel', role: 'Business Developer', crewClass: 'support' },
  { name: 'Ermelinda Ennas', role: 'Wellbeing Officer', crewClass: 'support' },
  { name: 'Raphaël Goulmot', role: 'Mobile Developer', crewClass: 'tech' },
  { name: 'Johnny Annicchiarico', role: 'Mobile Developer', crewClass: 'tech' },
  { name: 'Micael Pinto', role: 'Digital Project Manager', crewClass: 'projects' },
  { name: 'Stanislav Petrov', role: 'Junior Developer', crewClass: 'tech' },
  { name: 'Dmytro Soia', role: 'Junior Developer', crewClass: 'tech' },
  // Their mascot: a secret character, revealed by the Konami code
  {
    name: 'Pocket',
    role: 'Chief Happiness Officer',
    crewClass: 'support',
    special: 'secret',
    avatar: [
      '............',
      '.ff......ff.',
      '.fff....fff.',
      '.ffllllllff.',
      '..llllllll..',
      '..lellllel..',
      '..llllllll..',
      '...llnnll...',
      '...llllll...',
      '....lnnl....',
      '.....tt.....',
      '............',
    ],
  },
];

// The real crew, without the bonus characters (locked and secret)
export const crew = team.filter((m) => !m.special);
