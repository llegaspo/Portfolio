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

test("the tab and home screen icons are the jeepney logo", () => {
  expect(html).toContain('<link rel="icon" type="image/svg+xml" href="/favicon.svg" />');
  expect(html).toContain('<link rel="icon" type="image/png" sizes="96x96" href="/logo.png" />');
  expect(html).toContain('<link rel="apple-touch-icon" href="/apple-touch-icon.png" />');
  expect(readFileSync("public/favicon.svg", "utf8")).toContain("#ffc814");
  // A PNG keeps its width in bytes 16 to 19.
  expect(readFileSync("public/logo.png").readUInt32BE(16)).toBe(96);
  expect(readFileSync("public/apple-touch-icon.png").readUInt32BE(16)).toBe(180);
});

test("search engines get the same skills as the home page", () => {
  const [, data] = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)!;
  expect(JSON.parse(data).knowsAbout).toEqual(HOME_SKILLS.flatMap((group) => group.items));
});

test("the old screenshot is gone", () => expect(existsSync("public/project-pulse.webp")).toBe(false));
