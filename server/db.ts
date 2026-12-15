import { Pool } from 'pg';

let pool: Pool | undefined;

/**
 * Create one small pool per warm serverless function instance.
 * The database URL is server-only and must never use a VITE_ prefix.
 */
export function getDatabasePool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not configured');
  }

  if (!pool) {
    const configuredMax = Number.parseInt(process.env.PG_POOL_MAX ?? '2', 10);
    const max = Number.isFinite(configuredMax) ? Math.min(Math.max(configuredMax, 1), 5) : 2;
    const sslEnabled = process.env.DATABASE_SSL === 'true';
    const rejectUnauthorized = process.env.DATABASE_SSL_REJECT_UNAUTHORIZED !== 'false';

    pool = new Pool({
      connectionString,
      max,
      connectionTimeoutMillis: 5_000,
      idleTimeoutMillis: 10_000,
      ...(sslEnabled ? { ssl: { rejectUnauthorized } } : {}),
    });
  }

  return pool;
}
