import mysql from 'mysql2/promise';
import type { Pool, RowDataPacket, ResultSetHeader } from 'mysql2/promise';
import { logger } from './logger';

const POOL_LIMIT = Number(process.env.CMS_MYSQL_POOL_LIMIT) || 10;

let pool: Pool | null = null;

export function getPool(): Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.CMS_MYSQL_HOST || 'localhost',
      port: Number(process.env.CMS_MYSQL_PORT) || 3306,
      user: process.env.CMS_MYSQL_USER || 'root',
      password: process.env.CMS_MYSQL_PASSWORD || '',
      database: process.env.CMS_MYSQL_DATABASE || 'springbok',
      waitForConnections: true,
      connectionLimit: POOL_LIMIT,
      queueLimit: 0,
      charset: 'utf8mb4',
    });

    pool.on('connection', () => logger.debug('DB', 'New connection acquired'));
    pool.on('release', () => logger.debug('DB', 'Connection released'));

    pool.on('acquire', () => {
      logger.debug('DB', 'Connection acquired from pool');
    });

    pool.on('enqueue', () => {
      logger.warn('DB', 'Query queued — all connections in use');
    });
  }
  return pool;
}

export async function query<T extends RowDataPacket>(
  sql: string,
  params?: unknown[],
): Promise<T[]> {
  const start = Date.now();
  try {
    const conn = getPool();
    const [rows] = await conn.execute<T[]>({ sql, values: params as never });
    const elapsed = Date.now() - start;
    if (elapsed > 1000) {
      logger.warn('DB', `Slow query (${elapsed}ms)`, sql.slice(0, 120));
    }
    logger.debug('DB', `Query OK (${elapsed}ms)`, sql.slice(0, 80));
    return rows;
  } catch (err) {
    const elapsed = Date.now() - start;
    logger.error('DB', `Query failed (${elapsed}ms)`, err);
    throw err;
  }
}

export async function execute(
  sql: string,
  params?: unknown[],
): Promise<ResultSetHeader> {
  const start = Date.now();
  try {
    const conn = getPool();
    const [result] = await conn.execute<ResultSetHeader>({ sql, values: params as never });
    const elapsed = Date.now() - start;
    if (elapsed > 1000) {
      logger.warn('DB', `Slow execute (${elapsed}ms)`, sql.slice(0, 120));
    }
    logger.debug('DB', `Execute OK (${elapsed}ms)`, sql.slice(0, 80));
    return result;
  } catch (err) {
    const elapsed = Date.now() - start;
    logger.error('DB', `Execute failed (${elapsed}ms)`, err);
    throw err;
  }
}

export function getPoolStats(): { active: number | string; idle: number | string; total: number | string } {
  if (!pool) return { active: 0, idle: 0, total: 0 };
  try {
    const p = pool as Pool & { pool: { _acquiringConnections: number; _freeConnections: unknown[]; _allConnections: unknown[] } };
    const internal = p.pool || {};
    return {
      active: internal._acquiringConnections ?? 'unknown',
      idle: internal._freeConnections?.length ?? 'unknown',
      total: internal._allConnections?.length ?? 'unknown',
    };
  } catch {
    return { active: 'unknown', idle: 'unknown', total: 'unknown' };
  }
}

export { mysql };
