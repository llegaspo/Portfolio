// Prints the résumé page to public/resume.pdf. Run `pnpm build` first.
import { chromium } from "@playwright/test";
import { preview } from "vite";

const server = await preview({ preview: { port: 4180, strictPort: true } });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto("http://localhost:4180/resume");
  await page.getByRole("heading", { level: 1 }).waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: "public/resume.pdf",
    preferCSSPageSize: true,
    tagged: true,
  });
  console.log("saved public/resume.pdf");
} finally {
  await browser.close();
  await server.close();
}
