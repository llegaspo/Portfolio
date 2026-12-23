import { existsSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { HOME_SKILLS } from "./data/portfolio";

const html = readFileSync("index.html", "utf8");

test("search and previews use the working address", () => {
  expect(html).not.toContain("jedlegaspo.com");
  expect(html).toContain('<link rel="canonical" href="https://me.fedder.dev/" />');
  expect(html).toContain('content="https://me.fedder.dev/share-card.jpg"');
  expect(existsSync("public/share-card.jpg")).toBe(true);
});

test("analytics and Google verification are kept", () => {
  expect(html).toContain("G-P1TVEEJ9KW");
  expect(existsSync("public/google7cbb01c6148d96cc.html")).toBe(true);
  expect(existsSync("google7cbb01c6148d96cc.html")).toBe(true);
});

test("search engines get the same skills as the home page", () => {
  const [, data] = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)!;
  expect(JSON.parse(data).knowsAbout).toEqual(HOME_SKILLS.flatMap((group) => group.items));
});

test("the old screenshot is gone", () => expect(existsSync("public/project-pulse.webp")).toBe(false));
