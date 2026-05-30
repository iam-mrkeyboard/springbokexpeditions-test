/**
 * Seed script — populates StudioCMS database with homepage sections.
 *
 * Usage: bun run scripts/seed.mjs
 * Requires: MySQL database running and init-mysql.sql already applied.
 *
 * This script uses the StudioCMS SDK to create/update page records.
 * Each homepage section is stored as a JSON page with slug "section-{name}".
 */

import { SDKCoreJs, runSDK } from 'studiocms:sdk';

const sections = [
  { slug: 'section-nav', title: 'Navigation', content: await loadSeed('navigation') },
  { slug: 'section-hero', title: 'Hero Section', content: await loadSeed('hero') },
  { slug: 'section-services', title: 'Services Section', content: await loadSeed('services') },
  { slug: 'section-discover', title: 'Discover Tanzania', content: await loadSeed('discover') },
  { slug: 'section-features', title: 'Feature Cards', content: await loadSeed('featureCards') },
  { slug: 'section-destinations', title: 'Destinations', content: await loadSeed('destinations') },
  { slug: 'section-packages', title: 'Safari Packages', content: await loadSeed('packages') },
  { slug: 'section-why-us', title: 'Why Choose Us', content: await loadSeed('whyUs') },
  { slug: 'section-faq', title: 'FAQ', content: await loadSeed('faq') },
  { slug: 'section-footer', title: 'Footer', content: await loadSeed('footer') },
];

async function loadSeed(name: string): Promise<Record<string, unknown>> {
  // Dynamic import of seed data — runs in Astro SSR context
  const mod = await import('./src/lib/seeds.js');
  const key = `${name}Fallback` as keyof typeof mod;
  return mod[key] as Record<string, unknown>;
}

async function seed() {
  console.log('[Seed] Starting homepage seed...');

  for (const section of sections) {
    const existing = await runSDK(SDKCoreJs.GET.page.bySlug(section.slug)).catch(() => null);

    if (existing?.defaultContent) {
      console.log(`[Seed] Updating: ${section.slug}`);
      await runSDK(
        SDKCoreJs.UPDATE.pageContent({
          id: existing.defaultContent.id,
          contentId: existing.id,
          contentLang: 'en',
          content: JSON.stringify(section.content),
        }),
      );
    } else {
      console.log(`[Seed] Creating: ${section.slug}`);
      // Create page first, then content
      const created = await runSDK(
        SDKCoreJs.POST.page({
          pageData: {
            title: section.title,
            slug: section.slug,
            package: 'studiocms',
            description: '',
            contentLang: 'en',
            showOnNav: 0,
            draft: 0,
          },
          pageContent: {
            content: JSON.stringify(section.content),
            contentLang: 'en',
          },
        }),
      );
      console.log(`[Seed] Created page: ${created.id}`);
    }
  }

  console.log('[Seed] Done — all 10 homepage sections seeded.');
}

seed().catch((err) => {
  console.error('[Seed] Error:', err);
  process.exit(1);
});
