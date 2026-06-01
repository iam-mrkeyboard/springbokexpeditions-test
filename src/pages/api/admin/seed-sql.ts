import type { APIRoute } from 'astro';
import { query, execute } from '../../../lib/db';
import { logger } from '../../../lib/logger';
import { allSeeds } from '../../../lib/seeds';
import crypto from 'node:crypto';
import type { RowDataPacket } from 'mysql2/promise';

interface PageRow extends RowDataPacket {
  id: string;
}

interface ContentRow extends RowDataPacket {
  id: string;
}

const SEED_AUTH_KEY = 'seed-springbok-2025';

export const POST: APIRoute = async ({ request }) => {
  const authHeader = request.headers.get('x-seed-key');
  if (authHeader !== SEED_AUTH_KEY) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const results: string[] = [];

  for (const [slug, data] of Object.entries(allSeeds)) {
    try {
      const existing = await query<PageRow>(
        'SELECT id FROM StudioCMSPageData WHERE slug = ? LIMIT 1',
        [slug],
      );

      if (existing.length > 0) {
        const pageId = existing[0].id;
        const existingContent = await query<ContentRow>(
          `SELECT id FROM StudioCMSPageContent WHERE contentId = ? AND contentLang = 'en' LIMIT 1`,
          [pageId],
        );

        if (existingContent.length > 0) {
          await execute(
            'UPDATE StudioCMSPageContent SET content = ? WHERE id = ?',
            [JSON.stringify(data), existingContent[0].id],
          );
          results.push(`${slug}: updated`);
        } else {
          const contentId = crypto.randomUUID();
          await execute(
            'INSERT INTO StudioCMSPageContent (id, contentId, contentLang, content) VALUES (?, ?, ?, ?)',
            [contentId, pageId, 'en', JSON.stringify(data)],
          );
          results.push(`${slug}: created content row`);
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
           (id, package, title, description, slug, contentLang, showOnNav, draft,
            showAuthor, showContributors, categories, tags, authorId, contributorIds,
            augments, publishedAt, updatedAt)
           VALUES (?, 'studiocms', 'Home', '', ?, 'en', 0, 0, 0, 0, '[]', '[]', 'system', '[]', '[]', ?, ?)`,
          [pageId, slug, now, now],
        );

        await execute(
          `INSERT INTO StudioCMSPageContent (id, contentId, contentLang, content)
           VALUES (?, ?, 'en', ?)`,
          [contentId, pageId, JSON.stringify(data)],
        );

        results.push(`${slug}: created`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      logger.error('SeedSQL', `Failed for "${slug}"`, err);
      results.push(`${slug}: error - ${msg}`);
    }
  }

  return new Response(JSON.stringify({ results }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
