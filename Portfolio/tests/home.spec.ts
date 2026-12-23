import { expect, test } from "@playwright/test";

const SIZES = [[320, 640], [390, 844], [820, 1180], [1366, 650], [1440, 900], [1920, 1080]] as const;

for (const [width, height] of SIZES) {
  test(`first screen fits at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const start = page.locator("#start");
    await expect(start.getByRole("heading", { level: 1 })).toHaveText("Jed Lordy Legaspo");
    await expect(start).toContainText("iSupply Group, Old.St Labs, Bayoah PH");
    await expect(start).toContainText("22 projects, with 10 sites live now");
    await expect(start).toContainText("This is a jeepney.");
    for (const name of ["Email me", "See my résumé"])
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
