import { execFileSync } from "node:child_process";
import { expect, test } from "@playwright/test";

const FACTS = [
  "January 2026 – December 2026", "Software Engineering Intern", "2021 – February 2026",
  "isupplydisplays.com.au", "JassyNote", "Luma Convert", "Crown Circuit", "WooCommerce", "Expected June 2027",
];

test("the page and the PDF say the same things", async ({ page }) => {
  await page.goto("/resume");
  const pdf = execFileSync("pdftotext", ["-layout", "public/resume.pdf", "-"]).toString().replace(/\s+/g, " ");
  for (const fact of FACTS) {
    await expect(page.getByRole("main")).toContainText(fact);
    expect(pdf).toContain(fact);
  }
  const pages = Number(execFileSync("pdfinfo", ["public/resume.pdf"]).toString().match(/Pages:\s+(\d+)/)![1]);
  expect(pages).toBeLessThanOrEqual(2);
  await expect(page.getByRole("link", { name: "Download PDF" })).toHaveAttribute("href", "/resume.pdf");
});
