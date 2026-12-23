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
  role: string;
  /** The company, the event or the people it's for. */
  madeFor: string;
  /** Why it exists, in a sentence or two. */
  background: string;
  /** Two to four things, each starting with a verb. */
  did: string[];
  /** Leave this out until Jed has written it. Never make it up. */
  hardest?: string;
  builtWith: string[];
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
    role: "Software engineer",
    madeFor: "iSupply Group",
    background:
      "The store sells printed exhibition stands in several sizes. Customers need to choose options, look at PDFs and ask for a quote, and WooCommerce doesn’t do all of that by itself.",
    did: [
      "Built the store’s theme.",
      "Wrote plugins for product options, PDF previews, videos, search and quote requests.",
      "Redesigned the cart, checkout and account pages.",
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
    role: "Software engineer",
    madeFor: "iSupply Group",
    background:
      "The store has lights, switches, cable, safety gear and thousands of other parts. Shoppers need to reach the right one without scrolling through pages of results.",
    did: [
      "Built the store from scratch.",
      "Set up the categories, filters and search for the whole catalog.",
      "Built the cart and checkout, with GST in the pricing.",
      "Added registration for trade customers.",
    ],
    hardest:
      "Category counts, filters and search all get slower as a catalog grows. Most of my time went into the queries behind them, and into a menu that still makes sense with this many products.",
    builtWith: ["WordPress", "WooCommerce", "PHP", "JavaScript"],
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
    role: "Software engineer",
    madeFor: "iSupply Group",
    background:
      "Someone hiring a crane wants to know if the company has the right size and how to get a quote.",
    did: [
      "Built the full site.",
      "Wrote custom features for the service and inquiry pages.",
      "Put it online, including the hosting and DNS, and fixed problems that came up after launch.",
    ],
    hardest:
      "The company has cranes from 16 to 130 tonnes and does many kinds of lifts. Asking for a quote still had to be the obvious next step, so I kept the site simple.",
    builtWith: ["WordPress", "PHP", "JavaScript"],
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
    role: "Software engineer",
    madeFor: "iSupply Group",
    background:
      "The agency needed a site that explains its services and is easy to update when they change.",
    did: [
      "Built the whole site.",
      "Planned the pages around the agency’s SEO and web packages.",
      "Made reusable sections for building new pages.",
      "Added structured data for search engines without a paid plugin.",
    ],
    hardest:
      "Agency websites tend to look alike. I wanted this one to say clearly what the agency sells and what to do next, and still be easy for search engines to read.",
    builtWith: ["WordPress", "PHP", "JavaScript", "CSS"],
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
    role: "Software engineer",
    madeFor: "iSupply Group",
    background:
      "Customers ask for repairs through forms on the site. The pages needed to work better on phones, and the requests needed to go into the company’s CRM.",
    did: [
      "Improved the main service pages on phones.",
      "Connected the lead forms to the CRM.",
      "Wrote the structured data code, so the site didn’t need a paid plugin for it.",
    ],
    hardest:
      "The site needed better SEO and lead forms, but more plugins would have weighed it down. I wrote a small piece of custom code for each job.",
    builtWith: ["WordPress", "PHP", "JavaScript", "CSS"],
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
    role: "Software engineering intern",
    madeFor: "Old.St Labs",
    background:
      "The prototype looked good in a demo, but most of its data was fake and the code wasn’t organized well enough to grow.",
    did: [
      "Built backend features in NestJS with a DynamoDB database.",
      "Replaced the fake data with working backend features.",
      "Fixed problems with login, validation and the ticket pages.",
      "Added public links for sharing work outside the team.",
    ],
    hardest:
      "The database design took the most care. Everything is in one DynamoDB table, so we had to work out every way the app would read its data before choosing the keys. Changing them later is expensive.",
    builtWith: ["Next.js", "NestJS", "Nx", "TypeScript", "AWS DynamoDB", "Zod"],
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
    role: "Web development intern",
    madeFor: "Bayoah PH",
    background:
      "I picked up tickets on GitHub, fixed them and opened pull requests for the team to review.",
    did: [
      "Fixed filters that didn’t work and tables that showed old data.",
      "Built a billing table.",
      "Added new PostgreSQL models.",
      "Wrote a check for decimal numbers that the Zod library didn’t have.",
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
    role: "Freelance developer",
    madeFor: "Get Nifty",
    background:
      "The site played video as you scrolled. The animation needed to run faster, and the blog and other pages needed some work.",
    did: [
      "Made the scroll animation run faster.",
      "Improved the design of the blog and other pages.",
      "Connected the site to Hygraph, where its content is kept.",
    ],
    hardest:
      "When this much moves on a page, a small delay is easy to notice, and too much motion makes the text hard to follow. Most of the work was on speed, timing and smoother transitions.",
    builtWith: ["React", "JavaScript", "Hygraph"],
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
    role: "Design and development",
    madeFor: "Students who print their slides",
    background:
      "Printing lecture slides one to a page uses a lot of paper. JassyNote fits them onto fewer pages and leaves room to write.",
    did: [
      "Wrote the layout code that fits slides into one to four columns on A4 or Letter paper.",
      "Made it use fewer columns when the slides would be too small to read.",
      "Kept the PDF in the browser, so students don’t have to upload it.",
      "Added downloads for PDF, Word, PowerPoint and PNG.",
    ],
    hardest:
      "A PDF only says where things sit on a page, but Word and PowerPoint want real text and pictures. I rebuild the text and images so they can be edited, and turn anything Office can’t handle into a picture.",
    builtWith: [
      "Next.js",
      "TypeScript",
      "React",
      "PDF.js",
      "pdf-lib",
      "docx",
      "PptxGenJS",
      "Playwright",
    ],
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
    role: "Design and development",
    madeFor: "Anyone with a lot of images",
    background:
      "Many online converters ask you to upload your pictures first. Luma works in your browser, so they stay on your computer.",
    did: [
      "Set up conversion for JPEG, PNG, WebP, AVIF, HEIC, TIFF, GIF and BMP files.",
      "Added resizing, compressing and renaming for whole batches.",
      "Built an editor for changing one image at a time.",
      "Built a tool that converts the images on a website over SFTP and updates its HTML and CSS.",
    ],
    hardest:
      "Converting images is heavy work and can freeze a page. I moved it to a limited number of background workers, and one bad file no longer stops the batch. The website tool changes live files, so it makes backups and never overwrites an image.",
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
    role: "Design and development",
    madeFor: "Students in the Philippines",
    background:
      "Students here often want to know their GWA, our version of a GPA, before the registrar posts it.",
    did: [
      "Built calculators for GWA, DepEd grades and final exam scores.",
      "Made a grade converter with a table students can edit.",
      "Added study guides with worked examples.",
      "Added a word counter and a study planner.",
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
    role: "Design and development",
    madeFor: "People who write in Markdown or Jupyter",
    background:
      "A table or a link can go missing when a file is converted, and you may not notice until you’ve sent it. Docshift shows you what made it across.",
    did: [
      "Built 15 conversions that run on your device.",
      "Built an inspector that reopens each finished file and shows what carried over.",
      "Kept IDs like 0017 as text in Excel, so they don’t lose their zeros.",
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
      "A command-line tool for using your ChatGPT web account from the terminal, with its own documentation site.",
    role: "Developer",
    madeFor: "People who work in a terminal",
    background:
      "Sengptr continues Sengpt, an open source tool that had been archived. It’s unofficial, and OpenAI has no part in it.",
    did: [
      "Rebuilt it to work through a real Chromium browser with its own profile.",
      "Made it take one-off questions, longer chats and files piped in from other commands.",
      "Built a documentation site with search and commands you can copy.",
    ],
    hardest:
      "There’s no official API behind it, so a change to the ChatGPT website can break it. The guides say so and explain how to fix common problems.",
    builtWith: ["Python", "Playwright", "Next.js", "React", "TypeScript"],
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
    role: "Design and development",
    madeFor: "Drivers and passengers",
    background:
      "Drivers can use FareTrail as a meter, and passengers can follow their own ride. It also records walks and other trips.",
    did: [
      "Made trips record and save without internet or an account.",
      "Built the fare calculation, which uses the distance traveled.",
      "Built the server for accounts and cloud backup.",
      "Set up the app in 22 languages.",
    ],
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
    role: "Design and development",
    madeFor: "People on a daily budget",
    background:
      "If you spend less than your limit today, the rest is added to tomorrow. If you go over, tomorrow’s limit gets smaller.",
    did: [
      "Built the phone app, which works offline and without an account.",
      "Made the carried-over amount update when you edit an old expense.",
      "Added receipt scanning that runs on the phone.",
      "Built the sync server and its database.",
    ],
    builtWith: ["Expo", "TypeScript", "PostgreSQL"],
    passenger: 3,
    status: "In progress",
  },
  {
    id: "scamcheck",
    title: "ScamCheck",
    group: "apps",
    line: "Android scam checker",
    summary:
      "An Android app that checks notifications and QR codes for scams. I’m still building it.",
    role: "Design and development",
    madeFor: "Android users",
    background:
      "A scam message can look like it came from a bank or a delivery company. ScamCheck reads it on the phone, gives it a risk level and lists the reasons.",
    did: [
      "Wrote the rules that score messages and links on the phone.",
      "Added warnings, a scan history and a QR code scanner.",
      "Let people mark the senders and websites they trust.",
      "Built the server that takes a closer look at links.",
    ],
    builtWith: ["Kotlin", "Jetpack Compose", "Room", "Python", "FastAPI"],
    passenger: 4,
    status: "In progress",
  },
  {
    id: "crown-circuit",
    title: "Crown Circuit",
    group: "games",
    line: "Top-down racing game",
    summary:
      "A top-down racer with six regions, 18 circuits, 12 cars and 54 career events.",
    role: "Design and development",
    madeFor: "Android and iPhone players",
    background:
      "You win races, earn credits and fill a garage. The whole career can be played offline.",
    did: [
      "Built the races, the career and the garage.",
      "Balanced the career so all 54 events can be won with the first car.",
      "Added lessons to the first race that point out each control when you need it.",
      "Built the server for accounts, cloud saves and purchases.",
    ],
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
    role: "Design and development",
    madeFor: "Android players",
    background:
      "You pour colored goo between jars until each jar holds one color. It plays offline and has no ads. It’s in closed testing on Google Play.",
    did: [
      "Made 100 levels in ten worlds, and a program that checks every level can be finished.",
      "Added a daily puzzle and a secret puzzle in each world.",
      "Built a house where the goos you’ve sorted move in.",
      "Tested updates against older saves, so players keep their progress.",
    ],
    builtWith: ["Flutter"],
    image: {
      src: "/work/jarmates-1024.webp",
      srcSet: "/work/jarmates-512.webp 512w, /work/jarmates-1024.webp 1024w",
      width: 1024,
      height: 500,
    },
    passenger: 0,
    liveUrl: "https://jarmate.fedder.dev",
  },
  {
    id: "nine-stars",
    title: "Nine Stars",
    group: "games",
    line: "Number merging puzzle",
    summary:
      "A number merging puzzle with a level map and an endless mode. You can try it in your browser.",
    role: "Design and development",
    madeFor: "Android players",
    background:
      "You drop numbered blocks into five columns. Two that match join into a bigger one, and a good drop can set off a chain.",
    did: [
      "Built the game and its tutorial.",
      "Made a level map with six landscapes, and an endless mode.",
      "Added daily gifts, and coins you earn by playing.",
      "Built its website, with a demo that runs on the page.",
    ],
    builtWith: ["Godot", "Astro"],
    image: {
      src: "/work/nine-stars-1024.webp",
      srcSet: "/work/nine-stars-512.webp 512w, /work/nine-stars-1024.webp 1024w",
      width: 1024,
      height: 500,
    },
    passenger: 2,
    liveUrl: "https://numbermerge.fedder.dev",
  },
  {
    id: "panday",
    title: "Panday",
    group: "competitions",
    line: "Philippine Startup Challenge X",
    summary:
      "A platform that connects clients with informal service workers. It was a Top 25 finalist in Central Visayas at the Philippine Startup Challenge X.",
    role: "Design and user flow",
    madeFor: "Philippine Startup Challenge X",
    background:
      "Many of the workers Panday is for aren’t used to complicated apps, so finding and taking a job had to be simple.",
    did: [
      "Helped design the platform.",
      "Worked on the steps that connect a client with a worker.",
      "Made the screens easier for people with little tech experience.",
    ],
    hardest:
      "Two very different groups had to understand it. Workers needed simple screens, and the judges needed to see a believable business.",
    builtWith: ["React"],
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
    role: "Team lead and Flutter developer",
    madeFor: "Notion Hackathon, UP Cebu",
    background:
      "Students have a lot of education options to sort through. EduRoad guides them and uses AI to suggest some.",
    did: [
      "Led the team.",
      "Built the app in Flutter.",
      "Connected it to the AI and content APIs.",
    ],
    hardest:
      "We had to connect the AI features during the hackathon and still end up with an app that was easy to use.",
    builtWith: ["Flutter", "Dart", "REST APIs"],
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
    role: "Frontend developer",
    madeFor: "IBPAP Hackathon (Can You HackIT?)",
    background:
      "Palengke is the Filipino word for a public market. The app gives small vendors a place to sell to buyers online.",
    did: [
      "Turned Figma designs into working screens.",
      "Worked on the buyer and vendor screens for Android and iPhone.",
    ],
    hardest:
      "We had to turn the designs into code quickly, and every screen still had to feel like part of the same app.",
    builtWith: ["React Native", "TypeScript", "Figma"],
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
    role: "Frontend and some backend",
    madeFor: "A university class",
    background:
      "Campus announcements needed one place where they’re easy to post and easy to find.",
    did: [
      "Worked on the frontend and part of the backend.",
      "Made the pages for posting and reading announcements.",
      "Made the site work on phones and computers.",
    ],
    hardest:
      "Connecting the pages to the backend and keeping them simple in the time we had for the class.",
    builtWith: ["Next.js", "React", "TypeScript"],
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

/** The page to read next: the best projects first, then each group in order. */
export function nextProject(id: string): Project {
  const order = [...bestProjects(), ...GROUPS.flatMap((group) => otherProjects(group.id))];
  return order[(order.findIndex((project) => project.id === id) + 1) % order.length];
}

export function otherProjects(group: ProjectGroup): Project[] {
  return PROJECTS.filter(
    (project) => project.group === group && !BEST_PROJECT_IDS.includes(project.id),
  );
}
