// The 4 latest articles, shown as "patch notes".
// All texts, dates and authors are PLACEHOLDERS until the agency gives its real articles.
// version: a playful patch number built from the date (year.month.number).

export interface Article {
  id: string;
  version: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string; // ISO date, e.g. 2026-11-24
  readMinutes: number;
  href: string;
}

export const articles: Article[] = [
  {
    id: 'design-systems',
    version: 'v26.11.3',
    category: 'Design',
    title: 'Design systems: build once, ship faster',
    excerpt:
      'How a shared library of colors, type and components keeps a brand consistent and cuts design time on every new page.',
    author: 'Design team',
    date: '2026-11-24',
    readMinutes: 6,
    href: '#',
  },
  {
    id: 'choosing-a-back-end',
    version: 'v26.11.2',
    category: 'Development',
    title: 'Choosing the right back end for your project',
    excerpt: 'Custom app or headless CMS? The questions we ask before writing a single line of code.',
    author: 'Dev team',
    date: '2026-11-12',
    readMinutes: 7,
    href: '#',
  },
  {
    id: 'writing-for-humans',
    version: 'v26.11.1',
    category: 'Content',
    title: 'Write for humans first, search engines second',
    excerpt: 'Clear, useful pages rank better and convert better. Here is how we write them.',
    author: 'Content team',
    date: '2026-11-03',
    readMinutes: 4,
    href: '#',
  },
  {
    id: 'accessibility-baseline',
    version: 'v26.10.4',
    category: 'Accessibility',
    title: 'Accessibility is not a feature, it’s the baseline',
    excerpt: 'Small habits that make a site usable by everyone, and why they help all your visitors.',
    author: 'Dev team',
    date: '2026-10-21',
    readMinutes: 5,
    href: '#',
  },
];
