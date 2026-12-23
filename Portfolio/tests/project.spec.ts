import { expect, test, type Page } from "@playwright/test";
import { PROJECTS } from "../src/data/projects";

test("every project has a page", async ({ page }) => {
  for (const project of PROJECTS) {
    await page.goto(`/project/${project.id}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.title);
    await expect(page.getByRole("link", { name: /^Visit site/ })).toHaveCount(project.liveUrl ? 1 : 0);
    await expect(page.getByRole("heading", { level: 2 })).toHaveText([
      "Background", "What I did", ...(project.hardest ? ["The hardest part"] : []),
    ]);
    await expect(page.locator(".project-key dt")).toHaveText(["My role", "Made for", "Built with"]);
    await expect(page).toHaveTitle(`${project.title} | Jed Lordy Legaspo`);
  }
});

test("the top bar shows the logo beside the name", async ({ page }) => {
  await page.goto("/project/jassynote");
  const home = page.getByRole("banner").getByRole("link", { name: "Jed Lordy Legaspo", exact: true });
  await expect(home).toHaveAttribute("href", "/");
  const logo = (await home.locator("svg.logo").boundingBox())!;
  expect(logo.height).toBeGreaterThanOrEqual(44);
  expect(logo.width).toBeLessThan(60);
});

test("the next project link leads to the next page's top", async ({ page }) => {
  await page.goto("/project/jassynote");
  await page.getByRole("link", { name: "Luma Convert" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Luma Convert");
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

/** Scrolls without animation, then waits until the page has noticed. */
const scrollTo = async (page: Page, y: number) => {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  await page.waitForTimeout(200);
};
const scrollY = (page: Page) => page.evaluate(() => Math.round(window.scrollY));

for (const reducedMotion of ["reduce", "no-preference"] as const) {
  for (const start of ["/", "/#projects"]) {
    test(`Back goes straight to the same place from ${start} (motion: ${reducedMotion})`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion });
      await page.goto(start);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await scrollTo(page, 2600);
      await page.locator("#more a[href='/project/nine-stars']").evaluate((link: HTMLElement) => link.click());
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nine Stars");
      expect(await scrollY(page)).toBe(0);

      await page.evaluate(() => {
        const seen: number[] = [];
        Object.assign(window, { seen });
        addEventListener("scroll", () => seen.push(Math.round(window.scrollY)));
      });
      await page.goBack();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Jed Lordy Legaspo");
      await page.waitForTimeout(1500);
      expect(await scrollY(page)).toBe(2600);
      // Anything between the top and 2600 would be a scroll the reader has to watch.
      const seen = await page.evaluate(() => (window as unknown as { seen: number[] }).seen);
      expect(seen.filter((y) => y !== 0 && y !== 2600)).toEqual([]);
    });
  }
}

test("reloading keeps the reader's place", async ({ page }) => {
  await page.goto("/#projects");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await scrollTo(page, 2600);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.waitForTimeout(800);
  expect(await scrollY(page)).toBe(2600);
});

for (const reducedMotion of ["reduce", "no-preference"] as const) {
  test(`Back undoes a jump to a section (motion: ${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await scrollTo(page, 900);
    const before = await scrollY(page);
    // Clicked from inside the page, so the jump and the click share one moment.
    await page.locator(".road a", { hasText: "More work" }).evaluate((link: HTMLElement) => link.click());
    await expect(page.getByRole("heading", { name: "More of my work" })).toBeInViewport();
    await page.waitForTimeout(1200);
    await page.goBack();
    await page.waitForTimeout(500);
    expect(await scrollY(page)).toBe(before);
  });
}

test("Back to a page that was never scrolled shows its top", async ({ page }) => {
  await page.goto("/project/jassynote");
  await page.getByRole("link", { name: "See all my work" }).evaluate((link: HTMLElement) => link.click());
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Jed Lordy Legaspo");
  await expect.poll(() => scrollY(page)).toBeGreaterThan(1000);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("JassyNote");
  await page.waitForTimeout(300);
  expect(await scrollY(page)).toBe(0);
});

test("Back returns to the same place on a slow phone", async ({ page }) => {
  await page.goto("/");
  await scrollTo(page, 2600);
  await page.locator("#more a[href='/project/nine-stars']").evaluate((link: HTMLElement) => link.click());
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nine Stars");
  const phone = await page.context().newCDPSession(page);
  await phone.send("Emulation.setCPUThrottlingRate", { rate: 20 });
  await page.goBack();
  await expect.poll(() => scrollY(page)).toBe(2600);
});

test("an unknown project offers a way home", async ({ page }) => {
  await page.goto("/project/nope");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Project not found");
  await expect(page.getByRole("link", { name: "See all my work" })).toHaveAttribute("href", "/#more");
});
