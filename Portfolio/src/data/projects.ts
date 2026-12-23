export type ProjectGroup = "work" | "apps" | "games" | "competitions";

export type ProjectImage = {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  title: string;
  group: ProjectGroup;
  /** Short line for the lists on the home page. */
  line: string;
  /** One or two sentences. */
  summary: string;
  /** Longer text for the project's own page. */
  description?: string;
  built: string[];
  builtWith: string[];
  /** Leave this out until Jed has written it. Never make it up. */
  hardest?: string;
  image?: ProjectImage;
  /** The jeepney passenger drawn when there's no image. */
  passenger: 0 | 1 | 2 | 3 | 4;
  /** Adding this is all a project needs to show "Visit site". */
  liveUrl?: string;
  /** Shown only when there's no liveUrl. */
  status?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "isupply-displays",
    title: "iSupply Displays",
    group: "work",
    line: "Exhibition display store",
    summary:
      "An Australian store for exhibition stands. I built its theme, plugins, cart and checkout.",
    built: [
      "The store’s theme",
      "Plugins for product options, PDF previews, videos, search and quote requests",
      "Redesigned cart, checkout and account pages",
    ],
    builtWith: ["WooCommerce", "PHP", "JavaScript"],
    image: {
      src: "/work/isupply-displays-1600.webp",
      srcSet: "/work/isupply-displays-800.webp 800w, /work/isupply-displays-1600.webp 1600w",
      width: 1600,
      height: 900,
    },
    passenger: 3,
    liveUrl: "https://isupplydisplays.com.au",
  },
  {
    id: "isupply-electrical",
    title: "iSupply Electrical",
    group: "work",
    line: "Electrical wholesale store",
    summary:
      "An electrical wholesaler with more than 15,000 products. I built its filters, search and checkout.",
    description:
      "iSupply Electrical is a live electrical, data, and lighting wholesale storefront I architected and developed from the ground up at iSupply Group. It carries over 15,000 products across categories like lighting, switchgear, cable, and safety equipment, with faceted filtering, catalog-wide search, cart and checkout, and a tradesman registration flow.",
    built: [
      "Catalog of 15,000+ products across a deep category taxonomy",
      "Faceted filtering and product search across the full catalog",
      "Cart, pricing with GST, and trade registration onboarding",
    ],
    builtWith: ["WordPress", "WooCommerce", "PHP", "JavaScript", "Product Search"],
    hardest:
      "Catalogs of this size punish naive implementations. Category counts, faceted filtering, and search all have to stay responsive while the product tree runs thousands of items deep, so the work centered on query behavior and a navigation structure that stays usable at that scale.",
    image: {
      src: "/work/isupply-electrical-1600.webp",
      srcSet: "/work/isupply-electrical-800.webp 800w, /work/isupply-electrical-1600.webp 1600w",
      width: 1600,
      height: 900,
    },
    passenger: 0,
    liveUrl: "https://www.isupplyelectrical.com.au",
  },
  {
    id: "biglift-crane",
    title: "Biglift Cranes",
    group: "work",
    line: "Crane hire site",
    summary:
      "A Sydney crane hire company. I built the site and set up its hosting.",
    description:
      "Biglift Cranes is a live client site I developed at iSupply Group, taking it from build through deployment including hosting configuration and production troubleshooting.",
    built: [
      "Full site build for an industrial services business",
      "Custom functionality matched to service and enquiry flows",
      "Deployment, DNS, and production configuration handled end to end",
    ],
    builtWith: ["WordPress", "PHP", "JavaScript", "Hosting & DNS"],
    hardest:
      "Industrial service businesses have very concrete enquiry paths. The work was keeping the site simple and fast while making it obvious how to get a quote.",
    image: {
      src: "/work/biglift-crane-1600.webp",
      srcSet: "/work/biglift-crane-800.webp 800w, /work/biglift-crane-1600.webp 1600w",
      width: 1600,
      height: 900,
    },
    passenger: 3,
    liveUrl: "https://www.bigliftcrane.com.au",
  },
  {
    id: "isupply-seo",
    title: "iSupply SEO",
    group: "work",
    line: "Search marketing agency site",
    summary:
      "The group’s search marketing agency. I built the whole site.",
    description:
      "iSupply SEO is a live commercial website I architected and developed from the ground up at iSupply Group. The project meant translating the agency's service content into a structured site that could rank, convert, and stay easy to update as the business changed.",
    built: [
      "Service-led page architecture for SEO and web packages",
      "Reusable components and custom functionality built to spec",
      "Structured data generation without paid plugin dependencies",
    ],
    builtWith: ["WordPress", "Custom PHP", "JavaScript", "CSS", "Structured Data"],
    hardest:
      "The site had to sell services clearly without feeling like every other agency template. I focused on responsive structure, direct calls to action, and custom implementation that supported both search visibility and conversion.",
    image: {
      src: "/work/isupply-seo-1600.webp",
      srcSet: "/work/isupply-seo-800.webp 800w, /work/isupply-seo-1600.webp 1600w",
      width: 1600,
      height: 900,
    },
    passenger: 1,
    liveUrl: "https://isupplyseo.com.au",
  },
  {
    id: "scratch-hq",
    title: "Scratch HQ",
    group: "work",
    line: "Mobile car repair site",
    summary:
      "A mobile car scratch and dent repair service in Sydney. I improved its pages on phones and connected its lead forms to a CRM.",
    description:
      "Scratch HQ is a live client site where I handled responsive UI improvements, CRM integration, and a custom structured-data system. The focus was making the site cleaner, more reliable, and better aligned with search visibility and conversion goals.",
    built: [
      "Responsive UI improvements across critical service pages",
      "CRM integration wired into the lead capture flow",
      "Custom structured-data system without premium plugin lock-in",
    ],
    builtWith: ["WordPress", "PHP", "JavaScript", "Technical SEO", "Responsive CSS"],
    hardest:
      "The site needed practical improvements supporting SEO and lead capture without adding plugin bloat. Targeted custom work beat layering on another paid tool.",
    image: {
      src: "/work/scratch-hq-1600.webp",
      srcSet: "/work/scratch-hq-800.webp 800w, /work/scratch-hq-1600.webp 1600w",
      width: 1600,
      height: 900,
    },
    passenger: 2,
    liveUrl: "https://scratchhq.au",
  },
  {
    id: "project-pulse",
    title: "Project Pulse",
    group: "work",
    line: "Issue tracker at Old.St Labs",
    summary:
      "An issue tracker for teams. I helped turn an AI-generated prototype into a production app.",
    description:
      "Project Pulse is a multi-project issue and workflow tracking platform I helped re-engineer at Old.St Labs. I built backend functionality in NestJS against AWS DynamoDB, applied single-table data modeling and Zod validation, and systematically replaced mocked functionality with backend-driven workflows — resolving authentication, login, validation, ticket detail, and application-flow issues along the way. Changes shipped through testing, pull requests, rebasing, and engineering code review.",
    built: [
      "Nx monorepo with shared libraries and enforced architectural boundaries",
      "DynamoDB single-table design backing multi-project issue tracking",
      "Public-link generation for sharing work outside the workspace",
    ],
    builtWith: [
      "Next.js",
      "NestJS",
      "Nx",
      "TypeScript",
      "AWS DynamoDB",
      "Zod",
      "Clean Architecture",
    ],
    hardest:
      "The starting point was an AI-generated prototype: it demoed well but had no architectural spine, mocked most of its data, and could not scale. The work was migrating it toward real service boundaries and a real data layer without freezing the product. Single-table DynamoDB modeling was the hardest part — access patterns had to be settled up front, because getting the key design wrong is expensive to undo later.",
    passenger: 0,
    status: "Private",
  },
  {
    id: "bayoah",
    title: "Bayoah PH",
    group: "work",
    line: "Internship project",
    summary:
      "My first team job, working through GitHub tickets and code review.",
    built: [
      "Fixes for filtering bugs and stale data",
      "A billing table",
      "New PostgreSQL models",
      "A custom decimal validator",
    ],
    builtWith: ["React", "TypeScript", "PostgreSQL", "Zod"],
    passenger: 1,
    status: "Private",
  },
  {
    id: "get-nifty",
    title: "Get Nifty",
    group: "work",
    line: "Animated brand site",
    summary:
      "A brand site with scroll-driven video. I made its animation faster and improved its blog and pages.",
    description:
      "Get Nifty is a brand-heavy website where I improved scroll-based video animation performance, refined the blog and page interfaces, integrated Hygraph CMS content, and improved the overall interaction and visual flow.",
    built: [
      "Scroll-tied video animation with improved performance",
      "Refined blog and page interfaces",
      "Hygraph CMS content integration",
    ],
    builtWith: ["React", "Hygraph", "Animation", "JavaScript", "Content UI"],
    hardest:
      "Keeping a motion-heavy experience polished without making it noisy or hard to follow. The work centered on animation performance, timing, and smoother transitions.",
    image: {
      src: "/work/get-nifty-1600.webp",
      srcSet: "/work/get-nifty-800.webp 800w, /work/get-nifty-1600.webp 1600w",
      width: 1600,
      height: 966,
    },
    passenger: 2,
    status: "No longer online",
  },
  {
    id: "jassynote",
    title: "JassyNote",
    group: "apps",
    line: "Lecture slides into printable notes",
    summary:
      "My own app for turning lecture slides into compact notes to print. It also exports to Word and PowerPoint.",
    description:
      "JassyNote turns lecture-slide PDFs into compact handouts designed for printing and annotation. Everything in the standard workflow stays in browser memory: PDF.js renders the source, a deterministic layout engine arranges slides across configurable paper sizes and flows, and the export layer produces print-ready PDF or PNG alongside compatible DOCX and PPTX formats. The responsive workspace also supports deck-matched paper colors, ruled or grid backgrounds, spacing controls, and automatic column reduction when a layout would become unreadable.",
    built: [
      "Deterministic A4 and Letter layouts with one to four columns, multiple slide flows, and automatic readability fallbacks",
      "Local PDF rendering that preserves annotations and highlights without uploading the source document",
      "PDF, editable and exact-appearance DOCX, editable PPTX, and PNG ZIP exports with configurable paper styling",
    ],
    builtWith: [
      "Next.js",
      "TypeScript",
      "React",
      "PDF.js",
      "pdf-lib",
      "DOCX",
      "PptxGenJS",
      "Playwright",
    ],
    hardest:
      "A PDF describes final page geometry, while Word and PowerPoint expect editable document objects. I built a point-based layout engine and an export pipeline that preserves text and supported images as editable elements where possible, then falls back to localized rendered layers for vectors, masks, clipping, and other geometry Office formats cannot safely reproduce.",
    image: {
      src: "/work/jassynote-1600.webp",
      srcSet: "/work/jassynote-800.webp 800w, /work/jassynote-1600.webp 1600w",
      width: 1600,
      height: 900,
    },
    passenger: 2,
    liveUrl: "https://note.fedder.dev",
  },
  {
    id: "luma-convert",
    title: "Luma Convert",
    group: "apps",
    line: "Image converter",
    summary:
      "My own image converter. It handles big batches without uploading your files.",
    description:
      "Luma Convert is a privacy-first image workspace for converting, compressing, resizing, editing, and renaming files in batches. Its default workflow runs locally in the browser with wasm-vips, Web Workers, IndexedDB-backed presets, and ZIP or direct-folder output. I also built an optional server-side SFTP workflow for optimizing assets on an existing website, with encrypted credentials, host-key pinning, restricted remote roots, collision-safe output, and backed-up HTML/CSS reference updates.",
    built: [
      "Private batch conversion and compression across JPEG, PNG, WebP, AVIF, HEIC, TIFF, GIF, and BMP",
      "A bounded Web Worker pool for responsive WASM processing, with resize, metadata, presets, editing, and AI-assisted naming controls",
      "A secured remote workflow that scans SFTP sites, converts selected assets in place, and safely rewrites supported HTML and CSS references",
    ],
    builtWith: [
      "Next.js",
      "TypeScript",
      "React",
      "wasm-vips",
      "Web Workers",
      "IndexedDB",
      "SFTP",
      "Playwright",
    ],
    hardest:
      "Image work is both CPU-heavy and format-dependent, but the interface still has to remain responsive. I moved processing into a bounded worker pool, handled unsupported codecs per item instead of failing the batch, and kept local files inside the browser. The remote workflow required a different safety model: encrypted credentials, SSH host-key verification, path confinement, hard resource limits, backups, and conservative reference rewriting.",
    image: {
      src: "/work/luma-convert-1600.webp",
      srcSet: "/work/luma-convert-800.webp 800w, /work/luma-convert-1600.webp 1600w",
      width: 1600,
      height: 900,
    },
    passenger: 1,
    liveUrl: "https://image.fedder.dev",
  },
  {
    id: "fedder",
    title: "Fedder",
    group: "apps",
    line: "Grade calculators for students",
    summary:
      "Grade calculators and study guides for students in the Philippines.",
    built: [
      "Grade calculators",
      "Study guides",
      "A word counter",
      "A study planner",
    ],
    builtWith: ["Astro", "Preact"],
    image: {
      src: "/work/fedder-1600.webp",
      srcSet: "/work/fedder-800.webp 800w, /work/fedder-1600.webp 1600w",
      width: 1600,
      height: 900,
    },
    passenger: 0,
    liveUrl: "https://fedder.dev",
  },
  {
    id: "docshift",
    title: "Docshift",
    group: "apps",
    line: "Document converter",
    summary:
      "Converts Markdown and Jupyter notebooks into documents, slides, ebooks and data files.",
    built: [
      "15 conversions that run on your device",
      "An inspector that reopens each file to show what carried over",
    ],
    builtWith: ["Astro", "TypeScript"],
    image: {
      src: "/work/docshift-1600.webp",
      srcSet: "/work/docshift-800.webp 800w, /work/docshift-1600.webp 1600w",
      width: 1600,
      height: 900,
    },
    passenger: 1,
    liveUrl: "https://doc.fedder.dev",
  },
  {
    id: "sengptr",
    title: "Sengptr",
    group: "apps",
    line: "Command-line tool and its guide",
    summary:
      "A command-line tool and its documentation site.",
    description:
      "Sengptr is an independent, unofficial CLI that uses a dedicated Chromium profile to work with a user's existing ChatGPT web account. I built its documentation site as a fast, statically generated Next.js experience with full-text navigation, copyable commands, responsive guides, and a persistent theme. The content covers browser-based sign-in, interactive and one-off prompts, piped input, file attachments, reusable configuration, conversation history, generated files, and the architecture and troubleshooting details behind the browser automation.",
    built: [
      "Searchable, statically generated documentation for installation, usage, configuration, architecture, and troubleshooting",
      "Responsive terminal-inspired interface with persistent dark and light themes and copyable command examples",
      "Documentation grounded in the Sengptr CLI's dedicated Chromium profile, interactive and one-shot modes, piped input, attachments, and conversation controls",
    ],
    builtWith: [
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "Playwright",
      "Chromium",
      "Static Generation",
    ],
    hardest:
      "Sengptr depends on a rendered web interface rather than a stable API, so the documentation has to explain the tool's limits as clearly as its capabilities. I structured the site around task-focused guides, kept commands aligned with the implementation, and made authentication, account limits, browser challenges, and selector fragility explicit instead of hiding those tradeoffs.",
    image: {
      src: "/work/sengptr-1600.webp",
      srcSet: "/work/sengptr-800.webp 800w, /work/sengptr-1600.webp 1600w",
      width: 1600,
      height: 900,
    },
    passenger: 4,
    liveUrl: "https://sengptr.fedder.dev",
  },
  {
    id: "faretrail",
    title: "FareTrail",
    group: "apps",
    line: "Trip and fare recorder",
    summary:
      "A phone app that records trips and works out fares. I’m still building it.",
    built: ["Offline trip recording", "Fare calculation", "Cloud backup"],
    builtWith: ["Flutter", "Dart"],
    passenger: 2,
    status: "In progress",
  },
  {
    id: "daycarry",
    title: "Daycarry",
    group: "apps",
    line: "Expense tracker",
    summary:
      "An expense tracker that carries your daily budget over to tomorrow. I’m still building it.",
    built: ["The phone app", "The sync service", "Its database"],
    builtWith: ["Expo", "TypeScript", "PostgreSQL"],
    passenger: 3,
    status: "In progress",
  },
  {
    id: "crown-circuit",
    title: "Crown Circuit",
    group: "games",
    line: "Top-down racing game",
    summary:
      "A top-down racer with six regions, 18 circuits, 12 cars and 54 career events.",
    built: ["The game", "The server for its accounts, cloud saves and purchases"],
    builtWith: ["Flutter", "TypeScript"],
    image: {
      src: "/work/crown-circuit-1024.webp",
      srcSet: "/work/crown-circuit-512.webp 512w, /work/crown-circuit-1024.webp 1024w",
      width: 1024,
      height: 500,
    },
    passenger: 4,
    status: "Coming soon",
  },
  {
    id: "jarmates",
    title: "Jarmates",
    group: "games",
    line: "Goo-sorting puzzle, 100 levels",
    summary:
      "A goo-sorting puzzle where finishing a jar can change the whole board.",
    built: [
      "100 levels, each checked to be solvable",
      "A daily puzzle",
      "A house for the goos",
    ],
    builtWith: ["Flutter"],
    image: {
      src: "/work/jarmates-1024.webp",
      srcSet: "/work/jarmates-512.webp 512w, /work/jarmates-1024.webp 1024w",
      width: 1024,
      height: 500,
    },
    passenger: 0,
    status: "Coming soon",
  },
  {
    id: "nine-stars",
    title: "Nine Stars",
    group: "games",
    line: "Number merging puzzle",
    summary:
      "A number merging puzzle with a level map and an endless mode.",
    built: ["The game", "Its tutorial", "Its daily gifts"],
    builtWith: ["Godot"],
    image: {
      src: "/work/nine-stars-1024.webp",
      srcSet: "/work/nine-stars-512.webp 512w, /work/nine-stars-1024.webp 1024w",
      width: 1024,
      height: 500,
    },
    passenger: 2,
    status: "Coming soon",
  },
  {
    id: "panday",
    title: "Panday",
    group: "competitions",
    line: "Philippine Startup Challenge X",
    summary:
      "A platform that connects clients with informal service workers. It was a Top 25 finalist in Central Visayas at the Philippine Startup Challenge X.",
    description:
      "Panday was built for the Philippine Startup Challenge X and reached the Top 25 finalists in Central Visayas. I contributed to the platform's design and improved user flow for users with limited technical experience.",
    built: [
      "Client-to-worker connection flow for local services",
      "Marketplace UX focused on trust and clarity",
      "Flows designed for low technical literacy",
    ],
    builtWith: ["React", "Product Design", "Marketplace UX", "Web App"],
    hardest:
      "The users this platform serves are not comfortable with complex software. Making the flow obvious enough for them, while still credible to a startup competition audience, was the whole design problem.",
    image: { src: "/panday.webp", width: 1364, height: 746 },
    passenger: 1,
    status: "Top 25, Central Visayas",
  },
  {
    id: "eduroad",
    title: "EduRoad",
    group: "competitions",
    line: "Notion Hackathon app",
    summary:
      "A phone app that guides students through education choices. I led the team that made it in the Notion Hackathon at UP Cebu.",
    description:
      "EduRoad was developed during the Notion Hackathon at UP Cebu as a mobile app helping students navigate educational pathways. I led the team and built the Flutter application while integrating AI-oriented and API-backed functionality.",
    built: [
      "Mobile-first learning pathway experience",
      "AI-assisted guidance and recommendation flows",
      "API-backed educational content and interactions",
    ],
    builtWith: ["Flutter", "Dart", "Android Studio", "REST APIs", "AI Features"],
    hardest:
      "Combining AI and API-driven functionality inside a hackathon build without losing usability. The focus was keeping the app practical and responsive under time pressure.",
    image: { src: "/eduroad.webp", width: 1376, height: 768 },
    passenger: 0,
    status: "Team lead",
  },
  {
    id: "palengke",
    title: "PALengke",
    group: "competitions",
    line: "IBPAP Hackathon app",
    summary:
      "A marketplace app for small vendors, made in the IBPAP Hackathon.",
    description:
      "PALengke is a React Native app for small vendors, built during the IBPAP Hackathon (Can You HackIT?). I implemented interface designs from Figma and contributed to cross-platform frontend development under hackathon time constraints.",
    built: [
      "Marketplace flows for buyers and small vendors",
      "Figma designs translated to working screens at hackathon speed",
      "Cross-platform frontend implementation",
    ],
    builtWith: ["React Native", "TypeScript", "Figma", "Mobile UI", "Rapid Prototyping"],
    hardest:
      "The product needed to feel complete under tight hackathon constraints. The work focused on translating design quickly while keeping screens coherent and usable.",
    image: { src: "/PALengke.webp", width: 1376, height: 768 },
    passenger: 3,
    status: "Hackathon",
  },
  {
    id: "school-announcement-website",
    title: "School Announcements",
    group: "competitions",
    line: "Campus announcements site",
    summary:
      "A coursework site that makes campus announcements easier to publish and find.",
    description:
      "A coursework project built to make school announcements easier to publish and easier to find. I worked on the frontend and part of the backend, shaping a more usable announcement flow for campus updates.",
    built: [
      "Centralized announcement publishing for students",
      "Responsive reading experience across devices",
      "Structured frontend backed by dynamic content workflows",
    ],
    builtWith: ["Next.js", "React", "TypeScript", "Web Forms", "Content Management"],
    hardest:
      "Balancing a clean user-facing presentation against coursework constraints and backend integration needs.",
    image: { src: "/announcementWebsite.webp", width: 1350, height: 748 },
    passenger: 4,
    status: "Coursework",
  },
];

/** Shown large on the home page, in this order. */
export const BEST_PROJECT_IDS = [
  "isupply-displays",
  "isupply-electrical",
  "biglift-crane",
  "jassynote",
  "luma-convert",
];

export const GROUPS: {
  id: ProjectGroup;
  title: string;
  color: "blue" | "red" | "green" | "brown";
}[] = [
  { id: "work", title: "Company and client work", color: "blue" },
  { id: "apps", title: "My own apps", color: "red" },
  { id: "games", title: "My games", color: "green" },
  { id: "competitions", title: "Competitions and school", color: "brown" },
];

export const PROJECT_COUNT = PROJECTS.length;
export const LIVE_COUNT = PROJECTS.filter((project) => project.liveUrl).length;

export function getProject(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}

export function bestProjects(): Project[] {
  return BEST_PROJECT_IDS.map(getProject).filter(
    (project): project is Project => project !== undefined,
  );
}

export function otherProjects(group: ProjectGroup): Project[] {
  return PROJECTS.filter(
    (project) => project.group === group && !BEST_PROJECT_IDS.includes(project.id),
  );
}
