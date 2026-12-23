import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const PATHS = ["/", "/contact", "/resume", "/github", "/project/jassynote", "/project/faretrail"];

const open = async (page: Page, path: string, width: number, height = 900) => {
  await page.route("**/api/github**", (route) => route.fulfill({ status: 500, json: { error: "off" } }));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width, height });
  await page.goto(path);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
};

for (const path of PATHS) {
  for (const width of [390, 1440]) {
    test(`${path} is accessible at ${width}px`, async ({ page }) => {
      await open(page, path, width);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      expect(violations.map(({ id, nodes }) => [id, nodes.map((node) => node.html.slice(0, 120))])).toEqual([]);
    });
  }

  test(`${path} has no sideways scrolling`, async ({ page }) => {
    await open(page, path, 320);
    for (const width of [320, 390, 820, 1366, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${width}px`).toBe(0);
    }
  });
}

for (const path of ["/", "/contact", "/project/jassynote", "/project/faretrail"]) {
  test(`${path} has no small text`, async ({ page }) => {
    for (const width of [390, 1440]) {
      await open(page, path, width);
      const small = await page.evaluate(() =>
        [...document.querySelectorAll("body *:not(svg *, .sr-only, script)")]
          .filter((element) => [...element.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim()))
          .filter((element) => parseFloat(getComputedStyle(element).fontSize) < 16)
          .map((element) => element.textContent),
      );
      expect(small, `${width}px`).toEqual([]);
    }
  });
}

test("keyboard works", async ({ page }) => {
  await open(page, "/", 1440);
  await page.keyboard.press("Tab");
  const email = page.locator("#start").getByRole("link", { name: "Email me" });
  await expect(email).toBeFocused();
  await expect(email).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "There’s a seat for you" })).toBeInViewport();
});
