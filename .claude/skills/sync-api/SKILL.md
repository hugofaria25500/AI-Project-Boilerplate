---
name: sync-api
description: Regenerate the frontend TypeScript API client (orval) from the backend OpenAPI spec and fix any resulting type errors. Use after any backend endpoint or DTO change, or when frontend API types are out of date.
---

# Sync the API client

1. Make sure the backend is running (`docker compose up backend` or `cd backend && ./mvnw spring-boot:run`) and `http://localhost:8080/v3/api-docs` responds.
2. Regenerate: `cd frontend && pnpm api:generate`.
   This rewrites `frontend/src/api/generated/` — never edit those files by hand.
3. Review the diff of `src/api/generated/`: are the changes the ones you expected? Unexpected changes mean the backend contract changed unintentionally — investigate.
4. Run `pnpm typecheck` and fix every usage broken by the new contract.
5. Run `pnpm test`.
6. Commit the generated client in the **same PR** as the backend change: `chore(api): regenerate client`.
