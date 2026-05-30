# Springbok Expeditions — WordPress to Astro + StudioCMS (MySQL) Migration Plan

**Author:** Senior Engineer Review  
**Date:** 2026-05-30  
**Status:** Plan Phase — Awaiting Approval

---

## 0. Executive Summary

Migrate the Springbok Expeditions homepage from WordPress to AstroJS with StudioCMS, using MySQL (required by cPanel hosting). The homepage has **10 distinct sections**. We will store content as **typed JSON** (not raw HTML), use **direct MySQL queries for public reads**, and the **StudioCMS SDK only for admin writes**. A **custom admin panel** replaces the built-in dashboard. Expect **2–3 patches** to the StudioCMS SDK to handle MySQL quirks.

---

## 1. Architecture Overview

```
┌──────────────────────────────────────────────────┐
│                    cPanel Server                  │
│  ┌────────────┐  ┌────────────┐  ┌─────────────┐ │
│  │   MySQL    │  │ Astro SSR  │  │  public/     │ │
│  │   (19 tbl) │◄─┤ (Node.js)  │  │  images/     │ │
│  └────────────┘  └─────┬──────┘  └─────────────┘ │
│                        │                          │
│     Public reads:      │    Admin writes:         │
│     mysql2 direct SQL  │    StudioCMS SDK         │
│     + Zod validation   │    + custom API routes   │
└──────────────────────────────────────────────────┘
```

### Key Rules (from reference doc)

| Rule | Reason |
|---|---|
| Store JSON, not HTML | Prevents Word-paste corruption, enables per-field editing |
| Direct SQL for public reads | Bypasses SDK bugs (StringArrayFromString, empty IN clauses) |
| SDK only for admin writes | Consistency for mutations, SDK handles session/auth |
| Custom admin panel | No shadow DOM issues, proper FormData, no node_modules patches |
| Zod on read + write | Catch corrupt content before it renders or is saved |

---

## 2. MySQL Strategy (Deviation from Default)

StudioCMS targets SQLite. MySQL requires:

### 2.1 Manual Schema Creation

The CLI creates only 2 of 19 tables on MySQL. We must create all 19 manually:

```
database/
├── init-mysql.sql          # Full 19-table schema (adapted from StudioCMS SQLite schema)
├── seed-mysql.sql          # Initial homepage content as INSERT statements
└── migrations/
    └── 001_initial.sql
```

### 2.2 Driver Swap

Use `mysql2/promise` instead of `@libsql/client`:

```typescript
// src/lib/db.ts
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
});
```

### 2.3 Known MySQL Bugs & Fixes

| Bug | Impact | Fix |
|---|---|---|
| `WHERE id IN ()` — MySQL rejects empty IN | SDK reads crash | Guard all SDK calls with `ids.length > 0` checks |
| `StringArrayFromString` rejects numeric IDs in JSON arrays | Page picker breaks | Patch: cast values to string in parser |
| `parseIdNumberArray` expects numbers, gets strings | Content link breaks | Patch: `Number(id)` coercion |
| AUTOINCREMENT vs AUTO_INCREMENT | Schema mismatch | Fix in init-mysql.sql |
| `TEXT` default values | MySQL doesn't allow TEXT defaults | Use `VARCHAR(65535)` or handle in app layer |

### 2.4 SDK Patches Required

Two patches via `patch-package`:

```
patches/
├── @withstudiocms+sdk+0.4.4.patch    # StringArrayFromString + parseIdNumberArray
└── studiocms+0.4.4.patch             # Empty IN() guard
```

---

## 3. Homepage Section Breakdown

### 3.1 Section Map (WordPress → Astro Components)

