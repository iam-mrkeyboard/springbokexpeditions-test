import type { MiddlewareHandler } from 'astro';

export const onRequest: MiddlewareHandler = async (context, next) => {
  const url = new URL(context.request.url);
  if (url.pathname.startsWith('/studiocms_api/')) {
    return new Response(null, { status: 404 });
  }
  return next();
};
