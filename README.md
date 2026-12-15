# College Facility Management System

A college-specific facility booking, event coordination, facility administration and Lost & Found platform.

> **Current state:** Initial React + Vite project foundation only. This is not yet a live booking system. The four initial facilities are listed as setup records; no real capacity, equipment, availability or booking data has been entered.

## Confirmed project decisions

| Area | Decision |
|---|---|
| Frontend | React + Vite + TypeScript |
| Initial database | Local PostgreSQL |
| Supabase | Deferred; not part of the initial build |
| Backend approach | Server-side API routes using Vercel Functions |
| First deployment target | Vercel preview deployment |
| Account provisioning | Administrator creates and assigns individual accounts |
| Initial facilities | Two computer labs, one seminar hall, one auditorium (AVT) |
| Operating days | Monday to Saturday; Sunday is unavailable |
| Delivery format | ZIP repository for local work and patch-based development |

## Requirements documents

- [`PROJECT_MASTER_DOCUMENT.md`](./PROJECT_MASTER_DOCUMENT.md) — full project understanding, objectives, architecture, scope and development sequence.
- [`REQUIREMENTS.md`](./REQUIREMENTS.md) — functional requirements and expected behaviour.
- [`SECURITY.md`](./SECURITY.md) — security baseline and safeguards.
- [`TECHNICAL_DECISIONS.md`](./TECHNICAL_DECISIONS.md) — confirmed decisions, constraints and open questions.
- [`DEVELOPMENT_CHECKLIST.md`](./DEVELOPMENT_CHECKLIST.md) — grouped, practical checklist.
- [`PATCH_WORKFLOW.md`](./PATCH_WORKFLOW.md) — how to continue development using small patches with ChatGPT.
- [`CHANGELOG.md`](./CHANGELOG.md) — project foundation and later changes.

## Requirements

- Node.js **22.12 or newer** (22 LTS recommended for this foundation).
- PostgreSQL installed locally for backend/database testing.
- npm.
- A Vercel account and Vercel CLI for testing Vercel Functions locally or deploying previews.

Vite's current guide lists Node.js 20.19+ or 22.12+ as the minimum supported versions: https://vite.dev/guide/.

## First-time setup

1. Extract the ZIP to a normal development folder.
2. Open a terminal in the extracted `college-facility-management` folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a local PostgreSQL role and database using the instructions below.
5. Copy `.env.example` to `.env.local` and set your local PostgreSQL password. Do not commit `.env.local`.
6. Start the frontend-only Vite server:

   ```bash
   npm run dev
   ```

7. Open the local URL printed by Vite.

### Create the local development database

After installing PostgreSQL, open PowerShell in the project folder and run:

```powershell
psql -U postgres -d postgres -f database/local-setup.sql
psql -U postgres -d postgres
```

At the `psql` prompt, set a password for the application role (the password is entered interactively, not stored in the SQL file):

```sql
\password college_app
\q
```

Then put that same password into the `DATABASE_URL` value in `.env.local`. The app role is a normal login role, not a PostgreSQL superuser. The SQL file only creates the role and an empty database; application tables will be added later through reviewed migrations.

The Vite-only command serves the React shell; it does not execute the `/api` Vercel Functions. To test the API and its PostgreSQL health check together, install/use the Vercel CLI and run:

```bash
npm run dev:vercel
```

The Vercel CLI may ask you to sign in or link the folder to a Vercel project. The local PostgreSQL server remains on your computer and is accessed by the local Vercel development process.

## Check the foundation

```bash
npm run typecheck
npm run build
```

For the database health check, with PostgreSQL running and `.env` configured, use `npm run dev:vercel` and open `/api/health`. A successful response confirms only that the API can connect to PostgreSQL; it does not mean booking/authentication modules exist.

## Important Vercel / local PostgreSQL distinction

A Vercel-hosted deployment cannot connect to PostgreSQL running only on your desktop or laptop. The first Vercel preview can demonstrate the frontend shell. To test database-backed features on Vercel, a separately hosted PostgreSQL database (or another securely reachable database service) will be required. That hosting choice is intentionally deferred. Supabase is also deferred and is not assumed.

## Development approach

Work module by module. Before each patch, establish the current Git state, current checklist state, expected behaviour and tests. Apply a patch, run checks, review the diff and only then continue. Do not replace the entire project for a small feature.

## Current implementation boundary

Included now:
- React + Vite + TypeScript starter.
- Responsive dark dashboard shell inspired by the supplied reference.
- Initial four-facility directory cards.
- Navigation placeholders clearly marked as not implemented.
- Vercel Function database-health endpoint and PostgreSQL pool helper.
- Vercel build configuration and basic response security headers.
- Project documentation and checklist.

Not implemented yet:
- Real authentication, user creation or role enforcement.
- Booking creation, approval or calendar data.
- Tentative reservations, shared-space logic, watchlists or overstay handling.
- Email, browser push or in-app notification delivery.
- Facility editing, maintenance workflows or Lost & Found records.
- 2.5D models or rendering engine.
- Production database schema and migrations.

These boundaries are deliberate; do not present the placeholder UI as a working system.
