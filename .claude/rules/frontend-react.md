---
paths:
  - "frontend/**"
---

# Frontend rules — React + TypeScript

## Folder structure
```
frontend/src/
├── main.tsx                 # entry point
├── app/                     # app shell: providers, router, layouts, error boundary
├── api/
│   ├── generated/           # ← orval output from OpenAPI. NEVER edit by hand
│   └── http-client.ts       # fetch wrapper: base URL, auth header, refresh, correlation-id
├── components/
│   ├── ui/                  # shadcn/ui primitives (Button, Input, Dialog...)
│   └── <shared>.tsx         # shared app components (PageHeader, EmptyState...)
├── features/
│   └── projects/            # ← reference feature: copy this shape
│       ├── components/      # feature-only components
│       ├── hooks/           # feature hooks wrapping generated queries
│       ├── pages/           # route components (ProjectListPage.tsx)
│       ├── schemas.ts       # Zod schemas for forms
│       ├── routes.tsx       # feature routes
│       └── index.ts         # public API of the feature
├── hooks/                   # shared hooks
├── i18n/                    # i18next setup + locales/<lang>/<namespace>.json
├── lib/                     # pure utils (cn, formatters)
├── stores/                  # Zustand stores (client state only)
└── styles/                  # globals.css with design tokens
```
- A feature imports from `components/`, `hooks/`, `lib/`, `api/` and other features **only via their `index.ts`**.
- Use the `@/` path alias (`@/components/ui/button`), not long relative paths (`../../../`).

## TypeScript
- `strict: true`, plus `noUncheckedIndexedAccess`. No `any` — use `unknown` and narrow. No `@ts-ignore` (use `@ts-expect-error` with a reason, if ever).
- `type` for props and unions; `interface` only when extending is needed. Be consistent within a file.
- API types come from the generated client — never redefine them by hand.
- Prefer named exports. Default export only where a tool requires it.

## Components
- Function components only. One exported component per file; the file name equals the component name.
- Props typed as `type XProps = { ... }`. Destructure in the signature.
- Keep components small: if JSX goes past ~100 lines or has several responsibilities, extract.
- Pages compose; components render; hooks hold logic. Business logic doesn't live in JSX.
- No inline `style={{}}` — use Tailwind classes (see `frontend-styling.md`).
- Conditional classes via `cn()` (clsx + tailwind-merge).
- Lists need a stable `key` (the entity id, never the array index for dynamic lists).

## State — where things live
| Kind of state | Tool |
|---|---|
| Server data (anything from the API) | **TanStack Query** (via generated hooks) |
| Form state | **React Hook Form** |
| URL state (filters, page, tabs) | **Search params** (React Router) |
| Global client state (theme, session user, sidebar) | **Zustand** store in `stores/` |
| Local UI state | `useState` / `useReducer` |

- Never copy server data into Zustand or `useState`. Query is the cache.
- After mutations, invalidate the related queries (or update the cache) — don't refetch manually.

## Data fetching
- Use the orval-generated hooks; wrap them in feature hooks when you need to add behavior (e.g. toasts, invalidation).
- Always handle the 3 states: **loading** (skeleton), **error** (message + retry), **empty** (EmptyState component).
- API errors are Problem Details; map `code` → i18n key via the shared `getErrorMessage()` helper.

## Forms
- React Hook Form + `zodResolver(schema)`. Schema in the feature's `schemas.ts`.
- Zod limits must match the backend (`max` length = DB column size).
- Show field errors under the field; disable the submit button while submitting; show server errors (409, 422) on the form.

## Routing
- React Router v7 (SPA mode). Each feature exports its routes; `app/router.tsx` assembles them.
- Pages are lazy-loaded (`lazy()`). Protected routes are wrapped by `RequireAuth`.

## Performance
- Don't optimize prematurely: `useMemo`/`useCallback` only for measurable issues or referential stability for deps.
- Lazy-load routes and heavy components. Images have explicit width/height.

## Tests
See `testing.md`. Component tests next to the file (`ProjectForm.test.tsx`). API mocked with MSW handlers in `src/test/handlers/`.
