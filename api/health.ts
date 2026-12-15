
import { getDatabasePool } from '../server/db';

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  additionalHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...additionalHeaders,
    },
  });
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== 'GET') {
      return jsonResponse(
        { ok: false, error: 'Method not allowed' },
        405,
        { Allow: 'GET' },
      );
    }

    try {
      await getDatabasePool().query('SELECT 1');

      return jsonResponse({
        ok: true,
        service: 'college-facility-management-api',
        database: 'connected',
      });
    } catch {
      return jsonResponse(
        {
          ok: false,
          service: 'college-facility-management-api',
          database: 'not-connected',
          message: 'Database is not configured or is currently unavailable.',
        },
        503,
      );
    }
  },
};
