export type ProjectCategory = 'Full-Stack' | 'AI Automation' | 'Data' | 'Integrations';

export interface Project {
  slug: string;
  title: string;
  summary: string;
  categoryTags: ProjectCategory[];
  techStack: string[];
  githubUrl: string | null;
  demoUrl: string | null;
  featured: boolean;
  problem: string;
  approach: string;
  solution: string;
  impactMetrics: { label: string; value: string }[];
  images: string[];
  completedAt: string; // ISO date for sorting
}

const GITHUB_BASE = 'https://github.com/basil-ahmed';

export const projects: Project[] = [
  {
    slug: 'personal-portfolio',
    title: 'Personal Portfolio',
    summary: 'Modern portfolio site built with Next.js, TypeScript, and Tailwind — showcasing work, services, and contact.',
    categoryTags: ['Full-Stack'],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: `${GITHUB_BASE}/personal-portfolio`,
    demoUrl: 'https://basil-ahmed.github.io/personal-portfolio/',
    featured: true,
    problem: 'A need for a fast, professional portfolio to showcase projects and convert visitors into inquiries.',
    approach: 'Designed a minimal, premium layout with clear information architecture. Built with Next.js App Router, server components by default, and client components only for interactivity (theme, filters, command palette).',
    solution: 'A mobile-first portfolio with Work, Services, Process, About, and Contact. Dark mode, SEO (sitemap, structured data), and a ⌘K command palette for quick navigation.',
    impactMetrics: [
      { label: 'Lighthouse performance', value: '95+' },
      { label: 'Pages', value: '7' },
    ],
    images: ['/images/personal-portfolio.png'],
    completedAt: '2023-09-24',
  },
  {
    slug: 'fafsi-website',
    title: 'FAFSI Website',
    summary: 'Company website for FAFSI — built with TypeScript, live at fafsi.com.',
    categoryTags: ['Full-Stack'],
    techStack: ['TypeScript'],
    githubUrl: `${GITHUB_BASE}/fafsi-website`,
    demoUrl: 'https://www.fafsi.com/',
    featured: true,
    problem: 'FAFSI needed a professional, maintainable web presence.',
    approach: 'Built a modern site with TypeScript for type safety and maintainability, focused on clear messaging and performance.',
    solution: 'A production website deployed and serving fafsi.com with up-to-date content and a solid technical foundation.',
    impactMetrics: [
      { label: 'Live site', value: 'fafsi.com' },
    ],
    images: ['/images/fafsi.png'],
    completedAt: '2025-11-15',
  },
  {
    slug: 'petrepublic-landing-page',
    title: 'Pet Republic Landing Page',
    summary: 'Landing page for Pet Republic (petrepublic.ae) — a pet-focused brand in the UAE.',
    categoryTags: ['Full-Stack'],
    techStack: ['JavaScript'],
    githubUrl: `${GITHUB_BASE}/petrepublic-landing-page`,
    demoUrl: 'https://petrepublic-landing-page.vercel.app/',
    featured: true,
    problem: 'Pet Republic needed a compelling landing page to represent the brand and drive engagement.',
    approach: 'Designed and built a responsive landing experience tailored to the UAE market and pet-owner audience.',
    solution: 'A polished landing page live at petrepublic.ae, with clear CTAs and brand-consistent design.',
    impactMetrics: [
      { label: 'Live site', value: 'petrepublic.ae' },
    ],
    images: ['/images/petrepublic.png'],
    completedAt: '2024-11-28',
  },
  {
    slug: 'baked-by-aisha',
    title: 'Baked by Aisha',
    summary: 'Website for Baked by Aisha — a bakery brand with a custom front-end and styling.',
    categoryTags: ['Full-Stack'],
    techStack: ['SCSS', 'HTML'],
    githubUrl: `${GITHUB_BASE}/baked_by_aisha`,
    demoUrl: 'https://basil-ahmed.github.io/baked_by_aisha',
    featured: false,
    problem: 'Baked by Aisha needed an online presence that reflected the brand and showcased offerings.',
    approach: 'Created a custom front-end with SCSS for consistent styling and a clean, appetising layout.',
    solution: 'A styled bakery site with SCSS architecture and a cohesive visual identity.',
    impactMetrics: [],
    images: ['/images/BakedbyAisha.png'],
    completedAt: '2024-12-02',
  },
  {
    slug: 'calories-tracker',
    title: 'Calories Tracker',
    summary: 'App for tracking daily calorie intake — built with JavaScript.',
    categoryTags: ['Full-Stack', 'Data'],
    techStack: ['JavaScript'],
    githubUrl: `${GITHUB_BASE}/calories-tracker`,
    demoUrl: null,
    featured: false,
    problem: 'Users needed a simple way to log and track calories for health and diet goals.',
    approach: 'Built a focused tracker with a straightforward data model and UI for daily logging.',
    solution: 'A JavaScript-based calories tracker for logging intake and viewing progress.',
    impactMetrics: [],
    images: ['/images/placeholder.svg'],
    completedAt: '2024-10-28',
  },
  {
    slug: 'weatherestate-insights',
    title: 'WeatherEstate Insights',
    summary: 'Data and insights project combining weather and real estate — built with Python.',
    categoryTags: ['Data'],
    techStack: ['Python'],
    githubUrl: `${GITHUB_BASE}/WeatherEstate-Insights`,
    demoUrl: null,
    featured: false,
    problem: 'Exploring how weather data might relate to or inform real estate insights.',
    approach: 'Used Python for data processing and analysis, with a clear pipeline from raw data to insights.',
    solution: 'A Python project that ingests and analyses weather and estate-related data with an MIT-licensed codebase.',
    impactMetrics: [],
    images: ['/images/placeholder.svg'],
    completedAt: '2024-10-01',
  },
  {
    slug: 'dine-data',
    title: 'Dine Data',
    summary: 'Data project around dining and restaurant-related datasets.',
    categoryTags: ['Data'],
    techStack: ['Python'],
    githubUrl: `${GITHUB_BASE}/Dine-Data`,
    demoUrl: null,
    featured: false,
    problem: 'Working with dining and restaurant data for analysis or product ideas.',
    approach: 'Structured and analysed dining-related data with Python for clarity and reuse.',
    solution: 'A data project for processing and exploring dine/restaurant datasets.',
    impactMetrics: [],
    images: ['/images/placeholder.svg'],
    completedAt: '2024-09-01',
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((p) => p.categoryTags.includes(category));
}
