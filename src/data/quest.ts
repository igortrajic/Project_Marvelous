// The agency's mission, written as a game's "main quest". My own words, built from what the agency says
// about itself (tailor-made, one crew from idea to launch, based in Vevey): check against their wording.

export interface Objective {
  title: string;
  text: string;
}

export const quest = {
  name: 'Build tailor-made digital worlds',
  brief:
    'Every client arrives with a world in mind: a website, an app, a campaign. Our quest is to build it with them, piece by piece, so it fits their players and keeps working long after launch.',
  objectives: [
    {
      title: 'Listen before building',
      text: 'Understand the goals, the users and the constraints before drawing a single pixel.',
    },
    {
      title: 'One crew, start to finish',
      text: 'Strategy, design, development and content under one roof in Vevey, with no hand-offs to strangers.',
    },
    {
      title: 'Made to measure',
      text: 'No templates, no copy-paste: each project is built for the client who will use it.',
    },
    {
      title: 'Stay for the next level',
      text: 'After launch we keep things running, measure what works and help the project grow.',
    },
  ] satisfies Objective[],
  reward: 'Digital products people enjoy using, and clients who come back.',
};
