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
> ✅ Phase 1 — rules, AI setup and docs · ✅ Phase 2 — backend · ✅ Phase 3 — frontend · ⏳ Phase 4 — Docker, CI, E2E · ⏳ Phase 5 — end-to-end verification

## Prerequisites
- Java 25, Node 24 + pnpm, Docker Desktop, Git
- [Claude Code](https://docs.claude.com/en/docs/claude-code)

## Quick start
_Filled in once phases 2–4 are done._

## Starting a new project from this boilerplate
```bash
git clone <this-repo> my-project
cd my-project
claude
> /init-project my-project com.mycompany.myproject
```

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
- [docs/README.md](docs/README.md) — documentation index
- [Development workflow](docs/guides/development-workflow.md) — how features and fixes are built
- [AI setup](docs/guides/ai-setup.md) — how rules, agents, skills and hooks work
- [ADR 0001](docs/adr/0001-baseline-stack-and-conventions.md) — every stack decision in one page
