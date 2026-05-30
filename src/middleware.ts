import type { MiddlewareHandler } from 'astro';

const PUBLIC_PATHS = ['/', '/admin/login', '/api/health'];

export const onRequest: MiddlewareHandler = async (context, next) => {
  const { pathname } = new URL(context.request.url);

  if (PUBLIC_PATHS.includes(pathname)) return next();
  if (pathname.startsWith('/images/')) return next();
  if (pathname.startsWith('/api/health')) return next();

  if (!context.locals.StudioCMS?.user) {
    return context.redirect('/admin/login');
  }

  return next();
};
