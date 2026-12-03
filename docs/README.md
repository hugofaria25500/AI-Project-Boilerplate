# Documentation

Start here. Everything is short and linked — read only what you need.

## Guides (how to)
| Guide | Read it when |
|---|---|
| [Development workflow](guides/development-workflow.md) | You're about to build a feature or fix a bug |
| [AI setup](guides/ai-setup.md) | You want to understand or change how Claude is configured (rules, agents, skills, hooks) |

## Decisions (why)
| | |
|---|---|
| [ADR index](adr/README.md) | Every technical decision and its reasoning |
| [ADR 0001 — Baseline stack](adr/0001-baseline-stack-and-conventions.md) | The full stack and conventions in one page |

## Features (what)
| | |
|---|---|
| [Feature specs](features/README.md) | One spec per feature, written before coding |

## Rules (the standards)
The coding rules live in [`.claude/rules/`](../.claude/rules/) and are the single source of truth for humans **and** AI:

| Topic | File |
|---|---|
| General principles, naming, definition of done | [general.md](../.claude/rules/general.md) |
| Git & PRs | [git.md](../.claude/rules/git.md) |
| Security | [security.md](../.claude/rules/security.md) |
| Testing | [testing.md](../.claude/rules/testing.md) |
| Documentation | [documentation.md](../.claude/rules/documentation.md) |
| Backend (Java/Spring) | [backend-java.md](../.claude/rules/backend-java.md) |
| REST API | [backend-api.md](../.claude/rules/backend-api.md) |
| Database | [database.md](../.claude/rules/database.md) |
| Frontend (React/TS) | [frontend-react.md](../.claude/rules/frontend-react.md) |
| Styling & design system | [frontend-styling.md](../.claude/rules/frontend-styling.md) |
| Docker & CI | [docker-ci.md](../.claude/rules/docker-ci.md) |
