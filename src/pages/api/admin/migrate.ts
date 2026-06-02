import type { APIRoute } from 'astro';
import crypto from 'node:crypto';
import type { RowDataPacket } from 'mysql2/promise';
import { query, execute, getPool } from '../../../lib/db';
import { logger } from '../../../lib/logger';
import { PAGE_REGISTRY } from '../../../lib/pages';

const MIGRATE_AUTH_KEY = 'migrate-springbok-2025';

interface ColumnRow extends RowDataPacket {
  COUNT: number;
}

interface IndexRow extends RowDataPacket {
  COUNT: number;
}

interface IdRow extends RowDataPacket {
  id: string;
}

async function columnExists(table: string, column: string): Promise<boolean> {
  const rows = await query<ColumnRow>(
    `SELECT COUNT(*) AS COUNT
     FROM information_schema.columns
     WHERE table_schema = DATABASE()
       AND table_name = ?
       AND column_name = ?`,
    [table, column],
  );
  return (rows[0]?.COUNT ?? 0) > 0;
}

async function indexExists(table: string, indexName: string): Promise<boolean> {
  const rows = await query<IndexRow>(
    `SELECT COUNT(*) AS COUNT
     FROM information_schema.statistics
     WHERE table_schema = DATABASE()
       AND table_name = ?
       AND index_name = ?`,
    [table, indexName],
  );
  return (rows[0]?.COUNT ?? 0) > 0;
}

export const POST: APIRoute = async ({ request }) => {
  const authHeader = request.headers.get('x-migrate-key');
  if (authHeader !== MIGRATE_AUTH_KEY) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const results: string[] = [];
  const tableName = 'StudioCMSPageData';

  try {
    if (!(await columnExists(tableName, 'page'))) {
      await execute(
        `ALTER TABLE ${tableName}
         ADD COLUMN page VARCHAR(32) NOT NULL DEFAULT 'home' AFTER slug`,
      );
      results.push('added column: page');
      logger.info('Migrate', `Added 'page' column to ${tableName}`);
    } else {
      results.push('column page: already exists (skipped)');
    }

    if (!(await indexExists(tableName, 'idx_studio_page_slug'))) {
      try {
        await execute(
          `CREATE INDEX idx_studio_page_slug ON ${tableName} (page, slug(191))`,
        );
        results.push('added index: idx_studio_page_slug');
      } catch (idxErr) {
        const msg = idxErr instanceof Error ? idxErr.message : String(idxErr);
        results.push(`index idx_studio_page_slug: failed (${msg}) - non-fatal, continuing`);
        logger.warn('Migrate', `Index creation failed (non-fatal): ${msg}`);
      }
    } else {
      results.push('index idx_studio_page_slug: already exists (skipped)');
    }

    const backfill = await query<ColumnRow>(
      `SELECT COUNT(*) AS COUNT FROM ${tableName} WHERE page = 'home'`,
    );
    results.push(`backfill: ${backfill[0]?.COUNT ?? 0} rows on page='home' (default)`);

    for (const page of PAGE_REGISTRY) {
      const existing = await query<IdRow>(
        `SELECT id FROM ${tableName} WHERE slug = ? LIMIT 1`,
        [`page-${page.key}`],
      );

      if (existing.length > 0) {
        const pageId = existing[0].id;
        const existingContent = await query<IdRow>(
          `SELECT id FROM StudioCMSPageContent
           WHERE contentId = ? AND contentLang = 'en'
           LIMIT 1`,
          [pageId],
        );
        if (existingContent.length === 0) {
          const contentId = crypto.randomUUID();
          await execute(
            `INSERT INTO StudioCMSPageContent
             (id, contentId, contentLang, content)
             VALUES (?, ?, 'en', '{}')`,
            [contentId, pageId],
          );
          results.push(`page-${page.key}: created empty content row`);
        } else {
          results.push(`page-${page.key}: already registered (skipped)`);
        }
        await execute(
          `UPDATE ${tableName}
           SET page = ?, title = ?, showOnNav = ?, updatedAt = ?
           WHERE id = ?`,
          [page.key, page.label, page.inNav ? 1 : 0, new Date().toISOString(), pageId],
        );
      } else {
        const pageId = crypto.randomUUID();
        const contentId = crypto.randomUUID();
        const now = new Date().toISOString();

        await execute(
          `INSERT INTO ${tableName}
           (id, package, title, description, slug, page, contentLang,
            showOnNav, draft, showAuthor, showContributors, categories, tags,
            authorId, contributorIds, augments, publishedAt, updatedAt)
           VALUES (?, 'studiocms', ?, '', ?, ?, 'en', ?, 0, 0, 0, '[]', '[]',
                   'system', '[]', '[]', ?, ?)`,
          [pageId, page.label, `page-${page.key}`, page.key, page.inNav ? 1 : 0, now, now],
        );

        await execute(
          `INSERT INTO StudioCMSPageContent
           (id, contentId, contentLang, content)
           VALUES (?, ?, 'en', '{}')`,
          [contentId, pageId],
        );

        results.push(`page-${page.key}: created`);
      }
    }

    return new Response(JSON.stringify({ success: true, results }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error('Migrate', 'Migration failed', err);
    return new Response(
      JSON.stringify({ error: 'Migration failed', detail: msg, results }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};

export const GET: APIRoute = async () => {
  try {
    const pool = getPool();
    const [columns] = await pool.query<RowDataPacket[]>(
      `SELECT column_name, column_type, column_default
       FROM information_schema.columns
       WHERE table_schema = DATABASE()
         AND table_name = 'StudioCMSPageData'
         AND column_name IN ('page', 'slug')`,
    );
    return new Response(JSON.stringify({ columns }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
