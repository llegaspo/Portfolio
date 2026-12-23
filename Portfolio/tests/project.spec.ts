import { expect, test } from "@playwright/test";
import { PROJECTS } from "../src/data/projects";

test("every project has a page", async ({ page }) => {
  for (const project of PROJECTS) {
    await page.goto(`/project/${project.id}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.title);
    await expect(page.getByRole("link", { name: /^Visit site/ })).toHaveCount(project.liveUrl ? 1 : 0);
    await expect(page.getByRole("heading", { name: "The hardest part" })).toHaveCount(project.hardest ? 1 : 0);
    await expect(page).toHaveTitle(`${project.title} | Jed Lordy Legaspo`);
  }
});

test("Back returns to the same place", async ({ page }) => {
  await page.goto("/");
  await page.locator("#more a[href='/project/nine-stars']").scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => scrollY);
  await page.locator("#more a[href='/project/nine-stars']").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nine Stars");
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before - 50);
});

test("an unknown project offers a way home", async ({ page }) => {
  await page.goto("/project/nope");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Project not found");
  await expect(page.getByRole("link", { name: "See all my work" })).toHaveAttribute("href", "/#more");
});

test("Back returns to the same place on a slow phone", async ({ page }) => {
  await page.goto("/");
  await page.locator("#more a[href='/project/nine-stars']").scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => scrollY);
  await page.locator("#more a[href='/project/nine-stars']").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nine Stars");
  const phone = await page.context().newCDPSession(page);
  await phone.send("Emulation.setCPUThrottlingRate", { rate: 20 });
  await page.goBack();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before - 50);
});
