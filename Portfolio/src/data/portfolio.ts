export type Experience = {
  role: string;
  company: string;
  period: string;
  /** `**two stars**` around words make them bold. */
  bullets: string[];
  /** The short version for the home page. */
  home: { name?: string; title: string; dates: string; line: string };
};

/** One line on the resume. */
export type ResumeLine = { name: string; note?: string; url?: string; text: string };

export const PROFILE = {
  name: "Jed Lordy Legaspo",
  email: "jed.lordy123@gmail.com",
  phone: "+63 992 474 0456",
  phoneHref: "+639924740456",
  githubUrl: "https://github.com/llegaspo",
  linkedinUrl: "https://linkedin.com/in/jed-lordy-legaspo-9a55041a0",
  resumeUrl: "/resume.pdf",
};

export const EXPERIENCES: Experience[] = [
  {
    role: "Software Engineer",
    company: "iSupply Group",
    period: "January 2026 – December 2026",
    home: {
      title: "Software engineer",
      dates: "Jan to Dec 2026",
      line: "I built five stores and sites, and looked after their hosting.",
    },
    bullets: [
      "Built five live sites: **isupplydisplays.com.au**, **isupplyelectrical.com.au**, **isupplyseo.com.au**, **bigliftcrane.com.au** and **scratchhq.au**, for the company and its clients.",
      "Wrote the **theme and plugins for iSupply Displays**, including product options, PDF previews, search and quote requests. Redesigned its cart, checkout and account pages.",
      "Built filters, search and checkout for iSupply Electrical, a **WooCommerce store with over 15,000 products**.",
      "Wrote **custom WordPress plugins** for client onboarding, filters and structured data, to rely less on paid ones.",
      "Connected Scratch HQ’s lead forms to a **CRM**, and added custom features to clients’ **Shopify** stores.",
      "Set up **DNS, SSL, redirects and hosting** for client sites, and fixed problems in production.",
      "Used **AI coding agents** to build, debug and refactor faster, and reviewed and tested every production change.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "Old.St Labs",
    period: "June 2026 – July 2026",
    home: {
      title: "Software engineering intern",
      dates: "June to July 2026",
      line: "I helped turn an AI-generated prototype into a production app.",
    },
    bullets: [
      "Helped turn **Project Pulse**, an AI-generated issue tracker prototype, into a production app (**Next.js, NestJS, Nx**).",
      "Built backend features with **NestJS and AWS DynamoDB**, using single-table design and Zod validation.",
      "Replaced fake data with working backend features, and fixed **login, validation and ticket pages**.",
      "Added **public links** for sharing work outside the team. Shipped through tests, pull requests and code review.",
    ],
  },
  {
    role: "Freelance Software Developer",
    company: "Various Clients",
    period: "2021 – February 2026",
    home: {
      name: "Freelance",
      title: "Websites and web apps",
      dates: "2021 to Feb 2026",
      line: "I handled each job from the first call to launch.",
    },
    bullets: [
      "Built websites and web apps for individuals and small businesses, from requirements to launch and support.",
      "Sped up the scroll-driven video on the **Get Nifty** brand site, and connected its pages to **Hygraph CMS**.",
      "Built apps with **React, TypeScript and Firebase**, including login, database and backend work.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Bayoah PH",
    period: "September 2024 – November 2024",
    home: {
      title: "Web development intern",
      dates: "Sept to Nov 2024",
      line: "I fixed React bugs, built a billing table and added database models.",
    },
    bullets: [
      "Fixed filters and tables that showed old data in a **React and TypeScript** app, and built its billing table.",
      "Added **PostgreSQL** models and a custom Zod validator, working through GitHub pull requests and code review.",
    ],
  },
];

export const RESUME_PROJECTS: ResumeLine[] = [
  {
    name: "JassyNote",
    url: "https://note.fedder.dev",
    text: "Turns lecture slides into compact notes to print, all in the browser. Exports to PDF, Word, PowerPoint and PNG. Next.js, TypeScript, PDF.js.",
  },
  {
    name: "Luma Convert",
    url: "https://image.fedder.dev",
    text: "Converts batches of images without uploading them. Next.js and WebAssembly.",
  },
  {
    name: "ScamCheck",
    text: "Android app that checks notifications and QR codes for scams, with a server that checks links. Kotlin, Jetpack Compose, Python, FastAPI. In progress.",
  },
  {
    name: "Games",
    text: "Nine Stars (Godot) has a demo at numbermerge.fedder.dev. Jarmates (Flutter) is in closed testing on Google Play. Crown Circuit (Flutter) is coming soon.",
  },
  {
    name: "Hosting",
    text: "More than ten of my own sites and APIs on one Linux server, with Docker, Caddy and GitHub Actions.",
  },
];

export const ACTIVITIES: ResumeLine[] = [
  {
    name: "Philippine Startup Challenge (PSC) X – Central Visayas",
    note: "Top 25 Finalist",
    text: "Helped design **Panday**, a platform that connects clients with informal service workers.",
  },
  {
    name: "Notion Hackathon, UP Cebu",
    text: "Led the team behind **EduRoad** and built its Flutter app.",
  },
  {
    name: "IBPAP Hackathon (Can You HackIT?)",
    text: "Built React Native screens for **PALengke**, a marketplace app for small vendors.",
  },
];

export const EDUCATION = {
  school: "University of the Philippines Cebu",
  degree: "Bachelor of Science, Computer Science",
  location: "Lahug, Cebu City, Philippines",
  graduation: "expected June 2027",
  gwa: "GWA: 1.36 (1.00 highest)",
  awards: [
    "University Scholar (2023–2024, 2nd sem; 2024–2025, 1st & 2nd sem)",
    "College Scholar (2023–2024, 1st sem)",
    "DOST-SEI Scholar",
  ],
  home: [
    { label: "Degree", value: "BS Computer Science, expected June 2027" },
    { label: "GWA", value: "1.36, where 1.00 is the highest" },
    { label: "Scholar", value: "University Scholar and DOST-SEI Scholar" },
  ],
};

/** The full list, used on the resume. */
export const SKILL_GROUPS: { label: string; items: string[] }[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "PHP", "Python", "Dart", "Kotlin", "HTML", "CSS", "Liquid"],
  },
  {
    label: "Frontend & Mobile",
    items: [
      "React", "Next.js", "Astro", "Tailwind CSS", "React Native", "Expo", "Flutter", "Jetpack Compose", "Godot",
    ],
  },
  {
    label: "Backend & Data",
    items: ["NestJS", "FastAPI", "PostgreSQL", "DynamoDB", "Firebase", "Zod", "tRPC", "REST APIs"],
  },
  { label: "Stores & CMS", items: ["WordPress", "WooCommerce", "Shopify", "Hygraph"] },
  {
    label: "Platforms & Tools",
    items: ["AWS", "Docker", "Linux", "Caddy", "Git", "GitHub Actions", "Nx", "Playwright"],
  },
];

/** The shorter version for the home page. */
export const HOME_SKILLS: { label: string; items: string[] }[] = [
  { label: "Front end", items: ["React", "Next.js", "Astro", "TypeScript"] },
  { label: "Back end", items: ["NestJS", "PostgreSQL", "DynamoDB", "PHP", "Python"] },
  { label: "Stores", items: ["WooCommerce", "WordPress", "Shopify"] },
  { label: "Apps and games", items: ["Flutter", "Expo", "Kotlin", "Godot"] },
  { label: "Hosting", items: ["Linux", "Docker", "GitHub Actions"] },
];
