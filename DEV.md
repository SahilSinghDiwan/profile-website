# Local development (Docker, hot-reload)

All build tools run inside containers — nothing is installed on the host.

## Prereqs

- Docker Desktop / Docker Engine + Compose v2
- A `.env` at repo root with:
  ```
  TURNSTILE_SITE_KEY=...
  TURNSTILE_SECRET_KEY=...
  ```

## First run

```bash
docker compose up --build
```

- Frontend: http://localhost:5173 (Vite + HMR)
- API:      http://localhost:8787 (Wrangler dev, hot reload)

Source is bind-mounted; edits on host trigger reload inside the container.

## Tests

Frontend:
```bash
docker compose run --rm web npm test
```

API (Cloudflare Worker, Miniflare pool):
```bash
docker compose run --rm api npm test
```

The Worker tests use `@cloudflare/vitest-plugin` and never contact Cloudflare. `wrangler dev` does:
the AI binding is remote, so the `api` container needs `CLOUDFLARE_API_TOKEN`, or run it with `--local`
(everything except chat works).

CI (`.github/workflows/ci.yml`) runs both test suites and the site build on every push to `main` or `dev`
and on pull requests.

## GitHub project list

`vite build` fetches the public repo list anonymously. When that fails, it uses the committed copy in
`src/data/github-repos.json`, which the dev server and tests always use. Refresh the copy with:

```bash
docker compose run --rm --no-deps web npm run repos:refresh
```

To hide a repo, add its name to `EXCLUDED` in `vite.github-repos.ts`, then refresh.

## Adding deps (host has no Node — always go through the container)

```bash
docker compose run --rm web npm install <pkg>
docker compose run --rm api  npm install <pkg>
```

## Layout

```
profile-website/
├── src/                # Vite React app (frontend)
├── api/                # Cloudflare Worker (sibling to src/)
├── data/               # Resume PDF + resume.md (corpus source for RAG)
├── docker-compose.yml
├── Dockerfile.web
└── Dockerfile.api
```
