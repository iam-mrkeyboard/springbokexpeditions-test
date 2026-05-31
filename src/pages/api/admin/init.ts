import type { APIRoute } from 'astro';
import { runSDK, SDKCoreJs } from 'studiocms:sdk';

export const POST: APIRoute = async () => {
  try {
    // Check if users already exist
    const existing = await runSDK(SDKCoreJs.GET.page.bySlug('section-hero')).catch(() => null);

    return new Response(
      JSON.stringify({
        success: true,
        message:
          'API is working. Use the /dashboard/start page in your browser to create the first admin user. Visit http://localhost:4321/dashboard/start',
        existing: existing ? 'Database has data' : 'Database is empty',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: String(err) }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
