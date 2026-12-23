import { expect, test, type Page } from "@playwright/test";

const fill = async (page: Page) => {
  await page.getByLabel("Name").fill("Ana Cruz");
  await page.getByLabel("Email", { exact: true }).fill("ana@example.com");
  await page.getByLabel("Subject").fill("Engineering role");
  await page.getByLabel("Message").fill("Can we talk this week?");
  await page.getByRole("button", { name: "Send message" }).click();
};

for (const path of ["/", "/contact"]) {
  test(`${path} sends a message`, async ({ page }) => {
    await page.route("https://api.emailjs.com/**", (route) => route.fulfill({ status: 200, body: "OK" }));
    await page.goto(path);
    await fill(page);
    await expect(page.getByRole("status")).toContainText("Your message was sent.");
    await expect(page.getByLabel("Message")).toHaveValue("");
  });
}

test("a failed message keeps the text and shows the email address", async ({ page }) => {
  await page.route("https://api.emailjs.com/**", (route) => route.abort());
  await page.goto("/contact");
  await fill(page);
  await expect(page.getByRole("status")).toContainText(/didn’t send.*@gmail\.com/i);
  await expect(page.getByLabel("Message")).toHaveValue("Can we talk this week?");
});

test("/#contact lands on the contact section", async ({ page }) => {
  await page.goto("/#contact");
  await expect(page.getByRole("heading", { name: "There’s a seat for you" })).toBeInViewport();
});
