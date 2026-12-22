// Rewrites the committed fallback list used when GitHub cannot be reached during a build.
import fs from "node:fs";
import { loadRepos } from "../vite.github-repos.ts";

const repos = await loadRepos([], fetch, (msg) => {
  throw new Error(msg);
});
fs.writeFileSync(new URL("../src/data/github-repos.json", import.meta.url), JSON.stringify(repos, null, 2) + "\n");
console.log(`Saved ${repos.length} repositories`);
