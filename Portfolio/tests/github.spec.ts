import { expect, test, type Page } from "@playwright/test";

const repository = {
  name: "demo",
  description: "A small demo",
  url: "https://github.com/llegaspo/demo",
  stargazerCount: 3,
  forkCount: 0,
  updatedAt: "2026-12-01T00:00:00Z",
  primaryLanguage: { name: "TypeScript", color: "#3178c6" },
};

const answer = {
  data: {
    user: {
      name: "Jed Lordy Legaspo",
      login: "llegaspo",
      avatarUrl: "/logo.png",
      bio: "",
      url: "https://github.com/llegaspo",
      followers: { totalCount: 5 },
      following: { totalCount: 7 },
      sourceRepos: { nodes: [repository] },
      forkRepos: { nodes: [] },
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: 321,
          weeks: [
            {
              contributionDays: [0, 1, 4, 8, 20].map((contributionCount, day) => ({
                contributionCount,
                date: `2026-12-0${day + 1}`,
                color: "#000",
              })),
            },
          ],
        },
      },
    },
  },
};

const reply = (page: Page, status: number, json: unknown) =>
  page.route("**/api/github**", (route) => route.fulfill({ status, json }));

test("shows repositories", async ({ page }) => {
  await reply(page, 200, answer);
  await page.goto("/github");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Jed Lordy Legaspo");
  await expect(page.getByRole("link", { name: /demo/ })).toHaveAttribute("href", repository.url);
  await expect(page.getByText("321 contributions in the last year")).toBeVisible();
  await expect(page).toHaveTitle("GitHub | Jed Lordy Legaspo");
});

for (const [name, status, json] of [
  ["the server fails", 500, { error: "secret details" }],
  ["GitHub refuses", 200, { errors: [{ message: "secret details" }] }],
] as const) {
  test(`offers GitHub when ${name}`, async ({ page }) => {
    await reply(page, status, json);
    await page.goto("/github");
    await expect(page.getByRole("link", { name: "View my GitHub profile" })).toHaveAttribute("href", "https://github.com/llegaspo");
    await expect(page.getByText("secret details")).toHaveCount(0);
  });
}

test("not found offers a way home", async ({ page }) => {
  await page.goto("/nope");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  await expect(page.getByRole("link", { name: "Go to the home page" })).toHaveAttribute("href", "/");
});
