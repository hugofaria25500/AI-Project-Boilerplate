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
- Production images are **multi-stage**: build stage (JDK/Node) → small runtime (distroless JRE / nginx-alpine).
- Run as a **non-root** user. No secrets baked into images (`ARG`/`ENV` with secrets is forbidden) — inject at runtime.
- Pin base image versions (`eclipse-temurin:25-jdk`, never `latest`).
- Order layers for cache: copy dependency manifests (`pom.xml`, `package.json`, lockfile) → install deps → copy source → build.
- Every service has a `healthcheck`; dependents use `depends_on: condition: service_healthy`.
- Keep a `.dockerignore` next to each build context.
- Ports and credentials come from `.env` (see `.env.example`).

## CI (GitHub Actions)
- Workflows in `.github/workflows/`. Every PR runs: lint + format check, type check, unit + integration tests, build, dependency scan, secret scan.
- Jobs are split by area (`backend`, `frontend`, `e2e`, `security`) and only run when relevant paths change.
- Cache dependencies (Maven `~/.m2`, pnpm store).
- Pin third-party actions to a major version (`actions/checkout@v4`) — or a SHA for security-sensitive ones.
- Workflows use least-privilege `permissions:` (default `contents: read`).
- Secrets only via GitHub Secrets; never echo them.
- A red CI blocks the merge. Don't disable a check to get green — fix the cause.
