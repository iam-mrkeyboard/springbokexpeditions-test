import type { APIRoute } from 'astro';
import { query, execute } from '../../../lib/db';
import { logger } from '../../../lib/logger';
import { PAGE_REGISTRY } from '../../../lib/pages';
import { allSeeds, type SectionSlug } from '../../../lib/seeds';
import crypto from 'node:crypto';
import type { RowDataPacket } from 'mysql2/promise';

interface IdRow extends RowDataPacket {
  id: string;
  page: string | null;
}

interface ContentIdRow extends RowDataPacket {
  id: string;
}

const SEED_AUTH_KEY = 'seed-springbok-2025';

async function ensurePagePlaceholder(key: string, label: string, inNav: boolean): Promise<string> {
  const slug = `page-${key}`;
  const existing = await query<IdRow>(
    'SELECT id, page FROM StudioCMSPageData WHERE slug = ? LIMIT 1',
    [slug],
  );

  if (existing.length > 0) {
    const pageId = existing[0].id;
    if (existing[0].page !== key) {
      await execute(
        'UPDATE StudioCMSPageData SET page = ? WHERE id = ?',
        [key, pageId],
      );
    }
    const existingContent = await query<ContentIdRow>(
      'SELECT id FROM StudioCMSPageContent WHERE contentId = ? AND contentLang = ? LIMIT 1',
      [pageId, 'en'],
    );
    if (existingContent.length === 0) {
      const contentId = crypto.randomUUID();
      await execute(
        'INSERT INTO StudioCMSPageContent (id, contentId, contentLang, content) VALUES (?, ?, ?, ?)',
        [contentId, pageId, 'en', '{}'],
      );
    }
    await execute(
      'UPDATE StudioCMSPageData SET title = ?, showOnNav = ?, updatedAt = ? WHERE id = ?',
      [label, inNav ? 1 : 0, new Date().toISOString(), pageId],
    );
    return pageId;
  }

  const pageId = crypto.randomUUID();
  const contentId = crypto.randomUUID();
  const now = new Date().toISOString();
  await execute(
    `INSERT INTO StudioCMSPageData
     (id, package, title, description, slug, page, contentLang, showOnNav, draft,
      showAuthor, showContributors, categories, tags, authorId, contributorIds,
      augments, publishedAt, updatedAt)
     VALUES (?, 'studiocms', ?, '', ?, ?, 'en', ?, 0, 0, 0, '[]', '[]',
             'system', '[]', '[]', ?, ?)`,
    [pageId, label, slug, key, inNav ? 1 : 0, now, now],
  );
  await execute(
    'INSERT INTO StudioCMSPageContent (id, contentId, contentLang, content) VALUES (?, ?, ?, ?)',
    [contentId, pageId, 'en', '{}'],
  );
  return pageId;
}

export const POST: APIRoute = async ({ request }) => {
  const authHeader = request.headers.get('x-seed-key');
  if (authHeader !== SEED_AUTH_KEY) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const results: string[] = [];

  for (const page of PAGE_REGISTRY) {
    try {
      await ensurePagePlaceholder(page.key, page.label, page.inNav);
      results.push(`page-${page.key}: ensured`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      logger.error('SeedSQL', `Failed page placeholder for "${page.key}"`, err);
      results.push(`page-${page.key}: error - ${msg}`);
    }
  }

  for (const [slug, data] of Object.entries(allSeeds)) {
    const sectionKey = slug as SectionSlug;
    try {
      const existing = await query<IdRow>(
        'SELECT id, page FROM StudioCMSPageData WHERE slug = ? LIMIT 1',
        [slug],
      );

      if (existing.length > 0) {
        const pageId = existing[0].id;
        if (existing[0].page !== 'home') {
          await execute(
            'UPDATE StudioCMSPageData SET page = ? WHERE id = ?',
            ['home', pageId],
          );
        }
        const existingContent = await query<ContentIdRow>(
          'SELECT id FROM StudioCMSPageContent WHERE contentId = ? AND contentLang = ? LIMIT 1',
          [pageId, 'en'],
        );

        if (existingContent.length > 0) {
          await execute(
            'UPDATE StudioCMSPageContent SET content = ? WHERE id = ?',
            [JSON.stringify(data), existingContent[0].id],
          );
          results.push(`${sectionKey}: updated`);
        } else {
          const contentId = crypto.randomUUID();
          await execute(
            'INSERT INTO StudioCMSPageContent (id, contentId, contentLang, content) VALUES (?, ?, ?, ?)',
            [contentId, pageId, 'en', JSON.stringify(data)],
          );
          results.push(`${sectionKey}: created content row`);
        }

        await execute(
          'UPDATE StudioCMSPageData SET updatedAt = ? WHERE id = ?',
          [new Date().toISOString(), pageId],
        );
      } else {
        const pageId = crypto.randomUUID();
        const contentId = crypto.randomUUID();
        const now = new Date().toISOString();

        await execute(
          `INSERT INTO StudioCMSPageData
           (id, package, title, description, slug, page, contentLang, showOnNav, draft,
            showAuthor, showContributors, categories, tags, authorId, contributorIds,
            augments, publishedAt, updatedAt)
           VALUES (?, 'studiocms', ?, '', ?, 'home', 'en', 0, 0, 0, 0, '[]', '[]',
                   'system', '[]', '[]', ?, ?)`,
          [pageId, slug, slug, now, now],
        );

        await execute(
          'INSERT INTO StudioCMSPageContent (id, contentId, contentLang, content) VALUES (?, ?, ?, ?)',
          [contentId, pageId, 'en', JSON.stringify(data)],
        );

        results.push(`${sectionKey}: created`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      logger.error('SeedSQL', `Failed for "${sectionKey}"`, err);
      results.push(`${sectionKey}: error - ${msg}`);
    }
  }

  return new Response(JSON.stringify({ results }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
