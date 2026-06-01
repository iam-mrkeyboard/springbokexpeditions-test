import type { APIRoute } from 'astro';
import type { RowDataPacket } from 'mysql2/promise';
import { query } from '../../../../lib/db';
import { logger } from '../../../../lib/logger';

interface MetaRow extends RowDataPacket {
  slug: string;
  content: string | null;
  updatedAt: string | Date | null;
}

export const GET: APIRoute = async () => {
  try {
    const rows = await query<MetaRow>(
      `SELECT p.slug, c.content
       FROM StudioCMSPageData p
       LEFT JOIN StudioCMSPageContent c ON p.id = c.contentId AND c.contentLang = 'en'
       WHERE p.slug LIKE 'section-%'
       ORDER BY p.slug ASC`,
    );

    const sections = rows.map((row) => {
      let lastEdited: string | null = null;
      if (row.content) {
        try {
          const parsed = JSON.parse(row.content);
          if (typeof parsed.updatedAt === 'string') {
            lastEdited = parsed.updatedAt;
          }
        } catch {
          // unparseable content; leave lastEdited null
        }
      }
      return { slug: row.slug, lastEdited };
    });

    return new Response(JSON.stringify({ sections }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    logger.error('MetaAPI', 'Failed to load section metadata', err);
    return new Response(
      JSON.stringify({ error: 'Failed to load section metadata', code: 'DB_ERROR' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