| # | Section | WordPress Element | Astro Component | Slug | Content Type |
|---|---|---|---|---|---|
| 1 | Navbar | Elementor header | `Navigation.astro` | `section-nav` | Structured JSON |
| 2 | Hero | Elementor hero block | `Hero.astro` | `section-hero` | Structured JSON |
| 3 | Services | 4 icon cards | `Services.astro` | `section-services` | Structured JSON |
| 4 | Discover TZ | Text + image block | `Discover.astro` | `section-discover` | Structured JSON |
| 5 | Feature Cards | Zanzibar + Migration | `FeatureCards.astro` | `section-features` | Structured JSON |
| 6 | Destinations | 6 destination cards | `Destinations.astro` | `section-destinations` | Array of JSON objects |
| 7 | Safari Packages | 6 tour cards | `Packages.astro` | `section-packages` | Array of JSON objects |
| 8 | Why Choose Us | Text block | `WhyUs.astro` | `section-why-us` | Structured JSON |
| 9 | FAQ | 10 accordion items | `FAQ.astro` | `section-faq` | Array of JSON objects |
| 10 | Footer | Elementor footer | `Footer.astro` | `section-footer` | Structured JSON |

**Page entry point**: `src/pages/index.astro` imports all 10 components, each fetching its own data.

---

## 4. Zod Schemas (per Section)

### Navigation

```typescript
export const NavigationSchema = z.object({
  logoUrl: z.string(),
  logoAlt: z.string(),
  email: z.string().email(),
  phone: z.string(),
  navItems: z.array(z.object({
    label: z.string(),
    href: z.string(),
  })),
  ctaLabel: z.string(),
  ctaEmail: z.string().email(),
});
```

### Hero

```typescript
export const HeroSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  description: z.string(),
  backgroundImage: z.string(),
  mapImage: z.string(),
  buttons: z.array(z.object({
    label: z.string(),
    href: z.string(),
    variant: z.enum(['primary', 'secondary']),
  })),
});
```

### Services

```typescript
export const ServicesSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  items: z.array(z.object({
    iconUrl: z.string(),
    title: z.string(),
    description: z.string(),
    linkLabel: z.string(),
    linkHref: z.string(),
  })),
});
```

### Destinations

```typescript
export const DestinationsSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  items: z.array(z.object({
    imageUrl: z.string(),
    imageAlt: z.string(),
    name: z.string(),
    description: z.string(),
    linkLabel: z.string(),
    linkHref: z.string(),
  })),
});
```

### Safari Packages

```typescript
export const PackagesSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  items: z.array(z.object({
    imageUrl: z.string(),
    imageAlt: z.string(),
    name: z.string(),
    description: z.string(),
    linkLabel: z.string(),
    linkHref: z.string(),
    location: z.string(),
    duration: z.string(),
  })),
});
```

### FAQ

```typescript
export const FAQSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  items: z.array(z.object({
    question: z.string(),
    answer: z.string(),
  })),
});
```

### Footer

```typescript
export const FooterSchema = z.object({
  logoUrl: z.string(),
  links: z.array(z.object({ label: z.string(), href: z.string() })),
  socialLinks: z.array(z.object({ platform: z.string(), href: z.string(), iconClass: z.string() })),
  copyright: z.string(),
  developerCredit: z.string(),
});
```

---

## 5. Database Layer

### Public Read Library (`src/lib/cms.ts`)

```typescript
import mysql from 'mysql2/promise';
import type { ZodType } from 'zod';

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
});

export async function getSectionData<T>(
  slug: string,
  fallback: T,
  schema?: ZodType<T>,
): Promise<T> {
  try {
    const [rows] = await pool.execute(
      `SELECT c.content FROM StudioCMSPageData p
       JOIN StudioCMSPageContent c ON p.id = c.contentId
       WHERE p.slug = ? AND c.contentLang = 'en'`,
      [slug]
    );
    const row = (rows as any[])[0];
    if (!row?.content) return fallback;

    const parsed = JSON.parse(row.content);
    if (schema) {
      const result = schema.safeParse(parsed);
      return result.success ? result.data : fallback;
    }
    return parsed as T;
  } catch {
    return fallback;
  }
}

export function invalidateCache(slug: string) { /* TTL map-based cache */ }
```

