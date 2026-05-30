import type { APIRoute } from 'astro';
import { runSDK, SDKCoreJs } from 'studiocms:sdk';
import { invalidateCache } from '../../../../lib/cms';

export const GET: APIRoute = async ({ params }) => {
  const slug = params.slug!;

  try {
    const page = await runSDK(SDKCoreJs.GET.page.bySlug(slug)).catch(() => null);

    if (!page?.defaultContent?.content) {
      return new Response(JSON.stringify({}), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const data = JSON.parse(page.defaultContent.content);

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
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
    const page = await runSDK(SDKCoreJs.GET.page.bySlug(slug)).catch(() => null);

    if (!page?.defaultContent) {
      return new Response(
        JSON.stringify({ error: 'Section not found. Run seed script first.' }),
        {
          status: 404,
          headers: { 'Content-Type': 'application/json' },
        },
      );
    }

    await runSDK(
      SDKCoreJs.UPDATE.pageContent({
        id: page.defaultContent.id,
        contentId: page.id,
        contentLang: 'en',
        content: JSON.stringify(data),
      }),
    );

    invalidateCache(slug);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(`[Admin API] Failed to save "${slug}":`, err);
    return new Response(JSON.stringify({ error: 'Failed to save section' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
