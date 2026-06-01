import type { APIRoute } from 'astro';
import type { RowDataPacket } from 'mysql2';
import { getPool } from '../../../lib/db';

export const POST: APIRoute = async () => {
  try {
    const [rows] = await getPool().query<RowDataPacket[]>('SELECT 1 AS ok');
    const ok = Array.isArray(rows) && rows[0]?.ok === 1;

    return new Response(
      JSON.stringify({
        success: true,
        message: ok
          ? 'API is working. Database connection healthy.'
          : 'API responded but database check returned unexpected result.',
        database: ok ? 'healthy' : 'unexpected',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: 'Database check failed', detail: String(err) }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
