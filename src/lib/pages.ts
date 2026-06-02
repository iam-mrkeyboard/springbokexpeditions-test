import type { RowDataPacket } from 'mysql2/promise';
import { query } from './db';
import { logger } from './logger';

export interface PageDef {
  key: string;
  label: string;
  navHref: string;
  navLabel: string;
  order: number;
  inNav: boolean;
  description: string;
}

export const PAGE_REGISTRY: readonly PageDef[] = [
  {
    key: 'home',
    label: 'Home',
    navHref: '/',
    navLabel: 'Home',
    order: 1,
    inNav: true,
    description: 'The main landing page with hero, services, destinations, and FAQ.',
  },
  {
    key: 'safaris',
    label: 'Safaris',
    navHref: '/safaris/',
    navLabel: 'Safaris',
    order: 2,
    inNav: true,
    description: 'Safari listings and category pages.',
  },
  {
    key: 'destination',
    label: 'Destination',
    navHref: '/destination/',
    navLabel: 'Destination',
    order: 3,
    inNav: true,
    description: 'Destination detail pages and explorer.',
  },
  {
    key: 'zanzibar',
    label: 'Zanzibar',
    navHref: '/zanzibar-the-pearl-of-the-swahili-coast/',
    navLabel: 'Zanzibar',
    order: 4,
    inNav: true,
    description: 'Zanzibar-focused travel content.',
  },
  {
    key: 'about',
    label: 'About',
    navHref: '/about/',
    navLabel: 'About',
    order: 5,
    inNav: true,
    description: 'About SpringBok Expeditions — story, team, values.',
  },
  {
    key: 'contact',
    label: 'Contact',
    navHref: '/contact/',
    navLabel: 'Contact',
    order: 6,
    inNav: true,
    description: 'Contact form, location, and booking inquiries.',
  },
] as const;

export const DEFAULT_PAGE = 'home';

export function isValidPageKey(key: string): boolean {
  return PAGE_REGISTRY.some((p) => p.key === key);
}

export function getPageDef(key: string): PageDef | undefined {
  return PAGE_REGISTRY.find((p) => p.key === key);
}

export interface PageMeta {
  key: string;
  label: string;
  navHref: string;
  navLabel: string;
  order: number;
  inNav: boolean;
  description: string;
  sectionCount: number;
  lastEdited: string | null;
}

interface CountRow extends RowDataPacket {
  sectionCount: number;
  lastEdited: string | Date | null;
}

interface SectionRow extends RowDataPacket {
  slug: string;
  title: string | null;
  content: string | null;
  updatedAt: string | Date | null;
}

export async function getPageList(): Promise<PageMeta[]> {
  const rows = await query<CountRow>(
    `SELECT page AS \`key\`,
            COUNT(*) AS sectionCount,
            MAX(updatedAt) AS lastEdited
     FROM StudioCMSPageData
     WHERE page IS NOT NULL
     GROUP BY page`,
  );

  const byKey = new Map<string, CountRow>();
  for (const r of rows) byKey.set(r.key, r);

  return PAGE_REGISTRY.map((p) => {
    const stats = byKey.get(p.key);
    const lastEdited = stats?.lastEdited
      ? new Date(stats.lastEdited).toISOString()
      : null;
    return {
      key: p.key,
      label: p.label,
      navHref: p.navHref,
      navLabel: p.navLabel,
      order: p.order,
      inNav: p.inNav,
      description: p.description,
      sectionCount: stats?.sectionCount ?? 0,
      lastEdited,
    };
  }).sort((a, b) => a.order - b.order);
}

export interface PageSection {
  slug: string;
  title: string | null;
  isPagePlaceholder: boolean;
  lastEdited: string | null;
}

export async function getPageSections(page: string): Promise<PageSection[]> {
  if (!isValidPageKey(page)) {
    logger.warn('Pages', `Invalid page key: ${page}`);
    return [];
  }

  const rows = await query<SectionRow>(
    `SELECT p.slug, p.title, p.updatedAt, c.content
     FROM StudioCMSPageData p
     LEFT JOIN StudioCMSPageContent c
       ON p.id = c.contentId AND c.contentLang = 'en'
     WHERE p.page = ?
     ORDER BY p.slug ASC`,
    [page],
  );

  return rows.map((r) => {
    let lastEdited: string | null = null;
    if (r.content) {
      try {
        const parsed = JSON.parse(r.content);
        if (typeof parsed.updatedAt === 'string') lastEdited = parsed.updatedAt;
      } catch {
        // ignore unparseable content
      }
    }
    return {
      slug: r.slug,
      title: r.title,
      isPagePlaceholder: r.slug === `page-${page}`,
      lastEdited,
    };
  });
}

export async function getSectionSlugCount(page: string): Promise<number> {
  if (!isValidPageKey(page)) return 0;
  const rows = await query<CountRow>(
    `SELECT COUNT(*) AS sectionCount
     FROM StudioCMSPageData
     WHERE page = ?`,
    [page],
  );
  return rows[0]?.sectionCount ?? 0;
}
