import type { APIRoute } from 'astro';
import { query, execute } from '../../../../lib/db';
import { invalidateCache } from '../../../../lib/cms';
import { logger } from '../../../../lib/logger';
import type { RowDataPacket } from 'mysql2/promise';

interface PageRow extends RowDataPacket {
  id: string;
  contentId?: string;
  content?: string;
}

interface MetaRow extends RowDataPacket {
  slug: string;
  content: string | null;
}

function errorResponse(error: string, code: string, status: number): Response {
  return new Response(JSON.stringify({ error, code }), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const GET: APIRoute = async ({ params }) => {
  const slug = params.slug!;

  if (slug === '_meta') {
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
            if (typeof parsed.updatedAt === 'string') lastEdited = parsed.updatedAt;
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
      return errorResponse('Failed to load section metadata', 'DB_ERROR', 500);
    }
  }

  try {
    const rows = await query<PageRow>(
      `SELECT c.content
       FROM StudioCMSPageData p
       JOIN StudioCMSPageContent c ON p.id = c.contentId
       WHERE p.slug = ? AND c.contentLang = 'en'
       LIMIT 1`,
      [slug],
    );

    const row = rows[0];
    if (!row?.content) {
      logger.warn('AdminAPI', `Section "${slug}" not found or has no content`);
      return errorResponse('Section not found. Run seed script first.', 'NOT_FOUND', 404);
    }

    const data = JSON.parse(row.content);

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    logger.error('AdminAPI', `GET failed for "${slug}"`, err);
    return errorResponse('Failed to load section', 'DB_ERROR', 500);
  }
};

export const PUT: APIRoute = async ({ request, params, cookies }) => {
  const slug = params.slug!;

  const csrfCookie = cookies.get('csrf-token');
  const csrfHeader = request.headers.get('x-csrf-token');

  if (!csrfCookie || !csrfHeader || csrfCookie.value !== csrfHeader) {
    logger.warn('AdminAPI', `CSRF mismatch for "${slug}"`);
    return errorResponse('Invalid or missing CSRF token. Refresh the page and try again.', 'CSRF_ERROR', 403);
  }

  let data: unknown;
  try {
    data = await request.json();
  } catch (err) {
    logger.error('AdminAPI', `PUT parse error for "${slug}"`, err);
    return errorResponse('Invalid JSON in request body', 'PARSE_ERROR', 400);
  }

  try {
    const rows = await query<PageRow>(
      `SELECT c.id
       FROM StudioCMSPageContent c
       JOIN StudioCMSPageData p ON p.id = c.contentId
       WHERE p.slug = ? AND c.contentLang = 'en'
       LIMIT 1`,
      [slug],
    );

    const row = rows[0];
    if (!row) {
      logger.warn('AdminAPI', `PUT target "${slug}" not found`);
      return errorResponse('Section not found. Run seed script first.', 'NOT_FOUND', 404);
    }

    await execute(
      `UPDATE StudioCMSPageContent SET content = ? WHERE id = ?`,
      [JSON.stringify({ ...(data as Record<string, unknown>), updatedAt: new Date().toISOString() }), row.id],
    );

    invalidateCache(slug);
    logger.info('AdminAPI', `Saved "${slug}" successfully`);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    logger.error('AdminAPI', `PUT failed for "${slug}"`, err);
    return errorResponse('Failed to save section', 'DB_ERROR', 500);
  }
};
