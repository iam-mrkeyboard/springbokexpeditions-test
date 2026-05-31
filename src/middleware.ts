import type { MiddlewareHandler } from 'astro';

export const onRequest: MiddlewareHandler = async (context, next) => {
  const { pathname } = new URL(context.request.url);

  if (pathname === '/') return next();
  if (pathname.startsWith('/images/')) return next();
  if (pathname.startsWith('/api/')) return next();
  if (pathname.startsWith('/dashboard')) return next();
  if (pathname.startsWith('/studiocms_api')) return next();
  if (pathname.startsWith('/admin/login')) return next();

  if (pathname.startsWith('/admin') && !context.locals.StudioCMS?.user) {
    return context.redirect('/admin/login');
  }

  return next();
};
