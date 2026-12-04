# AI Project Boilerplate

A full-stack starting point built for **AI-assisted development**: the stack is wired end to end, and the rules, agents, skills and hooks that make Claude Code work like a disciplined senior developer are already in place.

**Clone it → run `/init-project` → start building features.**

| Layer | Tech |
|---|---|
| Frontend | React · TypeScript · Vite · Tailwind CSS · shadcn/ui · TanStack Query · React Router · React Hook Form + Zod · i18next |
| Backend | Java 25 · Spring Boot 4 · Spring Security (JWT) · Spring Data JPA · Flyway · MapStruct · springdoc OpenAPI |
| Database | PostgreSQL |
| Quality | JUnit 5 · Testcontainers · Vitest · Testing Library · Playwright · ESLint · Prettier · Spotless · Checkstyle |
| Infra | Docker · Docker Compose · GitHub Actions |

> **Status:** under construction, built in phases.
> ✅ Phase 1 — rules, AI setup and docs · ✅ Phase 2 — backend · ✅ Phase 3 — frontend · ✅ Phase 4 — Docker, CI, E2E · ⏳ Phase 5 — end-to-end verification

## Prerequisites
- Java 25, Node 24 + pnpm, Docker Desktop, Git
- [Claude Code](https://docs.claude.com/en/docs/claude-code)

## Quick start
```bash
docker compose up --build       # database + API + web app
```
Open http://localhost:3000 and log in with **demo@example.com / Password123!**

| Next | |
|---|---|
| Work with hot reload | [Docker guide](docs/guides/docker.md#pick-a-mode) |
| Backend details | [backend/README.md](backend/README.md) |
| Frontend details | [frontend/README.md](frontend/README.md) |
| What CI checks | [.github/workflows/ci.yml](.github/workflows/ci.yml) |

## Starting a new project from this boilerplate
```bash
gh repo create my-project --template hugofaria25500/AI-Project-Boilerplate --private --clone
cd my-project
claude
> /init-project my-project com.mycompany.myproject
```
Then follow the [new project checklist](docs/guides/new-project.md) (GitHub settings, first feature, tips).

## Repository layout
```
backend/      Spring Boot API
frontend/     React SPA
infra/        Docker and nginx config
docs/         Guides, decisions (ADRs), feature specs
.claude/      AI rules, agents, skills, hooks
CLAUDE.md     Briefing Claude reads at the start of every session
```

## Learn more
- [How it all works](docs/guides/how-it-works.md) — guided tour of every technology and why it was chosen
- [docs/README.md](docs/README.md) — documentation index
- [Development workflow](docs/guides/development-workflow.md) — how features and fixes are built
- [AI setup](docs/guides/ai-setup.md) — how rules, agents, skills and hooks work
- [ADR 0001](docs/adr/0001-baseline-stack-and-conventions.md) — every stack decision in one page
