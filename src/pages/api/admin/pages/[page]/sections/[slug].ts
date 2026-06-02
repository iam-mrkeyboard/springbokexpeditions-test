import type { APIRoute } from 'astro';
import type { RowDataPacket } from 'mysql2/promise';
import { query, execute } from '../../../../../../lib/db';
import { invalidateCache } from '../../../../../../lib/cms';
import { isValidPageKey } from '../../../../../../lib/pages';
import { logger } from '../../../../../../lib/logger';

interface PageRow extends RowDataPacket {
  id: string;
  content: string | null;
  contentId: string | null;
}

interface IdRow extends RowDataPacket {
  id: string;
  contentId: string;
}

function jsonError(error: string, code: string, status: number): Response {
  return new Response(JSON.stringify({ error, code }), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function jsonOk(data: Record<string, unknown>, status: number = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const GET: APIRoute = async ({ params }) => {
  const page = params.page!;
  const slug = params.slug!;

  if (!isValidPageKey(page)) {
    return jsonError(`Unknown page "${page}"`, 'BAD_PAGE', 400);
  }

  try {
    const rows = await query<PageRow>(
      `SELECT p.id AS id, c.id AS contentId, c.content
       FROM StudioCMSPageData p
       LEFT JOIN StudioCMSPageContent c ON p.id = c.contentId AND c.contentLang = 'en'
       WHERE p.page = ? AND p.slug = ?
       LIMIT 1`,
      [page, slug],
    );

    const row = rows[0];
    if (!row) {
      return jsonError(`Section "${slug}" not found on page "${page}"`, 'NOT_FOUND', 404);
    }
    if (!row.content) {
      return jsonError(`Section "${slug}" has no content yet`, 'EMPTY', 404);
    }

    return jsonOk(JSON.parse(row.content));
  } catch (err) {
    logger.error('PagesAPI', `GET failed for ${page}/${slug}`, err);
    return jsonError('Failed to load section', 'DB_ERROR', 500);
  }
};

export const PUT: APIRoute = async ({ request, params, cookies }) => {
  const page = params.page!;
  const slug = params.slug!;

  if (!isValidPageKey(page)) {
    return jsonError(`Unknown page "${page}"`, 'BAD_PAGE', 400);
  }

  const csrfCookie = cookies.get('csrf-token');
  const csrfHeader = request.headers.get('x-csrf-token');
  if (!csrfCookie || !csrfHeader || csrfCookie.value !== csrfHeader) {
    logger.warn('PagesAPI', `CSRF mismatch for PUT ${page}/${slug}`);
    return jsonError('Invalid or missing CSRF token. Refresh the page and try again.', 'CSRF_ERROR', 403);
  }

  let data: unknown;
  try {
    data = await request.json();
  } catch (err) {
    logger.error('PagesAPI', `PUT parse error for ${page}/${slug}`, err);
    return jsonError('Invalid JSON in request body', 'PARSE_ERROR', 400);
  }

  try {
    const pageRow = await query<IdRow>(
      `SELECT p.id AS id, c.id AS contentId
       FROM StudioCMSPageData p
       LEFT JOIN StudioCMSPageContent c ON p.id = c.contentId AND c.contentLang = 'en'
       WHERE p.page = ? AND p.slug = ?
       LIMIT 1`,
      [page, slug],
    );

    const row = pageRow[0];
    if (!row) {
      return jsonError(`Section "${slug}" not found on page "${page}"`, 'NOT_FOUND', 404);
    }

    const now = new Date().toISOString();
    const content = JSON.stringify({ ...(data as Record<string, unknown>), updatedAt: now });

    if (row.contentId) {
      await execute(
        `UPDATE StudioCMSPageContent SET content = ? WHERE id = ?`,
        [content, row.contentId],
      );
    } else {
      const newContentId = crypto.randomUUID();
      await execute(
        `INSERT INTO StudioCMSPageContent
         (id, contentId, contentLang, content)
         VALUES (?, ?, 'en', ?)`,
        [newContentId, row.id, content],
      );
    }

    await execute(
      `UPDATE StudioCMSPageData SET updatedAt = ? WHERE id = ?`,
      [now, row.id],
    );

    invalidateCache(slug);
    logger.info('PagesAPI', `Saved ${page}/${slug} successfully`);

    return jsonOk({ success: true, updatedAt: now });
  } catch (err) {
    logger.error('PagesAPI', `PUT failed for ${page}/${slug}`, err);
    return jsonError('Failed to save section', 'DB_ERROR', 500);
  }
};
