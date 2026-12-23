import { expect, test } from "@playwright/test";

const SIZES = [[320, 640], [390, 844], [820, 1180], [1366, 650], [1440, 900], [1920, 1080]] as const;

for (const [width, height] of SIZES) {
  test(`first screen fits at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const start = page.locator("#start");
    await expect(start.getByRole("heading", { level: 1 })).toHaveText("Jed Lordy Legaspo");
    await expect(start).toContainText("iSupply Group, Old.St Labs, Bayoah PH");
    await expect(start).toContainText("22 projects, with 11 sites live now");
    await expect(start).toContainText("This is a jeepney.");
    for (const name of ["Email me", "See my resume"])
      await expect(start.getByRole("link", { name })).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  });
}

test("the jeepney never covers the text", async ({ page }) => {
  for (const [width, height] of SIZES) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.waitForTimeout(1500);
    const covered = await page.evaluate(() => {
      const jeep = document.querySelector("#start [data-jeepney]")!.getBoundingClientRect();
      return [...document.querySelectorAll("#start [data-read]")].filter((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return [...range.getClientRects()].some((box) =>
          box.left < jeep.right && box.right > jeep.left && box.top < jeep.bottom && box.bottom > jeep.top);
      }).length;
    });
    expect(covered, `${width}x${height}`).toBe(0);
  }
});

test("nothing moves when reduced motion is on", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length)).toBe(0);
});

test("jobs show dates, titles and one sentence", async ({ page }) => {
  await page.goto("/");
  const rows = page.locator("#experience li");
  await expect(rows).toHaveCount(4);
  await expect(rows.nth(0)).toContainText("Jan to Dec 2026");
  await expect(rows.nth(1)).toContainText("Software engineering intern");
  await expect(rows.nth(2)).toContainText("2021 to Feb 2026");
});

test("best projects are in order, with working links", async ({ page }) => {
  await page.goto("/");
  const best = page.locator("#projects article");
  await expect(best.getByRole("heading")).toHaveText(["iSupply Displays", "iSupply Electrical", "Biglift Cranes", "JassyNote", "Luma Convert"]);
  await expect(best.getByRole("link", { name: "Visit site" })).toHaveCount(5);
  await expect(best.nth(3).getByRole("link", { name: "See details" })).toHaveAttribute("href", "/project/jassynote");
});

test("the shorter lists hold the other 17 projects", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#more li a[href^='/project/']")).toHaveCount(17);
  await expect(page.locator("#more")).toContainText("Top 25, Central Visayas");
  await expect(page.locator("#more")).toContainText("1.36, where 1.00 is the highest");
});

test("names in the shorter lists use their group's color", async ({ page }) => {
  await page.goto("/");
  for (const [name, color] of [
    ["iSupply SEO", "rgb(23, 70, 168)"],
    ["Fedder", "rgb(183, 21, 35)"],
    ["Nine Stars", "rgb(8, 121, 75)"],
    ["Panday", "rgb(122, 61, 0)"],
  ]) {
    const link = page.locator("#more").getByRole("link", { name, exact: true });
    await expect(link).toHaveCSS("color", color);
    await expect(link).toHaveCSS("text-decoration-line", "none");
    await expect(link).toHaveCSS("font-weight", "400");
  }
});
