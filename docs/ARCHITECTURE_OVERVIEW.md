# Architecture Overview

## Initial architecture

```text
Browser (React + Vite)
        |
        | HTTPS / same-origin API requests
        v
Vercel Functions (server-side TypeScript)
        |
        | server-only DATABASE_URL
        v
PostgreSQL
```

## Local development

```text
Browser
  |-- Vite dev server (React UI)
  `-- Vercel CLI local runtime (`vercel dev`) for /api functions
                 |
                 v
          Local PostgreSQL
```

`npm run dev` is frontend-only. Use `npm run dev:vercel` to run the application with Vercel Functions locally. The API health endpoint requires a valid `DATABASE_URL`.

## Vercel preview

Vercel can deploy the Vite output and the root-level `api/` functions. A database running only on the developer's computer is not reachable from a Vercel deployment. A remote PostgreSQL host is required before database-backed preview tests.

## Security boundaries

- Browser code may contain only public configuration.
- Server environment variables contain database credentials.
- The server validates every request and authorizes every protected operation.
- PostgreSQL uses a limited application role for normal runtime operations.
- Booking conflicts must eventually be protected by database constraints/transactions, not only frontend checks.

## Deliberately not selected yet

Authentication/session library, remote PostgreSQL provider, final schema, email/push provider, 2.5D renderer, 3D asset repository and upload/storage provider remain open.
