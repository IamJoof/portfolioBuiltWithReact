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
    'I build the storefronts, APIs and admin panels behind e-commerce websites in seven countries.',
  about: [
    'I am a web developer at Glophics, where I work on e-commerce websites for seven countries. I graduated with a Bachelor of Science in Information Technology from Cebu Technological University, Danao Campus.',
    'I enjoy learning new technologies, improving my skills, and contributing to projects that create value. My goal is to keep growing through hands-on experience, teamwork and continuous learning.',
  ],
};

export interface Layer {
  name: string;
  /** What this part of the site is. */
  summary: string;
  /** What happens here when an order passes through; shown in the hero. */
  onOrder: string;
}

// The work I do now, described without naming the sites themselves.
export const work = {
  title: 'E-commerce websites for seven countries',
  summary:
    'A family of online shops, with a dedicated website for each of seven countries and its own currency and shipping. I build features and fix bugs across all three parts of every site.',
  stack: ['Laravel', 'PHP', 'Nuxt 2', 'Vue 2', 'Vuex', 'MySQL', 'JavaScript'],
  layers: [
    {
      name: 'Storefront',
      summary: 'The pages where customers browse products, build an order and check out.',
      onOrder: 'A customer checks out.',
    },
    {
      name: 'API',
      summary: 'The service behind the storefront and the admin panel, where the data and the business rules live.',
      onOrder: 'The order is checked and saved.',
    },
    {
      name: 'Admin panel',
      summary: 'The internal tool the team uses to manage orders, products and customers.',
      onOrder: 'The team sees it and starts work.',
    },
  ] satisfies Layer[],
};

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