---

## 6. Admin Panel Architecture

### Route Structure

```
src/pages/admin/
├── login.astro                    # StudioCMS auth or custom
├── index.astro                    # Dashboard — list all editable sections
├── sections/
│   ├── index.astro
│   └── [slug].astro               # Dynamic section editor

src/pages/api/admin/
├── sections/[slug].ts             # POST — save section (SDK write)
├── upload.ts                      # Image upload
└── images.ts                      # List uploaded images
```

### Write-Side Validation

```typescript
// src/pages/api/admin/sections/[slug].ts
export const POST: APIRoute = async ({ request, params }) => {
  const slug = params.slug!;
  const rawData = await request.json();
  const schema = schemaMap[slug];

  const validated = schema.safeParse(rawData);
  if (!validated.success) {
    return new Response(JSON.stringify({ error: 'Validation failed', details: validated.error.errors }), { status: 400 });
  }

  const page = await runSDK(SDKCoreJs.GET.page.bySlug(slug));
  await runSDK(SDKCoreJs.UPDATE.pageContent({
    id: page.defaultContent.id,
    contentId: page.id,
    contentLang: 'en',
    content: JSON.stringify(validated.data),
  }));

  invalidateCache(slug);
  return new Response(JSON.stringify({ success: true }));
};
```

---

## 7. Image Assets

### Approach

Download all ~20 homepage images from WordPress, convert to WebP, organize by section:

```
public/images/
├── hero/
│   ├── hero-bg.webp
│   └── map.webp
├── services/
│   ├── wildlife.webp
│   ├── trekking.webp
│   ├── cultural.webp
│   └── custom.webp
├── destinations/
│   ├── serengeti.webp
│   ├── ngorongoro.webp
│   ├── tarangire.webp
│   ├── lake-manyara.webp
│   ├── kilimanjaro.webp
│   └── zanzibar.webp
├── packages/
│   ├── serengeti-ngorongoro.webp
│   ├── tarangire-manyara.webp
│   ├── luxury-safari.webp
│   ├── kilimanjaro.webp
│   ├── meru.webp
│   └── zanzibar.webp
├── discover.webp
├── zanzibar-card.webp
├── migration-card.webp
├── why-us.webp
└── logo.webp
```

---

## 8. Full Project Structure

```
springbok-better-v/
├── astro.config.mjs
├── studiocms.config.mjs
├── package.json
├── tsconfig.json
├── .env
├── .env.example
├── .gitignore
│
├── database/
│   ├── init-mysql.sql
│   └── seed-mysql.sql
│
├── patches/
│   ├── @withstudiocms+sdk+0.4.4.patch
│   └── studiocms+0.4.4.patch
│
├── scripts/
│   ├── seed.mjs
│   └── download-images.mjs
│
├── src/
│   ├── middleware.ts
│   ├── lib/
│   │   ├── db.ts
│   │   ├── cms.ts
│   │   ├── schemas.ts
│   │   └── seeds.ts
│   ├── types/
│   │   └── sections.ts
│   ├── layouts/
│   │   ├── Layout.astro
│   │   └── AdminLayout.astro
│   ├── components/
│   │   ├── Navigation.astro
│   │   ├── Hero.astro
│   │   ├── Services.astro
│   │   ├── Discover.astro
│   │   ├── FeatureCards.astro
│   │   ├── Destinations.astro
│   │   ├── Packages.astro
│   │   ├── WhyUs.astro
│   │   ├── FAQ.astro
│   │   └── Footer.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── admin/
│   │       ├── login.astro
│   │       ├── index.astro
│   │       └── sections/
│   │           ├── index.astro
│   │           └── [slug].astro
│   ├── api/
│   │   └── admin/
│   │       ├── sections/[slug].ts
│   │       ├── upload.ts
│   │       └── images.ts
│   └── styles/
│       └── global.css
│
└── public/
    └── images/
```

---

## 9. Implementation Phases

