import { query } from './db';
import type { ZodType } from 'zod';
import type { RowDataPacket } from 'mysql2/promise';

interface ContentRow extends RowDataPacket {
  content: string;
}

const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL = 60_000;

function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (entry && Date.now() - entry.timestamp < CACHE_TTL) {
    return entry.data as T;
  }
  return null;
}

function setCache(key: string, data: unknown): void {
  cache.set(key, { data, timestamp: Date.now() });
}

export function invalidateCache(slug: string): void {
  cache.delete(slug);
}

export function clearAllCache(): void {
  cache.clear();
}

export async function getSectionData<T>(
  slug: string,
  fallback: T,
  schema?: ZodType<T>,
  skipCache = false,
): Promise<T> {
  if (!skipCache) {
    const cached = getCached<T>(slug);
    if (cached !== null) return cached;
  }

  try {
    const rows = await query<ContentRow>(
      `SELECT c.content
       FROM StudioCMSPageData p
       JOIN StudioCMSPageContent c ON p.id = c.contentId
       WHERE p.slug = ? AND c.contentLang = 'en'
       LIMIT 1`,
      [slug],
    );

    const row = rows[0];
    if (!row?.content) {
      setCache(slug, fallback);
      return fallback;
    }

    const parsed = JSON.parse(row.content);

    if (schema) {
      const validated = schema.safeParse(parsed);
      if (validated.success) {
        setCache(slug, validated.data);
        return validated.data;
      }
      console.warn(
        `[CMS] Schema validation failed for "${slug}"`,
        validated.error?.issues ?? validated.error,
      );
      setCache(slug, fallback);
      return fallback;
    }

    setCache(slug, parsed as T);
    return parsed as T;
  } catch (err) {
    console.warn(`[CMS] Failed to fetch section "${slug}", using fallback`, err);
    return fallback;
  }
}
