import { existsSync, statSync } from "node:fs";
import { expect, test } from "vitest";
import { EXPERIENCES, HOME_SKILLS, SKILL_GROUPS } from "./portfolio";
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
    "Fedder", "Docshift", "Sengptr", "FareTrail", "Daycarry",
  ]);
  expect(titles(projects.otherProjects("games"))).toEqual([
    "Crown Circuit", "Jarmates", "Nine Stars",
  ]);
  expect(titles(projects.otherProjects("competitions"))).toEqual([
    "Panday", "EduRoad", "PALengke", "School Announcements",
  ]);
});

test("counts come from the data", () => {
  expect([projects.PROJECT_COUNT, projects.LIVE_COUNT]).toEqual([22, 10]);
});

test("every project has a link or a status, and what was built", () => {
  for (const project of projects.PROJECTS) {
    expect(Boolean(project.liveUrl || project.status), project.id).toBe(true);
    expect(project.built.length, project.id).toBeGreaterThan(0);
  }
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
    "bayoah", "daycarry", "faretrail", "project-pulse",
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
