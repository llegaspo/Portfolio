import { expect, test } from "@playwright/test";

for (const path of ["/", "/contact", "/resume", "/github", "/project/jassynote", "/nope"]) {
  test(`${path} opens directly without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("**/api/github**", (route) =>
      route.fulfill({ status: 500, json: { error: "off" } }),
    );

    await page.goto(path);

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(errors).toEqual([]);
  });
}
