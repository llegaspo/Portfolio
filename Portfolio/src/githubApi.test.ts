import { afterEach, expect, test, vi } from "vitest";
// @ts-expect-error The Vercel function is plain JavaScript.
import handler from "../api/github.js";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

test("visitor text never reaches the GitHub query", async () => {
  const attack = 'x") { login } }';
  const send = vi.fn(async () => Response.json({ data: {} }));
  vi.stubEnv("GITHUB_TOKEN", "test");
  vi.stubGlobal("fetch", send);
  const response = { status: () => response, json: (body: unknown) => body };

  await handler({ query: { username: attack } }, response);

  const [, request] = send.mock.calls[0] as unknown as [string, { body: string }];
  const { query, variables } = JSON.parse(request.body);
  expect(query).not.toContain(attack);
  expect(variables).toEqual({ login: "llegaspo" });
});
