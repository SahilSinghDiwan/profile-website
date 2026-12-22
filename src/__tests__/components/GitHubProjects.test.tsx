import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { GitHubProjects } from "../../components/GitHubProjects";
import fallback from "../../data/github-repos.json";

afterEach(() => vi.restoreAllMocks());

describe("GitHubProjects", () => {
  it("renders one card per repo from the build-time list, without any request", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<GitHubProjects />);

    expect(fallback.length).toBeGreaterThan(0);
    for (const repo of fallback) {
      expect(screen.getByRole("heading", { name: repo.name })).toBeInTheDocument();
    }
    expect(screen.getAllByRole("link", { name: "GitHub" })).toHaveLength(fallback.length);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("never shows a loading, retry or error state", () => {
    const { container } = render(<GitHubProjects />);
    expect(screen.queryByText(/retry|upstream_error|failed/i)).not.toBeInTheDocument();
    expect(container.querySelector('[aria-busy="true"]')).toBeNull();
  });
});
