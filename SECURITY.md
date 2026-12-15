# Security Baseline

Security is a core requirement. This document is a design baseline, not a claim that every safeguard is already implemented. The initial repository only includes basic response headers and a server-side PostgreSQL health check.

## 1. Authentication and accounts

- Every overseer must have an individual account. Shared credentials are not acceptable.
- Administrator-created account provisioning is the agreed starting model.
- Passwords must be stored using a modern adaptive password-hashing algorithm (prefer Argon2id where supported); never store plaintext or reversibly encrypted passwords.
- Use secure session management with expiry, rotation/revocation and logout invalidation.
- If cookie sessions are used, cookies should be `HttpOnly`, `Secure` in deployed environments and appropriately `SameSite`; implement CSRF protection for state-changing requests where required by the chosen design.
- Require or strongly consider MFA for overseers and account administrators.
- Protect login and account-management endpoints with rate limits and abuse monitoring.

## 2. Authorization

- Use a documented role/permission matrix.
- Enforce permissions in backend handlers for every read and write that is not public.
- Never rely on hiding a button or route in React as a security boundary.
- Check that a user is allowed to act on the specific facility/request, not merely that they are logged in.
- Keep an individual actor ID on approval/rejection, facility changes, account changes and overrides.
- A role change or account disable should take effect promptly, including session revocation where practical.

## 3. Database and API

- React must not connect directly to PostgreSQL.
- Keep `DATABASE_URL` and all secrets on the server. Do not prefix secrets with `VITE_` or expose them in browser bundles.
- Use a dedicated non-superuser database role for the running application. Use a separate migration/owner role for schema changes.
- Use parameterized SQL queries; never concatenate untrusted values into SQL.
- Validate request bodies, query parameters, identifiers, dates and time ranges on the server.
- Use database constraints and transactions for booking approval and overlap protection.
- Avoid returning SQL errors, stack traces, credentials, hostnames or internal details to end users.
- Set appropriate timeouts and connection-pool limits for serverless execution.
- Use encrypted TLS connections and verified certificates for remote databases.

## 4. Transport, browser and application security

- Deploy only over HTTPS/TLS.
- Keep dependencies current and review high-severity security advisories before releases.
- Use security headers; the starter includes `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and a restrictive `Permissions-Policy` in `vercel.json`.
- Define and test a Content Security Policy once external assets, model hosting and required browser connections are known.
- Restrict CORS to the actual application origins; do not use wildcard origins with credentials.
- Protect against XSS through safe rendering and validation; sanitize any intentionally supported rich text or uploaded content.
- Add CSRF protection where applicable to the session design.
- Limit upload types and sizes; validate image files and store uploads outside executable application paths.

## 5. Privacy and auditability

- Public schedules should show only information needed to understand facility, event label and timing.
- Do not expose personal phone numbers, private notes, student identifiers or claimant details on public pages.
- Keep an audit record of who performed sensitive actions and when.
- Restrict access to audit records; ordinary users must not be able to modify them.
- Define data retention and deletion rules with the college before launch.

## 6. Backups and operations

- Back up the database on a schedule appropriate to the college's risk tolerance.
- Encrypt backup files and restrict who can download/restore them.
- Test restoration to a separate environment; a backup that has never been restored is not proven.
- Document how to revoke a compromised account, rotate secrets and respond to suspected unauthorized access.
- Avoid using live student/staff data in development. Use synthetic or anonymized test data.

## 7. Local development and Vercel

- The local `.env` file is ignored by Git; only `.env.example` is committed.
- Local PostgreSQL should use a dedicated app user with limited privileges, not the PostgreSQL superuser.
- A desktop-local PostgreSQL instance is not reachable by a hosted Vercel function. Choose a secure hosted PostgreSQL endpoint before enabling database-backed preview/production features.
- Vercel environment variables must be set separately for Preview and Production. Do not copy secrets into code, screenshots, tickets or ChatGPT prompts.

## 8. Security acceptance gate before real users

- [ ] Role matrix approved by the college.
- [ ] Server-side authorization tests pass for every protected route.
- [ ] Users cannot impersonate another overseer or change actor identity in a request.
- [ ] No secrets appear in the frontend build or Git history.
- [ ] SQL injection and validation tests pass.
- [ ] Session/cookie, CSRF and rate-limit design reviewed.
- [ ] TLS and database certificate verification confirmed for hosted environments.
- [ ] Audit records are generated and access-controlled.
- [ ] Backup and restore test completed.
- [ ] Dependency and deployment security review completed.
