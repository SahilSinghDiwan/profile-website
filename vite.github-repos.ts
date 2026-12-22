import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import type { Repo } from "./src/types";

const VIRTUAL_ID = "virtual:github-repos";
const RESOLVED_ID = "\0" + VIRTUAL_ID;
const FALLBACK_FILE = "src/data/github-repos.json";
const REPOS_URL = "https://api.github.com/users/SahilSinghDiwan/repos?sort=updated&per_page=100";
const TIMEOUT_MS = 10_000;

/** Repos never listed on the site. Forks are always left out. */
const EXCLUDED = new Set([
  "profile-website",
  "test",
  "ml_demo_project",
  "SahilSinghDiwan",
  "sticker-store-website",
]);

type FetchLike = (url: string, init: RequestInit) => Promise<Response>;

const text = (v: unknown): string | null => (typeof v === "string" && v ? v : null);
const webUrl = (v: unknown): string | null => (/^https?:\/\//.test(String(v)) ? String(v) : null);

/** Validates GitHub's reply and keeps only the fields the site shows. Throws if it is unusable. */
export function toRepoList(raw: unknown): Repo[] {
  if (!Array.isArray(raw)) throw new Error("reply is not a list");
  const list = raw
    .filter((r) => !r.fork && !r.private && !EXCLUDED.has(r.name))
    .map((r): Repo => {
      const name = text(r.name);
      const html_url = webUrl(r.html_url);
      if (!name || !html_url) throw new Error("reply has a malformed entry");
      return {
        name,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        description: text(r.description),
        html_url,
        language: text(r.language),
        topics: Array.isArray(r.topics) ? r.topics.map(String) : [],
        stargazers_count: Number(r.stargazers_count) || 0,
        updated_at: text(r.updated_at) ?? "",
        homepage: webUrl(r.homepage),
      };
    });
  if (list.length === 0) throw new Error("reply has no repositories");
  return list;
}

/** Asks GitHub anonymously; on any failure returns the committed list, so the build never breaks. */
export async function loadRepos(fallback: Repo[], fetchImpl: FetchLike, warn: (msg: string) => void): Promise<Repo[]> {
  try {
    const res = await fetchImpl(REPOS_URL, {
      headers: { "User-Agent": "profile-website-build", Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return toRepoList(await res.json());
  } catch (err) {
    warn(`GitHub list unavailable (${err instanceof Error ? err.message : err}); using ${FALLBACK_FILE}`);
    return fallback;
  }
}

/**
 * virtual:github-repos: the public repo list, fetched once during `vite build`.
 * The dev server and the tests always use the committed list. Refresh it with `npm run repos:refresh`.
 */
export function githubRepos(): Plugin {
  let root = process.cwd();
  let isBuild = false;
  return {
    name: "github-repos",
    configResolved(cfg) {
      root = cfg.root;
      isBuild = cfg.command === "build";
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null;
    },
    async load(id) {
      if (id !== RESOLVED_ID) return null;
      const fallback = JSON.parse(fs.readFileSync(path.join(root, FALLBACK_FILE), "utf8")) as Repo[];
      const repos = isBuild ? await loadRepos(fallback, fetch, (m) => this.warn(m)) : fallback;
      return `export default ${JSON.stringify(repos)};`;
    },
  };
}
