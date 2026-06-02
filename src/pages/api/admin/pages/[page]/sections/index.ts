import type { APIRoute } from 'astro';
import { getPageSections, isValidPageKey } from '../../../../../../lib/pages';
import { logger } from '../../../../../../lib/logger';

export const GET: APIRoute = async ({ params }) => {
  const page = params.page!;
  if (!isValidPageKey(page)) {
    return new Response(
      JSON.stringify({ error: `Unknown page "${page}"`, code: 'BAD_PAGE' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  try {
    const sections = await getPageSections(page);
    return new Response(JSON.stringify({ page, sections }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    logger.error('PagesAPI', `Failed to load sections for page "${page}"`, err);
    return new Response(
      JSON.stringify({ error: 'Failed to load sections', code: 'DB_ERROR' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
