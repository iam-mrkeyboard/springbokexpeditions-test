import mysql from 'mysql2/promise';
import type { Pool, RowDataPacket, ResultSetHeader } from 'mysql2/promise';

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
      connectionLimit: 10,
      queueLimit: 0,
      charset: 'utf8mb4',
    });
  }
  return pool;
}

export type QueryResult<T = RowDataPacket> = [T[], ResultSetHeader];

export async function query<T extends RowDataPacket>(
  sql: string,
  params?: unknown[]
): Promise<T[]> {
  const conn = getPool();
  const [rows] = await conn.execute<T[]>(sql, params);
  return rows;
}

export async function execute(
  sql: string,
  params?: unknown[]
): Promise<ResultSetHeader> {
  const conn = getPool();
  const [result] = await conn.execute<ResultSetHeader>(sql, params);
  return result;
}

export { mysql };
