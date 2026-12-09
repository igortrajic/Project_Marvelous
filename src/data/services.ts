// The 6 services, written as game levels.
// icon: 12x12 pixel art. '#' = main color, 'o' = soft highlight, '.' = empty.
// video: optional path to a short looping clip (e.g. '/videos/design.mp4' in public/).

export interface Service {
  id: string;
  title: string;
  blurb: string;
  boss: string;   // the problem this level defeats
  loot: string[]; // what the client gets
  icon: string[];
  video?: string;
}

export const services: Service[] = [
  {
    id: 'needs-definition',
    title: 'Needs definition',
    blurb:
      'Every quest starts in the briefing room. We listen, ask the awkward questions and turn a fuzzy idea into clear goals, users and scope.',
    boss: 'Fuzzy goals',
    loot: ['Kick-off workshop', 'User research', 'Functional specs'],
    icon: [
      '..####......',
      '.#....#.....',
      '#..oo..#....',
      '#.o....#....',
      '#......#....',
      '#......#....',
      '.#....#.....',
      '..####.#....',
      '.......##...',
      '........##..',
      '.........##.',
      '..........##',
    ],
  },
  {
    id: 'planning',
    title: 'Planning',
    blurb:
      'We draw the map before we move: priorities, budget and milestones. You always know which level comes next and when it ships.',
    boss: 'Scope creep',
    loot: ['Roadmap', 'Budget & timeline', 'Sprint plan'],
    icon: [
      '..#.........',
      '..####......',
      '..######....',
      '..########..',
      '..######....',
      '..####......',
      '..#.........',
      '..#.........',
      '..#....o.o..',
      '..#.o.......',
      '..#.........',
      '#####.......',
    ],
  },
  {
    id: 'design',
    title: 'Design',
    blurb:
      'Interfaces that feel as good as they look. We sketch, design and prototype until every screen earns its place.',
    boss: 'Bland interfaces',
    loot: ['Wireframes', 'UI design', 'Interactive prototype'],
    icon: [
      '..........#.',
      '.........###',
      '........###.',
      '.......###..',
      '......###...',
      '.....###....',
      '....###.....',
      '...###......',
      '..###.......',
      '.#o#........',
      '#oo.........',
      '#...........',
    ],
  },
  {
    id: 'development',
    title: 'Web & Apps Development',
    blurb:
      'Websites, web apps and mobile apps, built clean, fast and secure, and connected to the tools you already use.',
    boss: 'Spaghetti code',
    loot: ['Websites', 'Web & mobile apps', 'CMS & integrations'],
    icon: [
      '............',
      '.......#....',
      '.......#....',
      '..#...#..#..',
      '.#....#...#.',
      '#....#.....#',
      '.#...#....#.',
      '..#.#....#..',
      '....#.......',
      '...#........',
      '...#........',
      '............',
    ],
  },
  {
    id: 'content',
    title: 'Content writing',
    blurb:
      'Words are game mechanics too. We write clear, findable content in French and English that sounds like you.',
    boss: 'The blank page',
    loot: ['Copywriting', 'SEO content', 'FR / EN versions'],
    icon: [
      '############',
      '#..........#',
      '#.oooooooo.#',
      '#..........#',
      '#.oooooo...#',
      '#..........#',
      '#.oooo.....#',
      '#..........#',
      '############',
      '..##........',
      '.#..........',
      '............',
    ],
  },
  {
    id: 'maintenance',
    title: 'Maintenance & support',
    blurb:
      'Launch day is not the end credits. We host, update, secure and improve your product so it keeps running at full health.',
    boss: 'Downtime',
    loot: ['Hosting', 'Updates & security', 'Support'],
    icon: [
      '.....##.....',
      '...######...',
      '############',
      '#..........#',
      '#........o.#',
      '#.......o..#',
      '#.o....o...#',
      '.#.o..o...#.',
      '.#..oo....#.',
      '..#......#..',
      '...##..##...',
      '.....##.....',
    ],
  },
];
