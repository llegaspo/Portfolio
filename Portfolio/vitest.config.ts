import { defineConfig } from "vitest/config";

// Unit tests live beside the code. Browser tests are in tests/ and run with Playwright.
export default defineConfig({
  test: { include: ["src/**/*.test.ts"], environment: "node" },
});
