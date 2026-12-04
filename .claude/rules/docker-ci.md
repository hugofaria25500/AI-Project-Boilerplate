---
paths:
  - "infra/**"
  - "**/Dockerfile*"
  - "compose*.yml"
  - ".github/**"
---

# Docker & CI rules

## Docker
- Dev: `compose.yml` at the root starts everything. Prod: `compose.prod.yml` uses the production images.
- Production images are **multi-stage**: build stage (JDK/Node) → small runtime (`eclipse-temurin:25-jre-alpine` / `nginx-unprivileged` alpine). Not distroless: health checks need `wget` (ADR 0004).
- Runtime stages run `apk upgrade --no-cache` to pick up OS security fixes.
- Run as a **non-root** user. No secrets baked into images (`ARG`/`ENV` with secrets is forbidden) — inject at runtime.
- Pin base image versions (`eclipse-temurin:25-jdk`, never `latest`).
- Order layers for cache: copy dependency manifests (`pom.xml`, `package.json`, lockfile) → install deps → copy source → build.
- Every service has a `healthcheck`; dependents use `depends_on: condition: service_healthy`. Health checks call `127.0.0.1`, not `localhost` (Alpine resolves it to IPv6 first).
- Keep a `.dockerignore` next to each build context.
- Dockerfiles live in `infra/<service>/`; the build context is the service folder.
- Dev (`compose.yml`) works without `.env`: dev-only credentials are inline, ports overridable (`APP_PORT`...). Prod (`compose.prod.yml`) takes every secret from `.env` with `${VAR:?message}` so it fails fast.

## CI (GitHub Actions)
- Workflows in `.github/workflows/`. Every PR runs: lint + format check, type check, unit + integration tests, build, E2E, dependency scan (Trivy: lockfiles + built images), secret scan (gitleaks), PR title check (commitlint). A weekly run re-checks everything.
- Jobs are split by area (`backend`, `frontend`, `e2e`, `security`) and only run when relevant paths change. A change to the workflow runs everything.
- CI fails if `docs/api/openapi.json` or the generated API client is out of date.
- Cache dependencies (Maven `~/.m2`, pnpm store).
- Pin GitHub's own actions to a major version (`actions/checkout@v7`); pin third-party actions to a **commit SHA** with the version in a comment.
- Workflows use least-privilege `permissions:` (default `contents: read`).
- Secrets only via GitHub Secrets; never echo them.
- A red CI blocks the merge. Don't disable a check to get green — fix the cause.

## Git hooks
- Installed by `pnpm install` at the repo root (simple-git-hooks + lint-staged + commitlint, all plain Node — see ADR 0004).
- pre-commit: Prettier + ESLint on staged frontend files, Spotless on Java, gitleaks if installed. commit-msg: Conventional Commits.
- Keep hooks fast (staged files only); the full checks belong in CI. Never skip them — fix what they report.
