// All the site's content lives here, so updating the portfolio means editing this file only.

export const profile = {
  firstName: 'John Fred',
  lastName: 'Macapaz',
  role: 'Web developer',
  location: 'Cebu City, Philippines',
  email: 'jfmacapaz@gmail.com',
  phone: '+63 908 353 6847',
  phoneHref: 'tel:+639083536847',
  github: 'https://github.com/IamJoof',
  facebook: 'https://www.facebook.com/JoofMacapaz',
  intro:
    'I build the storefronts, APIs and admin panels behind online print shops in seven countries.',
  about: [
    'I am a web developer at Glophics, where I work on sticker-printing websites for seven countries and on MAKUMO, a banner shop for Japan. I graduated with a Bachelor of Science in Information Technology from Cebu Technological University, Danao Campus.',
    'I enjoy learning new technologies, improving my skills, and contributing to projects that create value. My goal is to keep growing through hands-on experience, teamwork and continuous learning.',
  ],
};

export interface FeaturedProject {
  title: string;
  summary: string;
  stack: string[];
  shot: {
    src: string;
    alt: string;
    /** Shown in the preview's address bar. */
    host: string;
  };
}

// Shown large, with a homepage snapshot.
export const featured: FeaturedProject[] = [
  {
    title: 'MAKUMO',
    summary:
      'An online banner-printing shop for Japan, built as one monorepo with an API, a storefront and an admin panel. It is still in development.',
    stack: ['NestJS', 'Nuxt 4', 'Nuxt UI', 'Tailwind CSS', 'Drizzle ORM', 'MySQL', 'TypeScript'],
    shot: {
      src: '/work/makumo.webp',
      alt: 'Homepage of the MAKUMO banner shop, showing a printed banner on a wall',
      host: 'dev.makumo.jp',
    },
  },
];

export interface Storefront {
  name: string;
  /** The country the site sells to. */
  market: string;
  summary: string;
  host: string;
  url: string;
  src: string;
}

const store = (file: string, name: string, market: string, host: string, summary: string): Storefront => ({
  name,
  market,
  summary,
  host,
  url: `https://${host}`,
  src: `/work/${file}.webp`,
});

export const storefrontsIntro = {
  title: 'Sticker printing websites I currently work on',
  summary:
    'Glophics prints custom stickers for businesses and sells them through a dedicated website for each country. As a developer on the team, I build features and fix bugs across the API, the storefront and the admin panel of each site below.',
  stack: ['Laravel', 'PHP', 'Nuxt 2', 'Vue 2', 'Vuex', 'MySQL', 'JavaScript'],
};

export const storefronts: Storefront[] = [
  store('stickerjapan', 'Sticker Japan', 'Japan', 'www.stickerjapan.com',
    'Sells custom stickers, business cards, tin badges and magnets to customers across Japan. The site is in Japanese, with prices in yen.'),
  store('allstickerprinting', 'All Sticker Printing', 'United States', 'www.allstickerprinting.com',
    'Serves the United States with stickers, business cards, buttons and magnets, priced in US dollars with US-wide shipping.'),
  store('ozstickerprinting', 'Oz Sticker Printing', 'Australia', 'www.ozstickerprinting.com',
    'Serves Australia with stickers, business cards, badges and magnets, priced in Australian dollars with Australia-wide shipping.'),
  store('singaprinting', 'Singa Printing', 'Singapore', 'www.singaprinting.com',
    'Serves Singapore with stickers, business cards, badges and magnets, priced in Singapore dollars with island-wide shipping.'),
  store('stickercanada', 'Sticker Canada', 'Canada', 'www.stickercanada.com',
    'Serves Canada with stickers, business cards, buttons and magnets, priced in Canadian dollars with Canada-wide shipping.'),
  store('stickerdot', 'Stickerdot', 'New Zealand', 'www.stickerdot.co.nz',
    'Serves New Zealand with stickers, business cards, badges and magnets, priced in New Zealand dollars with nationwide shipping.'),
  store('stickermarket', 'Sticker Market', 'United Kingdom', 'www.stickermarket.co.uk',
    'Serves the United Kingdom with stickers, business cards, badges and magnets, priced in pounds with UK-wide delivery.'),
];

export interface Project {
  title: string;
  summary: string;
  stack: string[];
  repo?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    title: 'STLCFI Tuition Tracker',
    summary:
      'A school fee management system that tracks student payments, fees and ledgers, so the school office can see who has paid what.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
  },
  {
    title: 'ApplianceZone',
    summary:
      'An e-commerce dashboard for an appliance store with real-time analytics, inventory management and sales tracking.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
  },
  {
    title: 'This portfolio',
    summary:
      'The site you are reading: a single-page React and TypeScript build with hand-written CSS and no UI framework.',
    stack: ['React', 'TypeScript', 'Vite', 'CSS'],
    repo: 'https://github.com/IamJoof/portfolioBuiltWithReact',
  },
];

export const stack: { group: string; items: string[] }[] = [
  {
    group: 'Frontend',
    items: ['Vue 2 and 3', 'Nuxt 2 and 4', 'React', 'TypeScript', 'JavaScript', 'Pinia and Vuex', 'Nuxt UI', 'Tailwind CSS'],
  },
  {
    group: 'Backend',
    items: ['Laravel', 'PHP', 'NestJS', 'REST APIs', 'Laravel Passport', 'Zod', 'Java'],
  },
  { group: 'Database', items: ['MySQL', 'Drizzle ORM', 'phpMyAdmin'] },
  {
    group: 'Tools and cloud',
    items: ['Git and GitHub', 'pnpm', 'Turborepo', 'Vitest', 'Postman', 'Homestead and Vagrant', 'Google Cloud Run'],
  },
];

export interface School {
  period: string;
  title: string;
  school: string;
  note?: string;
}

export const education: School[] = [
  {
    period: '2021 – 2025',
    title: 'Bachelor of Science in Information Technology',
    school: 'Cebu Technological University, Danao Campus',
    note: 'A foundation in web development and programming, from HTML, CSS and JavaScript through to the full software development lifecycle.',
  },
  {
    period: '2010 – 2014',
    title: 'Secondary education',
    school: 'Consolatrix College of Toledo City',
  },
  {
    period: '2002 – 2008',
    title: 'Primary education',
    school: 'University of Southern Philippines Foundation',
  },
];

export const sections = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
