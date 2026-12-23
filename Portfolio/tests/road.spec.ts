import { expect, test } from "@playwright/test";

const LINKS = [["Jobs", "experience"], ["Projects", "projects"], ["More work", "more"], ["Contact", "contact"]] as const;

for (const [width, height] of [[320, 640], [360, 740], [390, 844], [820, 1180], [1440, 900]] as const) {
  test(`every stop works at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.mouse.wheel(0, height);
    const road = page.getByRole("navigation", { name: "Sections" });
    for (const [name, id] of LINKS) {
      const link = road.getByRole("link", { name });
      // One line of text. A second line would be hidden behind the road.
      expect((await link.boundingBox())!.height).toBeLessThan(32);
      await link.click();
      await expect(link).toHaveAttribute("aria-current", "true");
      await expect(page.locator(`#${id}`)).toBeInViewport();
      const gap = await page.evaluate(() => {
        const middle = (box: DOMRect) => box.left + box.width / 2;
        return Math.abs(middle(document.querySelector("[data-mini]")!.getBoundingClientRect()) - middle(document.querySelector("[aria-current=true]")!.getBoundingClientRect()));
      });
      expect(gap).toBeLessThan(2);
    }
  });
}

test("the road hides while typing", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#contact");
  const road = page.getByRole("navigation", { name: "Sections" });
  await expect(road).toBeInViewport();
  await page.getByLabel("Message").focus();
  await expect(road).not.toBeInViewport();
});

test("the road can't be reached by keyboard while hidden", async ({ page }) => {
  await page.goto("/");
  const road = page.getByRole("navigation", { name: "Sections" });
  await expect(page.locator("[data-mini]")).toBeAttached();
  await expect(road).toHaveCount(0);
  await page.mouse.wheel(0, 900);
  await expect(road).toHaveCount(1);
});

test("the small jeepney drives while the next section comes up", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const middle = (selector: string) =>
    page.locator(selector).evaluate((element) => {
      const { left, width } = element.getBoundingClientRect();
      return left + width / 2;
    });
  const top = await page.locator("#projects").evaluate((section) => section.getBoundingClientRect().top);

  // 340 px before the section reaches the top is halfway through the drive.
  await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), top - 340);
  await expect.poll(() => middle("[data-mini]")).toBeGreaterThan((await middle(".road a[href='#experience']")) + 40);
  expect(await middle("[data-mini]")).toBeLessThan((await middle(".road a[href='#projects']")) - 40);
});

test("the road comes back after a message is sent", async ({ page }) => {
  await page.route("https://api.emailjs.com/**", (route) => route.fulfill({ status: 200, body: "OK" }));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#contact");
  await page.getByLabel("Name").fill("Ana Cruz");
  await page.getByLabel("Email", { exact: true }).fill("ana@example.com");
  await page.getByLabel("Subject").fill("Engineering role");
  await page.getByLabel("Message").fill("Can we talk this week?");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toContainText("Your message was sent.");
  await page.evaluate(() => document.querySelector("#projects")!.scrollIntoView({ behavior: "instant" }));
  await expect(page.getByRole("navigation", { name: "Sections" })).toBeInViewport();
});

for (const width of [390, 1440]) {
  test(`the road never covers the link in use at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const links = await page.locator("main a:not([tabindex]), main button").count();
    const covered: string[] = [];
    for (let i = 0; i < links; i++) {
      await page.keyboard.press("Tab");
      await page.waitForTimeout(30);
      const name = await page.evaluate(() => {
        const focused = document.activeElement!;
        const road = document.querySelector(".road")!;
        const behind = focused.getBoundingClientRect().bottom > road.getBoundingClientRect().top;
        return behind && !road.contains(focused) ? focused.textContent : null;
      });
      if (name) covered.push(name);
    }
    expect(covered).toEqual([]);
  });
}
