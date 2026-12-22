import { describe, it, expect, vi } from "vitest";
import fallback from "../data/github-repos.json";
import { loadRepos, toRepoList } from "../../vite.github-repos";

const raw = (over: Record<string, unknown> = {}) => ({
  name: "Real_Repo",
  description: "ok",
  html_url: "https://github.com/SahilSinghDiwan/Real_Repo",
  language: "TypeScript",
  topics: ["rag"],
  stargazers_count: 3,
  updated_at: "2025-01-01T00:00:00Z",
  homepage: "",
  fork: false,
  private: false,
  owner: { login: "SahilSinghDiwan" },
  ...over,
});
const reply = (body: unknown, status = 200) => vi.fn(async () => Response.json(body, { status }));
const quiet = () => {};

describe("build-time GitHub repo list", () => {
  it("keeps only the displayed fields, and drops forks, private repos and this site", () => {
    const list = toRepoList([
      raw(),
      raw({ name: "forked", fork: true }),
      raw({ name: "secret", private: true }),
      raw({ name: "profile-website" }),
    ]);
    expect(list).toEqual([
      {
        name: "Real_Repo",
        slug: "real-repo",
        description: "ok",
        html_url: "https://github.com/SahilSinghDiwan/Real_Repo",
        language: "TypeScript",
        topics: ["rag"],
        stargazers_count: 3,
        updated_at: "2025-01-01T00:00:00Z",
        homepage: null,
      },
    ]);
  });

  it("leaves the hidden repositories out of both the live and the committed list", () => {
    const hidden = ["test", "ml_demo_project", "SahilSinghDiwan", "sticker-store-website"];
    const live = toRepoList([raw(), ...hidden.map((name) => raw({ name }))]);
    expect(live.map((r) => r.name)).toEqual(["Real_Repo"]);
    expect(fallback.filter((r) => hidden.includes(r.name))).toEqual([]);
  });

  it("drops links that are not http(s)", () => {
    expect(toRepoList([raw({ homepage: "javascript:alert(1)" })])[0].homepage).toBeNull();
    expect(() => toRepoList([raw({ html_url: "javascript:alert(1)" })])).toThrow();
  });

  it("uses the live list when GitHub answers", async () => {
    const list = await loadRepos(fallback, reply([raw()]), quiet);
    expect(list.map((r) => r.name)).toEqual(["Real_Repo"]);
  });

  it.each([
    ["rate limit", reply({ message: "API rate limit exceeded" }, 403)],
    ["server error", reply({}, 502)],
    ["non-array body", reply({ message: "odd" })],
    ["empty list", reply([])],
    ["malformed entry", reply([{ name: 1 }])],
    ["invalid JSON", vi.fn(async () => new Response("<html>"))],
    ["network failure", vi.fn(async () => { throw new TypeError("fetch failed"); })],
  ])("uses the committed list on %s", async (_name, fetchImpl) => {
    const warn = vi.fn();
    expect(await loadRepos(fallback, fetchImpl, warn)).toEqual(fallback);
    expect(warn).toHaveBeenCalledOnce();
  });

  it("sends no credentials", async () => {
    const fetchImpl = vi.fn(async (_url: string, _init: RequestInit) => Response.json([raw()]));
    await loadRepos(fallback, fetchImpl, quiet);
    const headers = new Headers(fetchImpl.mock.calls[0][1].headers);
    expect(headers.has("authorization")).toBe(false);
  });
});
