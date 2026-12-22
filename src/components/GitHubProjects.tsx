import repos from "virtual:github-repos";
import { ProjectCarousel } from "./ProjectCarousel";

/** The list is built into the site (see vite.github-repos.ts), so there is nothing to load or fail here. */
export function GitHubProjects() {
  return <ProjectCarousel repos={repos} />;
}
