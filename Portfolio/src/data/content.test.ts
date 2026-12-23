import { existsSync, statSync } from "node:fs";
import { expect, test } from "vitest";
import { ACTIVITIES, EXPERIENCES, HOME_SKILLS, RESUME_PROJECTS, SKILL_GROUPS } from "./portfolio";
import * as projects from "./projects";

const titles = (list: projects.Project[]) => list.map((project) => project.title);

test("best projects are the five Jed chose, in order", () => {
  expect(titles(projects.bestProjects())).toEqual([
    "iSupply Displays",
    "iSupply Electrical",
    "Biglift Cranes",
    "JassyNote",
    "Luma Convert",
  ]);
});

test("the other lists match the spec", () => {
  expect(titles(projects.otherProjects("work"))).toEqual([
    "iSupply SEO", "Scratch HQ", "Project Pulse", "Bayoah PH", "Get Nifty",
  ]);
  expect(titles(projects.otherProjects("apps"))).toEqual([
    "Fedder", "Docshift", "Sengptr", "FareTrail", "Daycarry", "ScamCheck",
  ]);
  expect(titles(projects.otherProjects("games"))).toEqual([
    "Crown Circuit", "Jarmates", "Nine Stars",
  ]);
  expect(titles(projects.otherProjects("competitions"))).toEqual([
    "Panday", "EduRoad", "PALengke", "School Announcements",
  ]);
});

test("counts come from the data", () => {
  expect([projects.PROJECT_COUNT, projects.LIVE_COUNT]).toEqual([23, 12]);
});

test("every project has a link or a status", () => {
  for (const project of projects.PROJECTS)
    expect(Boolean(project.liveUrl || project.status), project.id).toBe(true);
});

test("every case study is complete and short enough to skim", () => {
  for (const { id, role, madeFor, background, did, builtWith, hardest } of projects.PROJECTS) {
    for (const text of [role, madeFor, background]) expect(text, id).toBeTruthy();
    expect(background.length, id).toBeLessThanOrEqual(240);
    expect(did.length, id).toBeGreaterThanOrEqual(2);
    expect(did.length, id).toBeLessThanOrEqual(4);
    for (const item of did) expect(item.length, item).toBeLessThanOrEqual(120);
    expect(builtWith.length, id).toBeGreaterThan(0);
    expect(hardest?.length ?? 0, id).toBeLessThanOrEqual(300);
  }
});

// From Wikipedia's "Signs of AI writing", plus filler common in portfolios.
const AI_SIGNS = [
  /—/,
  /\b(additionally|pivotal|robust|showcas\w*|tapestry|testament|underscor\w*|valuable|vibrant)\b/i,
  /\b(crucial|vital|seamless\w*|leverag\w*|streamlin\w*|enhanc\w*|elevat\w*|empower\w*|delv\w*)\b/i,
  /\b(comprehensive|cutting-edge|innovative|intuitive|meticulous\w*|landscape of|passionate)\b/i,
  /\b(serves as|stands as|boasts|architected|end to end|from the ground up|privacy-first)\b/i,
  /, (ensuring|highlighting|emphasizing|reflecting|fostering|enabling|allowing|making it)\b/i,
  /\bnot (just|only|merely)\b/i,
  /\brather than\b/i,
];

test("project text has no common signs of AI writing", () => {
  for (const project of projects.PROJECTS) {
    const { line, summary, background, did, hardest = "" } = project;
    for (const text of [line, summary, background, ...did, hardest])
      for (const sign of AI_SIGNS) expect(text, project.id).not.toMatch(sign);
  }
});

test("resume text is short and has no common signs of AI writing", () => {
  const bullets = EXPERIENCES.flatMap((job) => job.bullets);
  const lines = [...bullets, ...[...RESUME_PROJECTS, ...ACTIVITIES].map(({ name, text }) => `${name}: ${text}`)];
  for (const line of lines) {
    expect(line.length, line).toBeLessThanOrEqual(210);
    for (const sign of AI_SIGNS) expect(line).not.toMatch(sign);
  }
  for (const { company, bullets } of EXPERIENCES) expect(bullets.length, company).toBeLessThanOrEqual(7);
});

test("Jed built Scratch HQ, and every page says so", () => {
  const scratch = projects.getProject("scratch-hq")!;
  expect(scratch.summary).toMatch(/I built/);
  expect(JSON.stringify([scratch, EXPERIENCES])).not.toMatch(/improved/i);
});

test("the next project goes through every page once", () => {
  const seen = new Set<string>();
  let id = "isupply-displays";
  while (!seen.has(id)) {
    seen.add(id);
    id = projects.nextProject(id).id;
  }
  expect(seen.size).toBe(projects.PROJECT_COUNT);
  expect(id).toBe("isupply-displays");
});

test("jobs match the facts Jed confirmed", () => {
  expect(EXPERIENCES.map((job) => [job.company, job.role, job.period])).toEqual([
    ["iSupply Group", "Software Engineer", "January 2026 – December 2026"],
    ["Old.St Labs", "Software Engineering Intern", "June 2026 – July 2026"],
    ["Various Clients", "Freelance Software Developer", "2021 – February 2026"],
    ["Bayoah PH", "Web Development Intern", "September 2024 – November 2024"],
  ]);
  expect(EXPERIENCES.map((job) => job.home.dates)).toEqual([
    "Jan to Dec 2026", "June to July 2026", "2021 to Feb 2026", "Sept to Nov 2024",
  ]);
});

test("nothing outdated is left", () => {
  const text = JSON.stringify([projects.PROJECTS, EXPERIENCES]);
  expect(text).not.toMatch(
    /16,000|getnifty\.xyz|image-converter-web|JassyNote-Web|sengpt-|project-pulse\.webp|Big Lift Crane/,
  );
  expect(JSON.stringify(projects.getProject("panday"))).toContain("Central Visayas");
});

test("home skills are part of the full list", () => {
  const all = SKILL_GROUPS.flatMap((group) => group.items);
  for (const skill of HOME_SKILLS.flatMap((group) => group.items))
    expect(all).toContain(skill);
});

test("pictures exist and are small enough", () => {
  const without = projects.PROJECTS.filter((project) => !project.image);
  expect(without.map((project) => project.id).sort()).toEqual([
    "bayoah", "daycarry", "faretrail", "project-pulse", "scamcheck",
  ]);
  for (const { image } of projects.PROJECTS) {
    if (!image) continue;
    const sizes = (image.srcSet ?? "").split(",").map((part) => part.trim().split(" ")[0]);
    for (const file of [image.src, ...sizes].filter(Boolean)) {
      expect(existsSync(`public${file}`), file).toBe(true);
      expect(statSync(`public${file}`).size, file).toBeLessThan(260_000);
    }
  }
});
