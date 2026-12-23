export type Experience = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  /** The short version for the home page. */
  home: { name?: string; title: string; dates: string; line: string };
};

export type Activity = {
  id: string;
  title: string;
  result: string;
  fullDesc: string;
};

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
      line: "I built four stores and sites, improved a fifth, and looked after their hosting.",
    },
    bullets: [
      "Built isupplydisplays.com.au on WooCommerce, with a custom theme and plugins for product options, PDF previews, videos, search and quote requests, and redesigned its cart, checkout and account pages.",
      "Architected and developed isupplyseo.com.au and isupplyelectrical.com.au from the ground up, building reusable components, custom functionality, and integrations around business-specific requirements.",
      "Engineered custom WordPress plugins and extensions for multi-step client onboarding, content filtering, structured data generation, and Kadence functionality, reducing reliance on paid third-party solutions.",
      "Enhanced scratchhq.au through responsive UI improvements, CRM integration, and a custom structured-data system; developed bigliftcrane.com.au and contributed custom functionality to Shopify client projects.",
      "Built AI-assisted development workflows using multiple models and coding agents to accelerate implementation, debugging, refactoring, and UI iteration while manually reviewing and validating production changes.",
      "Managed deployment and production environments across client systems, including DNS, SSL, redirects, hosting configuration, integrations, and production troubleshooting.",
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
      "Contributed to the re-engineering of Project Pulse, a multi-project issue and workflow tracking platform, migrating an AI-generated prototype toward a scalable architecture using Next.js, NestJS, Nx, TypeScript, shared libraries, and clean architecture principles.",
      "Built backend functionality with NestJS and AWS DynamoDB, applying single-table data modeling, API integration, Zod validation, and real production data integration.",
      "Replaced mocked functionality with backend-driven workflows while resolving authentication, login, validation, ticket detail, and application-flow issues across the platform.",
      "Implemented public-link generation functionality and iterated on production changes through testing, pull requests, rebasing, and engineering code review.",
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
      "Designed and delivered production websites and web applications for individuals and small businesses, managing projects from requirements gathering and technical planning through development, deployment, and post-launch support.",
      "Enhanced the Get Nifty brand site by improving scroll-based video animation performance, refining blog and page interfaces, integrating content from Hygraph CMS, and improving overall interaction and visual flow.",
      "Built responsive applications using React, TypeScript, JavaScript, and Firebase, implementing frontend, authentication, database, and backend functionality according to client requirements and project constraints.",
      "Worked directly with clients to translate business requirements into production features, troubleshoot technical and deployment issues, and iteratively improve applications based on stakeholder feedback.",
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
      "Completed development tasks through GitHub-based team workflows, implementing fixes independently and opening pull requests for review.",
      "Resolved frontend and data display issues in React and TypeScript, including filtering bugs, stale state, and incorrect table output.",
      "Implemented CRUD functionality and built a billing table interface for application modules to improve data management and internal usability.",
      "Contributed to backend and data-layer updates by adding schema support for new models and assisting with PostgreSQL-backed application changes.",
      "Extended validation logic with a custom Zod-based decimal validator for application requirements not covered by the default library.",
    ],
  },
];

export const ACTIVITIES: Activity[] = [
  {
    id: "panday",
    title: "Philippine Startup Challenge (PSC) X — Central Visayas",
    result: "Top 25 Finalist",
    fullDesc:
      "Panday reached the Top 25 finalists in Central Visayas. I helped shape the platform's design and improved user flow for users with limited technical experience.",
  },
  {
    id: "palengke",
    title: "IBPAP Hackathon (Can You HackIT?)",
    result: "Hackathon Build",
    fullDesc:
      "I implemented interface designs from Figma and contributed to cross-platform frontend development under hackathon time constraints.",
  },
  {
    id: "eduroad",
    title: "Notion Hackathon (UP Cebu)",
    result: "Hackathon Build",
    fullDesc:
      "EduRoad was developed during the Notion Hackathon at UP Cebu. I led the team, built the Flutter app, and integrated AI-driven and API-backed functionality into a practical mobile experience for students.",
  },
  {
    id: "school-announcement-website",
    title: "School Announcement Website",
    result: "Coursework Project",
    fullDesc:
      "I contributed to the frontend and part of the backend for a university announcement platform designed to make updates easier to publish and easier for students to find.",
  },
];

export const EDUCATION = {
  school: "University of the Philippines Cebu",
  degree: "Bachelor of Science, Computer Science",
  location: "Lahug, Cebu City, Philippines",
  graduation: "Expected June 2027",
  gwa: "GWA: 1.36 (1.00 highest)",
  academicNotes: [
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
    items: ["TypeScript", "JavaScript", "PHP", "HTML", "CSS", "Liquid"],
  },
  {
    label: "Frontend & Mobile",
    items: ["React", "Next.js", "Astro", "React Native", "Tailwind CSS"],
  },
  {
    label: "Backend & Data",
    items: [
      "NestJS",
      "Firebase",
      "PostgreSQL",
      "DynamoDB",
      "Zod",
      "tRPC",
      "REST APIs",
    ],
  },
  { label: "Games & Phone Apps", items: ["Flutter", "Expo", "Godot"] },
  {
    label: "Platforms & Tools",
    items: [
      "WordPress",
      "WooCommerce",
      "Shopify",
      "AWS",
      "Nx",
      "Git/GitHub",
      "Hygraph",
    ],
  },
];

/** The shorter version for the home page. */
export const HOME_SKILLS: { label: string; items: string[] }[] = [
  { label: "Front end", items: ["React", "Next.js", "Astro", "TypeScript"] },
  { label: "Back end", items: ["NestJS", "PostgreSQL", "DynamoDB", "PHP"] },
  { label: "Stores", items: ["WooCommerce", "WordPress"] },
  { label: "Apps and games", items: ["Flutter", "Expo", "Godot"] },
];
