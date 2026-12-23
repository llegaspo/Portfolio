import { defineConfig, devices } from "@playwright/test";

const PORT = 4387;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 4,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `pnpm build && pnpm preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    timeout: 120_000,
    // Placeholder keys: the contact form tests never reach the real service.
    env: {
      VITE_EMAILJS_SERVICE_ID: "test",
      VITE_EMAILJS_TEMPLATE_ID: "test",
      VITE_EMAILJS_PUBLIC_KEY: "test",
    },
  },
});
