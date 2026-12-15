# Technical references checked while creating the foundation

These links document the initial tool/platform assumptions. Re-check them when changing major versions or deployment configuration.

- Vite Getting Started and Node.js compatibility: https://vite.dev/guide/
- Vercel — Vite deployment: https://vercel.com/docs/frameworks/frontend/vite
- Vercel — Vercel Functions with Vite / root `api` directory: https://vercel.com/docs/frameworks/frontend/vite
- Vercel — local Functions testing with `vercel dev`: https://vercel.com/docs/cli/dev
- Vercel — connection pooling guidance for Functions: https://vercel.com/kb/guide/connection-pooling-with-functions
- Vercel — environment variables: https://vercel.com/docs/environment-variables
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- node-postgres (`pg`) documentation and package: https://node-postgres.com/ and https://www.npmjs.com/package/pg

Package versions checked on 16 December 2026 for the initial manifest include React 19.3.1, React DOM 19.3.1, Vite 8.4.2, `@vitejs/plugin-react` 6.3.1, TypeScript 7.0.2, `pg` 8.23.1 and `@vercel/node` 36.0.0. Relevant npm pages: https://www.npmjs.com/package/react, https://www.npmjs.com/package/react-dom, https://www.npmjs.com/package/vite, https://www.npmjs.com/package/@vitejs/plugin-react, https://www.npmjs.com/package/typescript, https://www.npmjs.com/package/pg and https://www.npmjs.com/package/@vercel/node.

The package manifest uses current stable release lines checked on 16 December 2026. This environment could not reach the npm registry during artifact creation, so dependencies have not been installed and no `package-lock.json` could be generated here. Run `npm install` on the development machine to resolve dependencies and create the lock file before committing the first code baseline.
