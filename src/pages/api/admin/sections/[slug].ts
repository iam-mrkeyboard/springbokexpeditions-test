import type { APIRoute } from 'astro';
import { query, execute } from '../../../../lib/db';
import { invalidateCache } from '../../../../lib/cms';
import type { RowDataPacket } from 'mysql2/promise';

interface PageRow extends RowDataPacket {
  id: string;
  contentId?: string;
  content?: string;
}

export const GET: APIRoute = async ({ params }) => {
  const slug = params.slug!;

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
      return new Response(JSON.stringify({}), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const data = JSON.parse(row.content);

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(`[Admin GET] Failed to load "${slug}":`, err);
    return new Response(JSON.stringify({ error: 'Failed to load section' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const PUT: APIRoute = async ({ request, params, cookies }) => {
  const slug = params.slug!;

  const csrfCookie = cookies.get('csrf-token');
  const csrfHeader = request.headers.get('x-csrf-token');
  if (!csrfCookie || !csrfHeader || csrfCookie.value !== csrfHeader) {
    return new Response(JSON.stringify({ error: 'Invalid CSRF token' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const data = await request.json();

  try {
    // Get the content ID using direct SQL
    const rows = await query<PageRow>(
      `SELECT c.id, c.contentId
       FROM StudioCMSPageContent c
       JOIN StudioCMSPageData p ON p.id = c.contentId
       WHERE p.slug = ? AND c.contentLang = 'en'
       LIMIT 1`,
      [slug],
    );

    const row = rows[0];
    if (!row) {
      return new Response(
        JSON.stringify({ error: 'Section not found. Run seed script first.' }),
        {
          status: 404,
          headers: { 'Content-Type': 'application/json' },
        },
      );
    }

    // Update directly via SQL
    await execute(
      `UPDATE StudioCMSPageContent SET content = ? WHERE id = ?`,
      [JSON.stringify(data), row.id],
    );

    invalidateCache(slug);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(`[Admin PUT] Failed to save "${slug}":`, err);
    return new Response(JSON.stringify({ error: 'Failed to save section' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
