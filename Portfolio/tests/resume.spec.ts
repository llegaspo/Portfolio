import { execFileSync } from "node:child_process";
import { expect, test } from "@playwright/test";

const FACTS = [
  "January 2026 – December 2026", "Software Engineering Intern", "2021 – February 2026", "Bayoah PH",
  "Built five live sites", "scratchhq.au", "15,000 products", "JassyNote", "Luma Convert", "ScamCheck",
  "Crown Circuit", "numbermerge.fedder.dev", "WooCommerce", "Docker", "expected June 2027", "GWA: 1.36",
];

test("the page and the PDF say the same things", async ({ page }) => {
  await page.goto("/resume");
  const pdf = execFileSync("pdftotext", ["-layout", "public/resume.pdf", "-"]).toString().replace(/\s+/g, " ");
  for (const fact of FACTS) {
    await expect(page.getByRole("main")).toContainText(fact);
    expect(pdf).toContain(fact);
  }
  const pages = Number(execFileSync("pdfinfo", ["public/resume.pdf"]).toString().match(/Pages:\s+(\d+)/)![1]);
  expect(pages).toBe(1);
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("href", "/resume.pdf");
});

test("the PDF keeps the look of Jed's own resume: Letter paper and the Calibri-style font", () => {
  const read = (tool: string) => execFileSync(tool, ["public/resume.pdf"]).toString();
  expect(read("pdfinfo")).toMatch(/Page size:\s+612 x 792 pts/);
  expect(read("pdffonts")).toContain("Carlito-Bold");
  expect(read("pdffonts")).not.toMatch(/Cabin|Passion/);
});
