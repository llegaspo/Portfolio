import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const loadRule = () => {
  const { rewrites } = JSON.parse(readFileSync("vercel.json", "utf8"));
  return {
    destination: rewrites[0].destination,
    pattern: new RegExp(`^${rewrites[0].source}$`),
  };
};

test("page addresses go to the app", () => {
  const { destination, pattern } = loadRule();
  expect(destination).toBe("/index.html");
  for (const path of ["/contact", "/resume", "/github", "/project/jassynote"])
    expect(pattern.test(path), path).toBe(true);
});

test("api addresses are left alone", () => {
  expect(loadRule().pattern.test("/api/github")).toBe(false);
});
