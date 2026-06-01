import type { APIRoute } from 'astro';
import { logger } from '../../lib/logger';

const startTime = Date.now();

export const GET: APIRoute = async () => {
  const checks: Record<string, { status: 'ok' | 'error'; latency?: number; detail?: string }> = {};

  const dbStart = Date.now();
  try {
    const { query, getPoolStats } = await import('../../lib/db');
    await query('SELECT 1', []);
    checks.database = {
      status: 'ok',
      latency: Date.now() - dbStart,
      ...getPoolStats(),
    };
  } catch (err) {
    checks.database = {
      status: 'error',
      latency: Date.now() - dbStart,
      detail: err instanceof Error ? err.message : 'Unknown error',
    };
    logger.error('Health', 'Database check failed', err);
  }

  const mem = process.memoryUsage();
  const allOk = Object.values(checks).every((c) => c.status === 'ok');

  const body = {
    status: allOk ? 'healthy' : 'degraded',
    uptime: Math.floor((Date.now() - startTime) / 1000),
    timestamp: new Date().toISOString(),
    node: process.version,
    env: process.env.NODE_ENV || 'production',
    memory: {
      heapUsed: `${Math.round(mem.heapUsed / 1024 / 1024)}MB`,
      heapTotal: `${Math.round(mem.heapTotal / 1024 / 1024)}MB`,
      rss: `${Math.round(mem.rss / 1024 / 1024)}MB`,
    },
    checks,
  };

  return new Response(JSON.stringify(body, null, 2), {
    status: allOk ? 200 : 503,
    headers: { 'Content-Type': 'application/json' },
  });
};
