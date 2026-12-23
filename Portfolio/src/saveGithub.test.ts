import { mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, expect, test, vi } from "vitest";
// @ts-expect-error The script is plain JavaScript.
import { saveGithub } from "../scripts/save-github.mjs";

const user = {
  login: "llegaspo",
  contributionsCollection: { contributionCalendar: { totalContributions: 321, weeks: [{}] } },
};
const answers = (...replies: (() => Response)[]) => {
  const send = vi.fn(async () => (replies.length > 1 ? replies.shift()! : replies[0])());
  vi.stubGlobal("fetch", send);
  return send;
};
const target = () => join(mkdtempSync(join(tmpdir(), "github-")), "github.json");
const save = (file: string) => saveGithub(file, "key", { wait: 0 });

afterEach(() => vi.unstubAllGlobals());

test("saves the profile in the shape the GitHub page reads", async () => {
  const send = answers(() => Response.json({ data: { user } }));
  const file = target();
  await save(file);
  expect(JSON.parse(readFileSync(file, "utf8"))).toEqual({ data: { user } });
  const [url, request] = send.mock.calls[0] as unknown as [string, { headers: Record<string, string>; body: string }];
  expect(url).toBe("https://api.github.com/graphql");
  expect(request.headers.Authorization).toBe("Bearer key");
  expect(JSON.parse(request.body).variables).toEqual({ login: "llegaspo" });
});

test("tries again when GitHub is briefly down", async () => {
  const send = answers(
    () => new Response("down", { status: 502 }),
    () => Response.json({ data: { user } }),
  );
  const file = target();
  await save(file);
  expect(send).toHaveBeenCalledTimes(2);
  expect(readFileSync(file, "utf8")).toContain("llegaspo");
});

for (const [name, reply] of [
  ["a refused key", () => Response.json({ message: "Bad credentials" }, { status: 401 })],
  ["an error", () => Response.json({ errors: [{ message: "No access" }], data: { user } })],
  ["no profile", () => Response.json({ data: { user: null } })],
  ["no contributions", () => Response.json({ data: { user: { ...user, contributionsCollection: null } } })],
] as const) {
  test(`saves nothing after ${name}`, async () => {
    const send = answers(reply);
    const file = target();
    await expect(save(file)).rejects.toThrow();
    expect(send).toHaveBeenCalledTimes(3);
    expect(readdirSync(join(file, ".."))).toEqual([]);
  });
}

test("asks for a key before calling GitHub", async () => {
  const send = answers(() => Response.json({}));
  await expect(saveGithub(target(), "")).rejects.toThrow("GITHUB_TOKEN");
  expect(send).not.toHaveBeenCalled();
});
