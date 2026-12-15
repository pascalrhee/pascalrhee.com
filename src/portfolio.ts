interface Artwork {
  src: string;
  alt: string;
}

export interface Channel {
  title: string;
  href: string;
  image?: Artwork;
}

export const channels: Record<
  'career' | 'projects' | 'linkedin' | 'github' | 'hobbies' | 'blog',
  Channel
> = {
  career: { title: 'Career', href: '/about/' },
  projects: { title: 'Projects', href: '/projects/' },
  linkedin: { title: 'LinkedIn', href: 'https://www.linkedin.com/in/jprhee/' },
  github: { title: 'GitHub', href: 'https://github.com/pascalrhee' },
  hobbies: { title: 'Hobbies', href: '/about/#beyond-work' },
  blog: { title: 'Blog', href: '/#blog-preview' },
};

export const copy = {
  career:
    'A sample profile about building practical tools and making useful ideas easier to share.',
  projects: 'Fictional projects that show how future case studies will fit.',
  hobbies:
    'Sample interests include street photography, day hikes, and puzzle games.',
  blog: 'A place for future notes on projects, experiments, and things worth sharing.',
};

export const experience = [
  {
    period: '20XX to present',
    title: 'Example Studio',
    position: 'Current role',
    summary:
      'Built a shared dashboard to give teams a clear view of their work.',
  },
  {
    period: '20XX to 20XX',
    title: 'Example Lab',
    position: 'Previous role',
    summary: 'Helped turn research notes into clear, usable reports.',
  },
  {
    period: '20XX',
    title: 'Program name',
    position: 'Education',
    summary: 'A brief description of your coursework or training.',
  },
];

interface SampleProject {
  id: string;
  title: string;
  summary: string;
  image?: Artwork;
}

export const projects: SampleProject[] = [
  {
    id: 'personal-site',
    title: 'Portfolio site',
    summary:
      'A sample home for a designer’s work, with space for a profile and short case studies.',
  },
  {
    id: 'edge-counter',
    title: 'Usage dashboard',
    summary:
      'A fictional operations team views weekly activity totals to identify busy periods.',
  },
  {
    id: 'personal-assistant',
    title: 'Research notebook',
    summary:
      'A sample research tool organizes notes and links each observation to its source.',
  },
  {
    id: 'simulation-games',
    title: 'Planning simulation',
    summary:
      'An example simulation lets players test how scheduling choices affect wait times.',
  },
];
