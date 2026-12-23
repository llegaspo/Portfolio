// Takes a picture of every live project and saves it at two sizes in public/work.
// Usage: node scripts/capture-sites.mjs [project-id ...]
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { PROJECTS } from "../src/data/projects.ts";

const only = process.argv.slice(2);
const queue = PROJECTS.filter(
  (project) => project.liveUrl && (only.length === 0 || only.includes(project.id)),
);
const folder = mkdtempSync(join(tmpdir(), "captures-"));
const failed = [];
const browser = await chromium.launch();

async function capture({ id, liveUrl }) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  try {
    await page.goto(liveUrl, { waitUntil: "load", timeout: 30_000 });
    await page.waitForLoadState("networkidle", { timeout: 8_000 }).catch(() => {});
    const dismiss = page.getByRole("button", {
      name: /^(accept( all)?|got it|close|no thanks|dismiss|i agree|allow all)$/i,
    });
    if (await dismiss.first().isVisible().catch(() => false))
      await dismiss.first().click({ timeout: 2_000 }).catch(() => {});
    await page.waitForTimeout(1_500);

    const png = join(folder, `${id}.png`);
    await page.screenshot({ path: png });
    for (const width of [1600, 800])
      execFileSync("ffmpeg", [
        "-loglevel", "error", "-y", "-i", png,
        "-vf", `scale=${width}:-2:flags=lanczos`,
        "-c:v", "libwebp", "-quality", "80",
        `public/work/${id}-${width}.webp`,
      ]);
    console.log("saved", id);
  } catch (error) {
    failed.push(`${id}: ${error.message.split("\n")[0]}`);
  } finally {
    await page.close();
  }
}

await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) await capture(next);
  }),
);
await browser.close();
rmSync(folder, { recursive: true });

if (failed.length > 0) {
  console.error(`Failed:\n${failed.join("\n")}`);
  process.exit(1);
}
