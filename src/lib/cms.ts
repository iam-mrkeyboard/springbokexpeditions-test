import { query } from './db';
import { logger } from './logger';
import type { ZodType } from 'zod';
import type { RowDataPacket } from 'mysql2/promise';

interface ContentRow extends RowDataPacket {
  content: string;
}

export function invalidateCache(_slug: string): void {
  /* Cache removed — reads are direct SQL */
}

export function clearAllCache(): void {
  /* Cache removed — reads are direct SQL */
}

export async function getSectionData<T>(
  slug: string,
  fallback: T,
  schema?: ZodType<T>,
): Promise<T> {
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
      logger.warn('CMS', `Section "${slug}" has no content, using fallback`);
      return fallback;
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(row.content);
    } catch {
      logger.error('CMS', `Section "${slug}" has invalid JSON content, using fallback`);
      return fallback;
    }

    if (schema) {
      const validated = schema.safeParse(parsed);
      if (!validated.success) {
        logger.warn('CMS', `Schema validation failed for "${slug}"`, validated.error?.issues ?? validated.error);
        return fallback;
      }
      return validated.data;
    }

    return parsed as T;
  } catch (err) {
    logger.error('CMS', `Failed to fetch section "${slug}", using fallback`, err);
    return fallback;
  }
}
