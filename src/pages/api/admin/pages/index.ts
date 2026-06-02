import type { APIRoute } from 'astro';
import { getPageList } from '../../../../lib/pages';
import { logger } from '../../../../lib/logger';

export const GET: APIRoute = async () => {
  try {
    const pages = await getPageList();
    return new Response(JSON.stringify({ pages }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    logger.error('PagesAPI', 'Failed to load page list', err);
    return new Response(
      JSON.stringify({ error: 'Failed to load pages', code: 'DB_ERROR' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
