// Opens every outside link on the site and prints where it ends up. Needs the internet.
// Usage: node scripts/check-links.mjs
import { PROFILE } from "../src/data/portfolio.ts";
import { PROJECTS } from "../src/data/projects.ts";

const links = [
  ...PROJECTS.filter((project) => project.liveUrl).map(({ title, liveUrl }) => [title, liveUrl]),
  ["GitHub", PROFILE.githubUrl],
];
const host = (url) => new URL(url).hostname.replace(/^www\./, "");

const results = await Promise.all(
  links.map(async ([name, url]) => {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(30_000),
        headers: { "user-agent": "Mozilla/5.0 (link check)" },
      });
      const title = (await response.text()).match(/<title[^>]*>([^<]*)/i)?.[1].trim();
      const ok = response.ok && host(response.url) === host(url);
      return { ok, line: `${ok ? "ok  " : "FAIL"} ${response.status} ${name}: ${response.url} (${title})` };
    } catch (error) {
      return { ok: false, line: `FAIL ${name}: ${url} (${error.message})` };
    }
  }),
);

console.log(results.map(({ line }) => line).join("\n"));
console.log(`Open by hand, because LinkedIn blocks automated visits: ${PROFILE.linkedinUrl}`);
if (results.some(({ ok }) => !ok)) process.exitCode = 1;
