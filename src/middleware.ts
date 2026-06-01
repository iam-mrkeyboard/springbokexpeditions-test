import type { MiddlewareHandler } from 'astro';
import { logger } from './lib/logger';

export const onRequest: MiddlewareHandler = async (context, next) => {
  const start = Date.now();
  const { request } = context;
  const url = new URL(request.url);

  try {
    if (url.pathname.startsWith('/studiocms_api/')) {
      logger.debug('Middleware', `Blocked StudioCMS API route`, url.pathname);
      return new Response(null, { status: 404 });
    }

    const response = await next();

    const elapsed = Date.now() - start;
    if (elapsed > 2000) {
      logger.warn('Middleware', `Slow response (${elapsed}ms)`, `${request.method} ${url.pathname}`);
    }

    return response;
  } catch (err) {
    const elapsed = Date.now() - start;
    logger.error('Middleware', `Unhandled error (${elapsed}ms)`, {
      method: request.method,
      path: url.pathname,
      error: err,
    });

    if (url.pathname.startsWith('/api/')) {
      return new Response(
        JSON.stringify({ error: 'Internal server error', code: 'INTERNAL_ERROR' }),
        {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        },
      );
    }

    return new Response(
      '<!DOCTYPE html><html><head><title>Server Error</title></head><body><h1>500 — Server Error</h1><p>An unexpected error occurred. Please try again.</p></body></html>',
      {
        status: 500,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      },
    );
  }
};