### Phase 1 — Scaffold & MySQL Setup (Day 1)

1. `bun create astro@latest` in `springbok-better-v/`
2. Install deps: `studiocms`, `@astrojs/node`, `mysql2`, `zod`, `patch-package`
3. Create `studiocms.config.mjs` (minimal config, auth enabled)
4. Create `astro.config.mjs` (SSR mode, Node adapter)
5. Write `database/init-mysql.sql` — full 19-table schema adapted for MySQL
6. Run schema against local MySQL
7. Create admin user via `/dashboard`
8. Verify SDK connectivity to MySQL — identify first bugs

**Deliverable**: StudioCMS running on MySQL, admin can log in.

---

### Phase 2 — Data Layer (Day 1–2)

1. Write `src/lib/db.ts` — MySQL connection pool
2. Write `src/lib/cms.ts` — `getSectionData()` with Zod + caching + fallback
3. Write `src/lib/schemas.ts` — all section schemas
4. Write `src/types/sections.ts` — inferred types
5. Write `src/lib/seeds.ts` — fallback data
6. Apply SDK patches for MySQL quirks
7. Write `scripts/seed.mjs` — populate DB
8. Test: `getSectionData()` returns correct typed data from MySQL

**Deliverable**: Data layer works end-to-end.

---

### Phase 3 — Public Components (Day 2–4)

Build components in order (top to bottom of page):

1. `Layout.astro` — wrapper importing Nav + Footer
2. `Navigation.astro`
3. `Hero.astro`
4. `Services.astro` — 4-card grid
5. `Discover.astro`
6. `FeatureCards.astro`
7. `Destinations.astro` — 6-card grid
8. `Packages.astro` — 6-card grid
9. `WhyUs.astro`
10. `FAQ.astro` — accordion
11. `Footer.astro`

Styles: Recreate with Tailwind CSS — earthy tones, gold accents, serif headings.

**Deliverable**: Full homepage renders from DB, falls back to hardcoded content if DB empty.

---

### Phase 4 — Custom Admin Panel (Day 4–5)

1. `AdminLayout.astro` — auth check in middleware
2. `admin/login.astro`
3. `admin/index.astro` — list of sections
4. `admin/sections/[slug].astro` — dynamic editor
5. `api/admin/sections/[slug].ts` — save with Zod validation
6. `api/admin/upload.ts` — image upload
7. Repeatable field UI for array fields
8. CSRF token middleware

**Deliverable**: Admin can edit any section with validation.

---

### Phase 5 — Assets & Polish (Day 5–6)

1. `scripts/download-images.mjs`
2. Convert to WebP via sharp
3. Organize into `public/images/`
4. Responsive image component
5. Mobile responsive testing
6. Cache invalidation on save
7. `api/health.ts` endpoint

---

### Phase 6 — Production Deployment (Day 6–7)

1. Create MySQL database on cPanel
2. Run schema on production
3. Configure `.env`
4. `bun run build` + deploy `dist/`
5. cPanel Node.js app setup
6. Seed script on production
7. Create admin user
8. Automated MySQL backups

---

## 10. Risk Register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| MySQL SDK patches break on StudioCMS update | High | High | Pin StudioCMS version. Test upgrades in isolation. |
| Schema drift between MySQL and SQLite | Medium | High | `init-mysql.sql` is source of truth. No CLI auto-migrations. |
| Empty IN() clause in admin operations | Medium | Medium | Guard array-based lookups. Log occurrences. |
| cPanel Node.js version too old | Medium | High | Check Node version first (need 18+). |
| Images hotlinked from WP break | Low | High | Download all locally in Phase 1. |
| Zod schema mismatch (write vs read) | Low | Medium | Same schema validated on both sides. |

---

## 11. Out of Scope

- Other pages (Safaris, Destination, Zanzibar, About, Contact)
- Blog posts
- Booking / e-commerce
- Multilingual content
- Automated WordPress data migration (content transcribed manually)
