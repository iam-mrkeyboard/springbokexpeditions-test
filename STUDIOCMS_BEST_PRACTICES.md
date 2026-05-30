# StudioCMS Best Practices — Building Astro Sites That Don't Break

> A comprehensive reference guide based on real-world integration of StudioCMS v0.4.4 with Astro. Covers what works, what breaks, and what to never do again.

**Reference projects**: [Two-Nature](https://twonature.com) (clean, 0 patches) and Springbok Expeditions (fragile, 3 patches).

---

## 1. Philosophy: What StudioCMS Actually Is

StudioCMS is **not a full CMS** like WordPress or Strapi. It's a **database layer with an admin API**. Its real value is:

| StudioCMS provides | StudioCMS is NOT |
|---|---|
| A database schema (19 tables) | A polished dashboard |
| An admin API (REST/RPC endpoints) | A WYSIWYG content editor |
| User auth and session management | A page builder |
| A plugin system | A drag-and-drop editor |
| An SDK for CRUD operations | A component library for your frontend |

**The golden rule**: Use StudioCMS for its **database and admin API**. Build everything else yourself.

### When to use the built-in dashboard vs custom admin

| Use built-in dashboard for | Build custom admin for |
|---|---|
| User management (create/edit admins) | Content editing (sections, pages) |
| System configuration | Image upload and management |
| Plugin management | Blog post editing |
| Developer-oriented tasks | Any non-technical user workflow |

---

## 2. Database: Always Use SQLite (libSQL)

### The problem with MySQL

StudioCMS's primary database target is **SQLite/libSQL**. MySQL support is incomplete and buggy:

```
❌ StudioCMS CLI migration: Creates 2 of 19 tables on MySQL
❌ Empty IN () clauses: MySQL rejects `WHERE id IN ()` (SQLite accepts)
❌ StringArrayFromString: Rejects numeric IDs in JSON arrays
❌ parseIdNumberArray: Expects numbers, gets strings from DB
❌ Required patches: 2 SDK patches just to make MySQL work
```

### The solution

```bash
# Always use SQLite for local dev
CMS_LIBSQL_URL=file:./mydatabase.db
```

```bash
# For production, use Turso (managed libSQL)
CMS_LIBSQL_URL=libsql://your-org-your-db.turso.io
TURSO_DB_AUTH_TOKEN=your-auth-token
```

### MySQL is OK for production only IF:

- You've already migrated and tested thoroughly
- You're on cPanel or shared hosting that can't run SQLite
- You accept that you need manual schema management and SDK patches

**Recommendation**: If you must use MySQL, follow Springbok's approach in [`database/init-mysql.sql`](database/init-mysql.sql) and [`SEED.md`](SEED.md). But expect friction.

---

## 3. Data Architecture: JSON Content, Not Raw HTML

### The wrong way (Springbok)

```
Content stored as: <h1>Title</h1><p>Text</p><div class="buttons">...</div>
Rendered with:     set:html={page.defaultContent.content}
```

**Why it breaks**:
- Non-technical users paste from Word → 50KB of inline styles injected
- A typo in HTML tag → entire section layout breaks
- Content is opaque blob → can't do fine-grained editing
- `set:html` is a security risk if content comes from untrusted sources

### The right way (Two-Nature)

```
Content stored as: {"title":"Hero Title","subtitle":"Tagline","backgroundImage":"/images/hero.jpg","showStars":true}
Rendered with:     <h1>{data.title}</h1><p>{data.subtitle}</p>
```

**Why it works**:
- Each field is individually editable with the right widget
- Validation catches errors before rendering
- No risk of injected HTML
- TypeScript autocompletion on all fields

### Implementation

#### Step 1: Define Zod schemas (`src/lib/schemas.ts`)

```typescript
import { z } from 'zod';

export const HeroSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  backgroundImage: z.string(),
  showStars: z.boolean().optional(),
});

export const AboutSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  description: z.string(),       // rendered with TinyMCE in admin
  imageUrl: z.string(),
  ctaText: z.string(),
  ctaLink: z.string(),
});

export const FeaturesSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  description: z.string(),
  imageUrls: z.array(z.string()),  // array field
  features: z.array(z.string()),   // array field
});

export const FooterSchema = z.object({
  logoUrl: z.string(),
  phone: z.array(z.string()),
  email: z.string(),
  navItems: z.array(z.object({
    label: z.string(),
    href: z.string(),
  })),
});

// etc...
```

#### Step 2: Generate TypeScript types (`src/types/sections.ts`)

```typescript
import type { z } from 'zod';
import type { HeroSchema, AboutSchema, FooterSchema } from '../lib/schemas';

export type HeroData = z.infer<typeof HeroSchema>;
export type AboutData = z.infer<typeof AboutSchema>;
export type FooterData = z.infer<typeof FooterSchema>;
```

#### Step 3: Store content as JSON

```javascript
// In your seed script or admin save handler
const content = JSON.stringify({
  subtitle: "Experience Luxury",
  title: "Welcome to Two Nature",
  backgroundImage: "/images/hero.jpg",
  showStars: true,
});

// Save to StudioCMSPageContent.content
```

---

## 4. Public Site: Direct SQL for Reads

### The wrong way (Springbok)

```typescript
import { SDKCoreJs } from 'studiocms:sdk';

const page = await SDKCoreJs.GET.page.bySlug('home-hero');
// Problems:
// - SDK adds caching layers you don't control
// - SDK returns page objects with nested structure
// - defaultContent.content vs defaultContent.content confusion
// - 4 SDK calls per page load = 4x overhead
```

### The right way (Two-Nature)

```typescript
// src/lib/cms.ts
import { createClient } from '@libsql/client/web';
import type { ZodType } from 'zod';

const db = createClient({ url: process.env.CMS_LIBSQL_URL || 'file:./data.db' });

export async function getSectionData<T>(
  slug: string,
  fallback: T,
  schema?: ZodType<T>
): Promise<T> {
  try {
    const result = await db.execute({
      sql: `SELECT c.content FROM StudioCMSPageData p
            JOIN StudioCMSPageContent c ON p.id = c.contentId
            WHERE p.slug = ? AND c.contentLang = 'en'`,
      args: [slug],
    });

    const row = result.rows[0];
    if (!row?.content) return fallback;

    const parsed = JSON.parse(row.content as string);

    if (schema) {
      const validated = schema.safeParse(parsed);
      if (validated.success) return validated.data;
      console.warn(`Schema validation failed for "${slug}"`, validated.error);
      return fallback;
    }

    return parsed as T;
  } catch (err) {
    console.warn(`Failed to fetch "${slug}", using fallback`, err);
    return fallback;
  }
}
```

**Why direct SQL**:
- One SQL query per component → faster than SDK
- Bypasses SDK bugs (StringArrayFromString, parseIdNumberArray)
- Zero shadow DOM or form issues
- Type-safe via Zod schemas
- Fallbacks built in

### Component pattern (the template every component should follow)

```astro
---
import { getSectionData } from '../lib/cms';
import { HeroSchema } from '../lib/schemas';
import type { HeroData } from '../types/sections';

// 1. Define typed fallback for when DB is empty
const fallback: HeroData = {
  subtitle: 'Welcome',
  title: 'Default Title',
  backgroundImage: '/images/default.jpg',
};

// 2. Fetch and validate in one line
const data = await getSectionData('section-hero', fallback, HeroSchema);
---

<!-- 3. Render with type-safe Astro expressions -->
<section style="background-image: url('{data.backgroundImage}')">
  <h2>{data.subtitle}</h2>
  <h1>{data.title}</h1>
  {data.showStars && <StarRating />}
</section>
```

**Rules**:
- Every component gets fallback data
- Never use `set:html`
- Always validate with Zod
- Give each section a unique slug (e.g., `section-hero`, `section-about`)
- Components are self-contained — each fetches its own data

### Adding SSR caching (fixing two-nature's gap)

Two-nature has NO caching — every page load runs N SQL queries. For production:

```typescript
// src/lib/cms.ts — add caching
const cache = new Map<string, { data: unknown; ts: number }>();
const TTL = 60_000; // 1 minute

export async function getSectionData<T>(
  slug: string,
  fallback: T,
  schema?: ZodType<T>,
  skipCache = false
): Promise<T> {
  if (!skipCache) {
    const cached = cache.get(slug);
    if (cached && Date.now() - cached.ts < TTL) {
      return cached.data as T;
    }
  }

  const data = await fetchFromDb(slug, fallback, schema);
  cache.set(slug, { data, ts: Date.now() });
  return data;
}

// Call this from the save API to invalidate cache
export function invalidateCache(slug: string) {
  cache.delete(slug);
}
```

---

## 5. Admin Panel: Build Custom, Don't Patch the Built-in

### The wrong way (Springbok)

```
❌ Patched EditPage.astro in node_modules
❌ Replaced SunEditor with <textarea>
❌ Form submission broken by shadow DOM
❌ Save button does GET redirect instead of API call
❌ 3 patches, all fragile
```

### The right way (Two-Nature)

```
✅ Custom /admin/sections/[slug].astro page
✅ Uses SDKCoreJs for reads, direct fetch POST for saves
✅ Field-type-appropriate widgets (text input, TinyMCE, checkbox, JSON textarea, image upload)
✅ Simple <form> element — no shadow DOM, no slot projection
✅ Client-side form handler — e.preventDefault() + fetch()
✅ Save endpoint at /api/admin/sections/[slug].ts
```

### Admin panel structure

```
src/pages/admin/
├── login.astro              # Custom login page
├── index.astro              # Dashboard — lists all sections
├── sections/
│   ├── index.astro          # Section list
│   └── [slug].astro         # Section editor (dynamic route)
└── blog/
    ├── index.astro          # Blog post list
    └── [slug].astro         # Blog post editor

src/pages/api/admin/
├── sections/[slug].ts       # Save section data (POST)
├── blog/index.ts            # Blog CRUD
├── blog/[slug].ts           # Blog CRUD by slug
├── images.ts                # List uploaded images
├── upload.ts                # Upload new images
└── logout.ts                # Session destroy
```

### Section editor implementation

```astro
---
// src/pages/admin/sections/[slug].astro
import AdminLayout from '../../../layouts/AdminLayout.astro';
import { runSDK, SDKCoreJs } from 'studiocms:sdk';

const slug = Astro.params.slug;
const page = await runSDK(SDKCoreJs.GET.page.bySlug(slug));

let content: Record<string, unknown> = {};
if (page?.defaultContent?.content) {
  try { content = JSON.parse(page.defaultContent.content); } catch {}
}

// Field registry — defines what fields each section has
const sectionFields: Record<string, string[]> = {
  'section-hero': ['subtitle', 'title', 'backgroundImage', 'showStars'],
  'section-about': ['subtitle', 'title', 'description', 'imageUrl', 'ctaText', 'ctaLink'],
  'section-footer': ['logoUrl', 'phone', 'address', 'email', 'navItems'],
};

const fields = sectionFields[slug] || [];
---

<AdminLayout>
  <form id="sectionForm" data-slug={slug}>
    {fields.map((field) => {
      const value = content[field];
      const label = field.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase());

      // Rich text fields → TinyMCE
      if (field === 'description' || field === 'quote') {
        return (
          <div>
            <label>{label}</label>
            <textarea id={`editor-${field}`} name={field} data-rich>{value ?? ''}</textarea>
          </div>
        );
      }

      // Array fields → JSON textarea
      if (field === 'imageUrls' || field === 'features' || field === 'navItems') {
        const arr = Array.isArray(value) ? value : [];
        return (
          <div>
            <label>{label} (JSON array)</label>
            <textarea name={field} rows={4} class="font-mono text-sm">
              {JSON.stringify(arr, null, 2)}
            </textarea>
          </div>
        );
      }

      // Boolean fields → checkbox
      if (field === 'showStars') {
        return (
          <div class="flex items-center gap-2">
            <input type="checkbox" name={field} checked={!!value} />
            <label>{label}</label>
          </div>
        );
      }

      // Image fields → text input + upload + gallery
      if (field.endsWith('Image') || field.endsWith('Url')) {
        return (
          <div>
            <label>{label}</label>
            <div class="flex gap-2">
              <input type="text" name={field} value={value ?? ''} id={`input-${field}`} />
              <button type="button" data-field={field} class="browse-btn">Browse</button>
            </div>
            <div class="upload-zone" data-field={field}>
              Drop image or click to upload
            </div>
          </div>
        );
      }

      // Default → plain text input
      return (
        <div>
          <label>{label}</label>
          <input type="text" name={field} value={value ?? ''} />
        </div>
      );
    })}

    <button type="submit">Save Changes</button>
  </form>
</AdminLayout>

<script>
  import tinymce from 'tinymce/tinymce';

  // Initialize TinyMCE only on rich text fields
  document.querySelectorAll('textarea[data-rich]').forEach((el) => {
    tinymce.init({
      target: el,
      plugins: 'lists link',
      toolbar: 'undo redo | bold italic | bullist numlist | link',
      menubar: false,
      height: 300,
    });
  });

  // Form submit → JSON POST to save API
  const form = document.getElementById('sectionForm')!;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);        // ✅ No shadow DOM = FormData works
    const data: Record<string, unknown> = {};

    for (const [key, val] of fd.entries()) {
      // Parse JSON arrays back to objects
      if (['imageUrls','features','navItems'].includes(key)) {
        try { data[key] = JSON.parse(val as string); } catch { data[key] = val; }
      } else if (key === 'showStars') {
        data[key] = fd.has('showStars');
      } else {
        data[key] = val;
      }
    }

    await fetch(`/api/admin/sections/${form.dataset.slug}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  });
</script>
```

### Save endpoint (the API that receives form data)

```typescript
// src/pages/api/admin/sections/[slug].ts
import type { APIRoute } from 'astro';
import { runSDK, SDKCoreJs } from 'studiocms:sdk';

export const POST: APIRoute = async ({ request, params }) => {
  const slug = params.slug!;
  const data = await request.json();

  const page = await runSDK(SDKCoreJs.GET.page.bySlug(slug));
  if (!page?.defaultContent) {
    return new Response(JSON.stringify({ error: 'Section not found' }), { status: 404 });
  }

  await runSDK(SDKCoreJs.UPDATE.pageContent({
    id: page.defaultContent.id,
    contentId: page.id,
    contentLang: 'en',
    content: JSON.stringify(data),     // Store as JSON string
  }));

  return new Response(JSON.stringify({ success: true }));
};
```

### Why this form works and Springbok's doesn't

| | Two-Nature custom admin | Springbok patched dashboard |
|---|---|---|
| Form element | Plain `<form>` without shadow wrapper | `<form>` inside `<page-editor-swapper>` (shadow DOM + slot) |
| FormData | `new FormData(form)` ✓ | `new FormData(form)` → empty ✗ |
| preventDefault | Works normally | Fails in shadow slot browsers |
| Submit handler | `fetch('/api/admin/...')` | `dashboardClient.content.updatePage()` via Effect |
| Complexity | Simple, debuggable | Effect pipeline, hidden errors |
| Patches | Zero | Three |

### 5.1 Production-Grade Save Endpoint (Zod + CSRF + Cache Invalidation)

The basic save endpoint works, but for production it needs validation, CSRF protection, and cache invalidation:

```typescript
// src/pages/api/admin/sections/[slug].ts — PRODUCTION-READY
import type { APIRoute } from 'astro';
import { runSDK, SDKCoreJs } from 'studiocms:sdk';
import { getSchemaForSlug, invalidateCache } from '../../../lib/cms';

// Map section slugs to their Zod schemas
const schemaMap: Record<string, ZodTypeAny> = {
  'section-hero': HeroSchema,
  'section-about': AboutSchema,
  'section-footer': FooterSchema,
  'section-navigation': NavigationSchema,
  // ... all sections
};

export const POST: APIRoute = async ({ request, params, cookies }) => {
  const slug = params.slug!;

  // 1. CSRF check
  const csrfCookie = cookies.get('csrf-token');
  const csrfHeader = request.headers.get('x-csrf-token');
  if (!csrfCookie || !csrfHeader || csrfCookie.value !== csrfHeader) {
    return new Response(JSON.stringify({ error: 'Invalid CSRF token' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // 2. Write-side validation with Zod
  const schema = schemaMap[slug];
  if (!schema) {
    return new Response(JSON.stringify({ error: `No schema for "${slug}"` }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const rawData = await request.json();
  const validated = schema.safeParse(rawData);

  if (!validated.success) {
    return new Response(JSON.stringify({
      error: 'Validation failed',
      details: validated.error.errors.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // 3. Save validated data (not raw data)
  const page = await runSDK(SDKCoreJs.GET.page.bySlug(slug));
  if (!page?.defaultContent) {
    return new Response(JSON.stringify({ error: 'Section not found' }), { status: 404 });
  }

  await runSDK(SDKCoreJs.UPDATE.pageContent({
    id: page.defaultContent.id,
    contentId: page.id,
    contentLang: 'en',
    content: JSON.stringify(validated.data),    // Use validated.data, not rawData
  }));

  // 4. Invalidate read cache so public pages see changes immediately
  invalidateCache(slug);

  return new Response(JSON.stringify({ success: true, message: 'Saved successfully' }));
};
```

### 5.2 CSRF Token Implementation

Generate a token on every admin page load, store it in a cookie, and send it back in a header on form submit:

```astro
---
// src/layouts/AdminLayout.astro
// Generate CSRF token on page load
const csrfToken = crypto.randomUUID();
Astro.cookies.set('csrf-token', csrfToken, {
  httpOnly: false,  // JS needs to read it
  sameSite: 'strict',
  path: '/',
  maxAge: 60 * 60,  // 1 hour
});
---

<html>
  <head>
    <meta name="csrf-token" content={csrfToken} />
  </head>
  <!-- ... -->
</html>
```

```javascript
// In every admin form's submit handler
const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
await fetch(`/api/admin/sections/${slug}`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-csrf-token': csrfToken || '',
  },
  body: JSON.stringify(data),
});
```

### 5.3 Repeatable Field UI (Replace JSON Textareas)

Never expose raw JSON to non-technical users. Use a dynamic list component:

```astro
---
// RepeatableField.astro — reusable component
interface Props {
  name: string;
  values: string[];
  placeholder?: string;
}
const { name, values = [], placeholder = 'Enter value' } = Astro.props;
const fieldId = `repeatable-${name}-${Math.random().toString(36).substr(2, 6)}`;
---
<div class="repeatable-field" data-repeatable={name} id={fieldId}>
  <template data-repeatable-template>
    <div class="repeatable-row flex gap-2 mb-2">
      <input type="text" name={`${name}[]`} value="" placeholder={placeholder} class="flex-1" />
      <button type="button" class="remove-row-btn text-red-500 hover:text-red-700" aria-label="Remove item">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>
  </template>

  <div data-repeatable-container>
    {values.map((val, i) => (
      <div class="repeatable-row flex gap-2 mb-2">
        <input type="text" name={`${name}[]`} value={val} placeholder={placeholder} class="flex-1" />
        <button type="button" class="remove-row-btn" aria-label="Remove item">✕</button>
      </div>
    ))}
  </div>

  <button type="button" data-repeatable-add class="btn-gold text-xs px-3 py-2 mt-2">
    + Add {name.replace(/([A-Z])/g, ' $1').toLowerCase()}
  </button>
</div>

<script>
  // Client-side logic for add/remove
  const container = document.getElementById('{fieldId}');
  const template = container?.querySelector('[data-repeatable-template]');
  const listContainer = container?.querySelector('[data-repeatable-container]');
  const addBtn = container?.querySelector('[data-repeatable-add]');

  addBtn?.addEventListener('click', () => {
    if (!template || !listContainer) return;
    const clone = (template.content.firstElementChild as HTMLElement).cloneNode(true);
    clone.querySelector('.remove-row-btn')?.addEventListener('click', () => clone.remove());
    listContainer.appendChild(clone);
  });

  container?.querySelectorAll('.remove-row-btn').forEach((btn) => {
    btn.addEventListener('click', () => btn.closest('.repeatable-row')?.remove());
  });
</script>
```

In the section editor, replace JSON textareas with the component:

```astro
<!-- Before: JSON textarea (bad for non-technical users) -->
<textarea name="features" rows={4}>{JSON.stringify(pageData.features || [], null, 2)}</textarea>

<!-- After: Repeatable field UI -->
<RepeatableField name="features" values={pageData.features || []} placeholder="Feature text" />
```

In the form submit handler, collect array values:

```javascript
// Collect array fields from repeatable inputs
const features = [...form.querySelectorAll('input[name="features[]"]')]
  .map((el) => (el as HTMLInputElement).value)
  .filter(Boolean);

const navItems = [...form.querySelectorAll('.repeatable-row')]
  .map((row) => {
    const inputs = row.querySelectorAll('input');
    return {
      label: (inputs[0] as HTMLInputElement)?.value || '',
      href: (inputs[1] as HTMLInputElement)?.value || '',
    };
  })
  .filter((item) => item.label && item.href);

data.features = features;
data.navItems = navItems;
```

### 5.4 Rich Text Sanitization

TinyMCE stores raw HTML. For production, sanitize both on save AND render:

```typescript
// src/lib/sanitize.ts
import DOMPurify from 'dompurify';

const ALLOWED_TAGS = ['p', 'br', 'strong', 'em', 'a', 'ul', 'ol', 'li', 'blockquote'];
const ALLOWED_ATTR = ['href', 'target', 'rel'];

export function sanitizeHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOW_DATA_ATTR: false,
  });
}
```

```typescript
// In save endpoint — sanitize before storing
import { sanitizeHtml } from '../../../lib/sanitize';

if (validated.data.description) {
  validated.data.description = sanitizeHtml(validated.data.description);
}
```

Better alternative: **use Markdown instead of TinyMCE** for rich text fields. Markdown is:
- Safer (no inline styles, no `<script>` risk)
- Easier to validate (it's plain text)
- Version-control friendly
- Renderable with `marked` or `mdast`

```typescript
// schema — description stores markdown, not HTML
description: z.string(),

// component — render markdown to HTML at build time
import { marked } from 'marked';

<div class="content" set:html={marked.parse(data.description)} />
```

Markdown eliminates the sanitization problem entirely.

---

## 6. Authentication

### Two-Nature's approach

```
StudioCMS built-in auth: DISABLED (authConfig.enabled: false)
Custom middleware:       Checks Astro session for userId
Login:                  Custom /admin/login page
Logout:                 Custom /api/admin/logout
Session:                Astro's built-in session (set via studiocms_api/auth/login)
```

### Recommended approach

**Option A: Use StudioCMS auth (simpler)**
```javascript
// studiocms.config.mjs
authConfig: {
  enabled: true,
  providers: {
    usernameAndPassword: true,
    usernameAndPasswordConfig: {
      allowUserRegistration: false,  // Only you create users
    },
  },
},
```
Then use StudioCMS dashboard at `/dashboard` for creating admin accounts. The custom admin pages use `Astro.locals.StudioCMS.user` to check auth.

**Option B: Custom auth (two-nature's approach)**
Disable StudioCMS auth and build your own login flow. Use `context.session` for persistence.

**Both work.** Option A is simpler. Option B gives more control.

---

## 7. Editors: Choose the Right Widget per Field

### Widget selection guide

| Content type | Widget | Stores | Notes |
|---|---|---|---|
| Short text (title, subtitle, location) | `<input type="text">` | Plain text | Users can't break anything |
| Paragraph text (description, quote) | TinyMCE or CodeMirror | HTML (if TinyMCE) or Markdown (if CodeMirror) | Rich text only where needed |
| Toggle (featured, showStars) | `<input type="checkbox">` | Boolean | Clear yes/no |
| Arrays (features[], navItems[]) | Textarea with JSON + validation | JSON string | Need Zod validation on save too **(two-nature gap)** |
| Images | Input + upload + gallery browser | URL string | Drag-drop and browse |
| Numbers (price, duration) | `<input type="number">` | Number | Input validation # |
| Slug (URL path) | `<input type="text">` with validation | String | Auto-generate from title |

### Fixing two-nature's TinyMCE + array gaps

**Gap 1: TinyMCE stores raw HTML in description fields**

Two-nature uses TinyMCE for `description` fields, storing raw HTML. This re-introduces the `set:html` risk. Fix:

```astro
<!-- In admin: use TinyMCE with minimal toolbar -->
tinymce.init({
  toolbar: 'undo redo | bold italic | bullist numlist | link',
  valid_elements: 'p,br,strong,em,a[href|target],ul,ol,li',
  // Block inline styles
  invalid_styles: 'color font-size font-family background',
});

<!-- In component: sanitize before rendering -->
<div class="content" set:html={sanitizeHtml(data.description)} />
```

Or better: use **Markdown** instead of TinyMCE for rich text:

```typescript
// schema
description: z.string(),  // stores markdown

// component
import { marked } from 'marked';
<div set:html={marked.parse(data.description)} />
```

Markdown is safer (no inline styles) and easier to validate.

**Gap 2: JSON textareas for arrays break on syntax errors**

Two-nature has non-technical users editing raw JSON arrays. One missing comma breaks the entire section. Fix: **add save-time validation**:

```javascript
// In the save handler, validate JSON arrays before submitting
for (const field of ['features', 'navItems', 'imageUrls']) {
  const ta = form.querySelector(`textarea[name="${field}"]`);
  if (ta && ta.value.trim()) {
    try {
      JSON.parse(ta.value);
    } catch {
      alert(`${field} contains invalid JSON. Please fix it.`);
      return; // Don't submit
    }
  }
}
```

Or better: build a **repeatable field UI** instead of JSON textareas:

```html
<div class="array-field" data-name="features">
  <div class="array-items">
    <input type="text" name="features.0" value="First feature" />
    <input type="text" name="features.1" value="Second feature" />
  </div>
  <button type="button" class="add-item">+ Add feature</button>
</div>
```

---

## 8. Image Management

### Two-Nature's image handling

```
Upload:   Drag-drop + Browse Gallery → /api/admin/upload
Storage:  Saves to public/images/{section}/
Gallery:  /api/admin/images → returns all uploaded image URLs
Preview:  Shows thumbnail in admin when URL is entered
```

### Recommended image pipeline

```typescript
// src/pages/api/admin/upload.ts
export const POST: APIRoute = async ({ request }) => {
  const formData = await request.formData();
  const file = formData.get('image') as File;
  const section = formData.get('section') as string || 'uploads';

  // 1. Generate safe filename
  const ext = file.name.split('.').pop();
  const filename = `${Date.now()}-${Math.random().toString(36).substr(2, 6)}.${ext}`;

  // 2. Optimize with sharp
  const buffer = await file.arrayBuffer();
  const optimized = await sharp(Buffer.from(buffer))
    .resize(1920, 1080, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();

  // 3. Save to S3 or local
  // (two-nature saves locally to public/images/)
  const destination = `/images/${section}/${filename.replace(ext, 'webp')}`;
  await saveFile(destination, optimized);

  return new Response(JSON.stringify({ success: true, url: destination }));
};
```

### Production-ready image pipeline (sharp + WebP + responsive)

Two-Nature stores raw uploads. For production, optimize on upload:

```typescript
// src/pages/api/admin/upload.ts — PRODUCTION IMAGE PIPELINE
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { generateFilename } from '../../../lib/storage';
import { sanitizeHtml } from '../../../lib/sanitize';

const IMAGE_SIZES = {
  thumbnail: { width: 400,  height: 300,  quality: 70  },
  medium:    { width: 800,  height: 600,  quality: 80  },
  large:     { width: 1920, height: 1080, quality: 85  },
};

export const POST: APIRoute = async ({ request }) => {
  const formData = await request.formData();
  const file = formData.get('image') as File;
  const section = (formData.get('section') as string) || 'uploads';

  if (!file || !file.type.startsWith('image/')) {
    return new Response(JSON.stringify({ error: 'Invalid file. Only images allowed.' }), { status: 400 });
  }

  if (file.size > 10 * 1024 * 1024) {  // 10MB limit
    return new Response(JSON.stringify({ error: 'File too large. Max 10MB.' }), { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const baseName = generateFilename(file.name);
  const urls: Record<string, string> = {};

  for (const [size, config] of Object.entries(IMAGE_SIZES)) {
    const optimized = await sharp(buffer)
      .resize(config.width, config.height, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: config.quality })
      .toBuffer();

    const filename = `${baseName}-${size}.webp`;
    const path = `public/images/${section}/${filename}`;
    await Bun.write(path, optimized);   // or fs.writeFileSync
    urls[size] = `/images/${section}/${filename}`;
  }

  // Return all sizes — component wrapper picks the right one
  return new Response(JSON.stringify({
    success: true,
    urls,
    alt: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
  }));
};
```

```typescript
// src/lib/storage.ts
export function generateFilename(original: string): string {
  const name = original.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
  const unique = Math.random().toString(36).substr(2, 6);
  return `${name}-${unique}`;
}
```

### Responsive image component

```astro
---
// src/components/ResponsiveImage.astro
interface Props {
  src: string
  alt: string
  class?: string
  loading?: 'lazy' | 'eager'
}
const { src, alt, class: className = '', loading = 'lazy' } = Astro.props;

// src is the original URL (e.g., /images/hero/main.jpg)
// Generate responsive URLs by inserting the size suffix
const srcWebP = src.replace(/\.[^.]+$/, '.webp');  // fallback
const srcThumb = src.replace(/\.([^.]+)$/, '-thumbnail.webp');
const srcMedium = src.replace(/\.([^.]+)$/, '-medium.webp');
const srcLarge = src.replace(/\.([^.]+)$/, '-large.webp');
---

<picture>
  <source srcset={srcThumb} media="(max-width: 480px)" />
  <source srcset={srcMedium} media="(max-width: 1024px)" />
  <source srcset={srcLarge} media="(min-width: 1025px)" />
  <img
    src={srcWebP}
    alt={alt}
    loading={loading}
    class={className}
    decoding="async"
  />
</picture>
```

---

## 9. Production Hardening

### 9.1 Caching with Invalidation

Two-Nature has zero caching — every page load hits the database N times (once per component). Add caching to make it production-ready:

```typescript
// src/lib/cms.ts — ADD THESE
const cache = new Map<string, { data: unknown; ts: number }>();
const CACHE_TTL = 60_000;  // 1 minute

function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (entry && Date.now() - entry.ts < CACHE_TTL) {
    return entry.data as T;
  }
  return null;
}

function setCache(key: string, data: unknown) {
  cache.set(key, { data, ts: Date.now() });
}

export function invalidateCache(slug: string) {
  cache.delete(slug);
}

// Update getSectionData to use cache
export async function getSectionData<T>(
  slug: string,
  fallback: T,
  schema?: ZodType<T>,
  skipCache = false
): Promise<T> {
  if (!skipCache) {
    const cached = getCached<T>(slug);
    if (cached !== null) return cached;
  }

  const result = await getDb().execute({
    sql: `SELECT c.content FROM StudioCMSPageData p
          JOIN StudioCMSPageContent c ON p.id = c.contentId
          WHERE p.slug = ? AND c.contentLang = 'en'`,
    args: [slug],
  });

  const row = result.rows[0];
  if (!row?.content) return fallback;

  const parsed = JSON.parse(row.content as string);

  let data: T;
  if (schema) {
    const validated = schema.safeParse(parsed);
    data = validated.success ? validated.data : fallback;
  } else {
    data = parsed as T;
  }

  setCache(slug, data);
  return data;
}
```

**When to invalidate**: Call `invalidateCache(slug)` in every save endpoint after a successful write. The next public request fetches fresh data.

**For Redis instead of memory** (multi-process deployments):

```typescript
import { Redis } from 'ioredis';
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

async function getCached<T>(key: string): Promise<T | null> {
  const raw = await redis.get(`cms:${key}`);
  return raw ? JSON.parse(raw) as T : null;
}

async function setCache(key: string, data: unknown, ttl = 60) {
  await redis.setex(`cms:${key}`, ttl, JSON.stringify(data));
}

async function invalidateCache(slug: string) {
  await redis.del(`cms:${slug}`);
}
```

### 9.2 Health Checks

Add a health endpoint to monitor your deployment:

```typescript
// src/pages/api/health.ts
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const checks: Record<string, { status: 'ok' | 'error'; latency?: number }> = {};

  // 1. Database connectivity
  const dbStart = Date.now();
  try {
    const { getDb } = await import('../../lib/cms');
    await getDb().execute({ sql: 'SELECT 1', args: [] });
    checks.database = { status: 'ok', latency: Date.now() - dbStart };
  } catch (err) {
    checks.database = { status: 'error', latency: Date.now() - dbStart };
  }

  // 2. Disk space
  try {
    const { execSync } = await import('child_process');
    const output = execSync('df -h /').toString();
    checks.disk = { status: output.includes('100%') ? 'error' : 'ok' };
  } catch {
    checks.disk = { status: 'error' };
  }

  const allOk = Object.values(checks).every((c) => c.status === 'ok');

  return new Response(JSON.stringify({
    status: allOk ? 'healthy' : 'degraded',
    timestamp: new Date().toISOString(),
    checks,
  }), {
    status: allOk ? 200 : 503,
    headers: { 'Content-Type': 'application/json' },
  });
};
```

**Monitor with**:
- UptimeRobot (free, pings `/api/health` every 5 minutes)
- Sentry for error tracking (`@sentry/astro`)
- Self-hosted: Grafana + Prometheus if you have infrastructure

### 9.3 Error Monitoring

Zod validation failures on read silently fall back to fallback data. Add monitoring so you know when content is broken:

```typescript
// In getSectionData, after validation failure:
if (schema) {
  const validated = schema.safeParse(parsed);
  if (!validated.success) {
    console.error(`[CMS] Schema validation failed for "${slug}"`, {
      errors: validated.error.errors,
      rawContent: parsed
    });

    // Optionally notify admin
    if (process.env.NODE_ENV === 'production') {
      await fetch(`${process.env.ADMIN_SLACK_WEBHOOK}`, {
        method: 'POST',
        body: JSON.stringify({
          text: `⚠ CMS validation failed for section "${slug}". Falling back to hardcoded content.`
        })
      }).catch(() => {});
    }
  }
}
```

### 9.4 Automated Backups

#### SQLite backups

```bash
#!/bin/bash
# scripts/backup-db.sh — run via cron every hour
BACKUP_DIR="/backups/sqlite"
DB_PATH="/home/app/data/studiocms.db"
TIMESTAMP=$(date +%Y%m%d-%H%M%S)

sqlite3 "$DB_PATH" ".backup '${BACKUP_DIR}/studiocms-${TIMESTAMP}.db'"

# Keep only last 48 backups (2 days at hourly)
ls -t ${BACKUP_DIR}/studiocms-*.db | tail -n +49 | xargs rm -f
```

```crontab
# Hourly DB backups
0 * * * * /home/app/scripts/backup-db.sh >> /var/log/backups.log 2>&1
```

#### Turso backups

Turso has built-in point-in-time recovery. Enable it in the dashboard. For manual exports:

```bash
turso db shell my-db .dump > dump.sql
```

### 9.5 Testing

```typescript
// tests/schemas.test.ts — unit tests for Zod schemas
import { describe, it, expect } from 'vitest';
import { HeroSchema } from '../src/lib/schemas';

describe('HeroSchema', () => {
  it('accepts valid data', () => {
    const result = HeroSchema.safeParse({
      subtitle: 'Welcome',
      title: 'Two Nature',
      backgroundImage: '/images/hero.webp',
      showStars: true,
    });
    expect(result.success).toBe(true);
  });

  it('rejects missing title', () => {
    const result = HeroSchema.safeParse({
      subtitle: 'Welcome',
      backgroundImage: '/images/hero.webp',
    });
    expect(result.success).toBe(false);
    expect(result.error!.errors[0].path).toContain('title');
  });

  it('rejects invalid types', () => {
    const result = HeroSchema.safeParse({
      subtitle: 'Welcome',
      title: 123,          // should be string
      backgroundImage: '/images/hero.webp',
    });
    expect(result.success).toBe(false);
  });
});
```

```typescript
// tests/api.test.ts — integration test for save endpoint
import { describe, it, expect } from 'vitest';

describe('POST /api/admin/sections/[slug]', () => {
  it('validates input before saving', async () => {
    const response = await fetch('http://localhost:4321/api/admin/sections/section-hero', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ invalid: 'data' }),
    });
    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.error).toBe('Validation failed');
  });
});
```

### 9.6 Environment Validation

Validate required env vars on startup to catch misconfigurations early:

```typescript
// src/lib/env.ts — run at app startup
const required = ['CMS_LIBSQL_URL', 'CMS_ENCRYPTION_KEY'];

export function validateEnv() {
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    console.error(`Missing required environment variables: ${missing.join(', ')}`);
    process.exit(1);
  }

  if ((process.env.CMS_ENCRYPTION_KEY?.length || 0) < 32) {
    console.error('CMS_ENCRYPTION_KEY must be at least 32 characters');
    process.exit(1);
  }
}
```

---

## 10. Seed Scripts

### Use StudioCMS SDK to seed (better than raw SQL)

Two-nature seeds with raw SQL (works for SQLite but fragile). Better approach:

```javascript
// scripts/seed.mjs
import { SDKCoreJs, runSDK } from 'studiocms:sdk';
import sections from '../src/data/sections.json' with { type: 'json' };

for (const [key, section] of Object.entries(sections)) {
  const page = await runSDK(SDKCoreJs.GET.page.bySlug(section.slug));

  if (page) {
    // Update existing
    await runSDK(SDKCoreJs.UPDATE.pageContent({
      id: page.defaultContent.id,
      contentId: page.id,
      contentLang: 'en',
      content: JSON.stringify(section.content),
    }));
  } else {
    // Create new
    await runSDK(SDKCoreJs.POST.page({
      pageData: {
        title: section.title,
        slug: section.slug,
        package: 'studiocms',
        contentLang: 'en',
        // ... required fields
      },
      pageContent: {
        content: JSON.stringify(section.content),
        contentLang: 'en',
      },
    }));
  }
}
```

Using the SDK ensures the data goes through proper validation and your seed stays compatible with future StudioCMS versions.

---

## 11. Seed Data Format

### Content should be JSON, not HTML

```
// src/data/sections.json
{
  "hero": {
    "slug": "section-hero",
    "title": "Hero Section",
    "content": {
      "subtitle": "Experience Luxury",
      "title": "Welcome to Two Nature",
      "backgroundImage": "/images/hero/main.jpg",
      "showStars": true
    }
  },
  "about": {
    "slug": "section-about",
    "title": "About Section",
    "content": {
      "subtitle": "Our Story",
      "title": "About Two Nature",
      "description": "A paragraph about the company...",
      "imageUrl": "/images/about/team.jpg",
      "ctaText": "Learn More",
      "ctaLink": "/about-us/"
    }
  }
}
```

---

## 12. Deployment

### Production checklist

```
□ SQLite database configured (Turso or local file)
□ Astro SSR adapter configured (@astrojs/node)
□ site in astro.config.mjs set to production URL
□ Encryption key generated (openssl rand --base64 16)
□ Admin user created via /dashboard start page
□ Seed data imported
□ Custom admin routes protected with auth middleware
□ Image upload tested
□ All Zod schemas tested against real data
□ Fallback data exists in every component
□ Zero patch-package dependencies
□ Build succeeds without --legacy-peer-deps
```

### Production build

```bash
# Install with bun (no peer dep issues)
bun install

# Build
bun run build             # or npm run build

# Start server
node dist/server/entry.mjs
```

### cPanel deployment (if MySQL is required)

See [`DEPLOY.md`](./DEPLOY.md) for detailed instructions. TL;DR:

```
1. MySQL: Create DB via cPanel MySQL Wizard
2. Schema: Run database/init-mysql.sql
3. Build:   npm run build (local or cPanel)
4. Start:   node dist/server/entry.mjs
5. Env:     NPM_CONFIG_LEGACY_PEER_DEPS=true (for cPanel npm install)
```

---

## 13. Anti-Patterns: What Broke Springbok

### Anti-pattern 1: Patching node_modules

```
❌ patch-package on studiocms, @withstudiocms/kysely, @withstudiocms/sdk
   Every StudioCMS update breaks patches
```

✅ Build custom admin instead of patching the built-in dashboard.
✅ Report SDK bugs upstream instead of patching.

### Anti-pattern 2: Raw HTML in content field

```
❌ Storing <h1>Title</h1><p>Text</p> in defaultContent.content
❌ Rendering with set:html
```

✅ Store structured JSON with typed fields.
✅ Render with Astro expressions, never set:html for user content.

### Anti-pattern 3: SDK for public reads

```
❌ 4+ SDKCoreJs calls per page load
❌ SDK caching layer causes stale data
❌ SDK bugs surface on public pages
```

✅ Direct SQL for public reads. SDK only for admin writes.

### Anti-pattern 4: No validation

```
❌ Silent crashes when content is corrupted
❌ TypeError from .match() on objects
❌ Fallback data used without developer knowing
```

✅ Zod validation at render time.
✅ Log warnings when validation fails so you know.

### Anti-pattern 5: Inconsistent patterns

```
❌ 4 different data access patterns across 8 components
❌ Some SDK, some hardcoded, some JSON parsing
```

✅ One pattern: `getSectionData(slug, fallback, Schema)`.
✅ Every component follows it.

### Anti-pattern 6: Forcing MySQL when SQLite works

```
❌ XAMPP setup
❌ Manual schema conversion (19 tables)
❌ Empty IN() clause bugs
❌ Type coercion issues
```

✅ SQLite for dev. Turso for production. MySQL only as last resort.

### Anti-pattern 7: npm --legacy-peer-deps

```
❌ Skipped peer deps require manual install of 11+ packages
❌ Effect ecosystem version conflicts
```

✅ Use `bun install` (handles peer deps correctly).

---

## 14. Quick Start Template

### Minimal project structure

```
my-studiocms-site/
├── astro.config.mjs
├── studiocms.config.mjs
├── package.json
├── tsconfig.json
├── .env                          # CMS_LIBSQL_URL, CMS_ENCRYPTION_KEY
├── .gitignore
├── src/
│   ├── middleware.ts              # Auth guard for admin routes
│   ├── lib/
│   │   ├── cms.ts                 # getSectionData(), direct SQL
│   │   ├── schemas.ts             # Zod schemas per section
│   │   └── storage.ts             # Image upload helpers
│   ├── types/
│   │   └── sections.ts            # TypeScript types from Zod
│   ├── components/
│   │   ├── Navigation.astro       # getSectionData('section-nav')
│   │   ├── Hero.astro             # getSectionData('section-hero')
│   │   ├── About.astro            # getSectionData('section-about')
│   │   └── Footer.astro           # getSectionData('section-footer')
│   ├── layouts/
│   │   ├── Layout.astro           # Public layout
│   │   └── AdminLayout.astro      # Admin layout
│   ├── data/
│   │   └── sections.json          # Seed data as JSON
│   ├── pages/
│   │   ├── index.astro            # Public homepage
│   │   └── admin/
│   │       ├── login.astro        # Custom login
│   │       ├── index.astro        # Dashboard
│   │       └── sections/
│   │           ├── index.astro    # Section list
│   │           └── [slug].astro   # Section editor
│   ├── styles/
│   │   └── global.css
│   └── api/
│       └── admin/
│           ├── sections/[slug].ts # Save section (SDK write)
│           ├── images.ts          # List images
│           └── upload.ts          # Upload image
├── public/
│   └── images/
├── scripts/
│   └── seed.mjs                   # Seed DB using SDK
└── database/
    └── init-mysql.sql             # Only if using MySQL
```

### Minimal studiocms.config.mjs

```javascript
import { defineStudioCMSConfig } from 'studiocms/config';
import studioCMSHTML from '@studiocms/html';
import studioCMSMD from '@studiocms/md';

export default defineStudioCMSConfig({
  dbStartPage: false,
  toolbar: false,                     // Disable dev toolbar for cleaner UI
  requireEmailVerification: false,
  authConfig: {
    enabled: true,                    // Or false if building custom auth
    providers: {
      usernameAndPassword: true,
      usernameAndPasswordConfig: {
        allowUserRegistration: true,  // false in production
      },
    },
  },
  db: {
    // SQLite is default — no config needed
    dialect: 'libsql',                // Only set if using MySQL
  },
  plugins: [studioCMSHTML(), studioCMSMD()],
});
```

### Minimal astro.config.mjs

```javascript
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import studioCMS from 'studiocms';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.ASTRO_SITE || 'http://localhost:4321',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  integrations: [studioCMS()],
  vite: {
    plugins: [tailwindcss()],
  },
});
```

### Minimal middleware.ts

```typescript
import type { MiddlewareHandler } from 'astro';

const publicPaths = new Set(['/', '/admin/login']);

export const onRequest: MiddlewareHandler = async (context, next) => {
  const path = new URL(context.request.url).pathname;

  if (publicPaths.has(path) || path.startsWith('/images/') || path.startsWith('/api/')) {
    return next();
  }

  if (!context.session) return context.redirect('/admin/login');

  const userId = await context.session.get('userId');
  if (!userId) return context.redirect('/admin/login');

  return next();
};
```

---

## 15. Two-Nature's Gaps — And How to Fix Them

Two-Nature's integration is the best reference we have. But it has gaps:

| Gap | Severity | Fix |
|---|---|---|
| **No caching** — every page load runs N SQL queries | Medium | Add in-memory cache with TTL, invalidate on save |
| **No write-side validation** — admin can save broken JSON | High | Validate with Zod on save, reject invalid input |
| **JSON textareas for arrays** — non-technical users break JSON | High | Build repeatable field UI or validate before submit |
| **TinyMCE stores raw HTML** — re-introduces set:html risk | Medium | Use Markdown instead, or sanitize with strict allowed tags |
| **Hardcoded section config** — adding sections requires code | Medium | Generate config from schemas or use a SectionConfig object |
| **Raw SQL writes in blog** — bypasses SDK for writes too | Low | Use SDK for writes everywhere (consistency) |
| **No error reporting** — failed Zod validation only logs to console | Medium | Add a health check endpoint or admin notification |
| **Seed writes raw SQL** — fragile to schema changes | Low | Use SDK for seeding |
| **Middleware session check** — no CSRF protection | Medium | Add CSRF tokens to admin forms |
| **No image optimization** — uploads stored at original size | Medium | Add sharp resizing + WebP conversion on upload |

### The complete component pattern (fixing all gaps in one)

```astro
---
// src/components/Hero.astro — the definitive template
import { getSectionData } from '../lib/cms';
import { invalidateCache } from '../lib/cms'; // optional
import { HeroSchema } from '../lib/schemas';
import type { HeroData } from '../types/sections';

// Typed fallback
const fallback: HeroData = {
  subtitle: 'Welcome',
  title: 'Default Hero Title',
  backgroundImage: '/images/default-hero.webp',
  showStars: true,
};

// Fetch with caching (default 1min TTL)
const data = await getSectionData('section-hero', fallback, HeroSchema);

// Optional: strip cache-busting param for admin preview
const previewParam = Astro.url.searchParams.get('t');
const isPreview = !!previewParam;
---

<section
  class="hero"
  style={data.backgroundImage && `background-image: url('${data.backgroundImage}')`}
  data-preview={isPreview ? 'true' : undefined}
>
  <div class="hero-content">
    <span class="subtitle">{data.subtitle}</span>
    <h1>{data.title}</h1>
    {data.showStars && <StarRating />}
  </div>
</section>

{isPreview && (
  <div class="preview-banner">Preview mode — changes not yet live</div>
)}
```

---

## 16. Decision Tree

```
Starting a new StudioCMS project?
├── Need non-technical editors?
│   ├── Yes → Build custom admin panel
│   │         ├── Plain HTML forms
│   │         ├── Field-type-appropriate widgets
│   │         └── SDK for writes only
│   └── No  → Use built-in dashboard at /dashboard
│             └── Accept SunEditor/CodeMirror as-is
├── Need MySQL?
│   ├── Yes → Accept 2 SDK patches + manual schema
│   │         └── Only if hosting requires it (cPanel)
│   └── No  → Use SQLite (Turso for production)
│             └── Zero-config, zero patches
├── Content type?
│   ├── Structured (sections, landing pages) → JSON + Zod
│   ├── Blog posts → StudioCMS blog plugin or custom
│   └── Freeform (pages, docs) → Markdown (studiocms/md)
├── How many sections?
│   ├── < 10  → One page per section (slug: section-xxx)
│   └── 10+   → Consider folders for grouping
└── Styling?
    ├── TailwindCSS → @tailwindcss/vite Vite plugin
    └── Pure CSS   → CSS custom properties + global.css
```

---

## 17. Reference: Working Code from Two-Nature

### cms.ts — The backbone

```typescript
// src/lib/cms.ts — USE THIS PATTERN
import { createClient, type Client } from '@libsql/client/web';
import type { ZodType } from 'zod';

let db: Client | null = null;

function getDb(): Client {
  if (!db) {
    db = createClient({
      url: process.env.CMS_LIBSQL_URL || 'file:./data.db',
      authToken: process.env.TURSO_DB_AUTH_TOKEN,
    });
  }
  return db;
}

export async function getSectionData<T>(
  slug: string,
  fallback: T,
  schema?: ZodType<T>
): Promise<T> {
  try {
    const result = await getDb().execute({
      sql: `SELECT c.content FROM StudioCMSPageData p
            JOIN StudioCMSPageContent c ON p.id = c.contentId
            WHERE p.slug = ? AND c.contentLang = 'en'`,
      args: [slug],
    });

    const row = result.rows[0];
    if (!row?.content) return fallback;

    const parsed = JSON.parse(row.content as string);

    if (schema) {
      const validated = schema.safeParse(parsed);
      if (validated.success) return validated.data;
      console.warn(`Schema validation failed for "${slug}"`, validated.error);
      return fallback;
    }

    return parsed as T;
  } catch (err) {
    console.warn(`Failed to fetch "${slug}", using fallback`, err);
    return fallback;
  }
}
```

### Save endpoint (SDK write)

```typescript
// src/pages/api/admin/sections/[slug].ts — USE THIS PATTERN
import type { APIRoute } from 'astro';
import { runSDK, SDKCoreJs } from 'studiocms:sdk';

export const POST: APIRoute = async ({ request, params }) => {
  const slug = params.slug!;
  const data = await request.json();

  const page = await runSDK(SDKCoreJs.GET.page.bySlug(slug));
  if (!page?.defaultContent) {
    return new Response(JSON.stringify({ error: 'Section not found' }), { status: 404 });
  }

  await runSDK(SDKCoreJs.UPDATE.pageContent({
    id: page.defaultContent.id,
    contentId: page.id,
    contentLang: 'en',
    content: JSON.stringify(data),
  }));

  return new Response(JSON.stringify({ success: true }));
};
```

### Component template (copy-paste for every section)

```astro
---
// src/components/ExampleSection.astro — COPY THIS TEMPLATE
import { getSectionData } from '../lib/cms';
import { ExampleSchema } from '../lib/schemas';
import type { ExampleData } from '../types/sections';

const fallback: ExampleData = {
  title: 'Default Title',
  description: 'Default description text.',
  imageUrl: '/images/default.webp',
};

const data = await getSectionData('section-example', fallback, ExampleSchema);
---

<section>
  <h2>{data.title}</h2>
  <p>{data.description}</p>
  <img src={data.imageUrl} alt={data.title} />
</section>
```

---

## 18. Common Error Messages and Their Fixes

| Error | Cause | Fix |
|---|---|---|
| `Cannot read properties of undefined (reading 'page')` | Using `SDKCore` instead of `SDKCoreJs` | Use `SDKCoreJs.GET.page.bySlug()` |
| `SQL syntax error near ')'` | Empty `WHERE id IN ()` in MySQL | Guard with array length check or add dummy row |
| `Expected number, actual "1"` | String IDs from DB where numbers expected | Use `Number(id)` or patch the SDK parser |
| `CurrentEditorComponent undefined` | `package='studiocms'` has no editor | Use `package='studiocms/html'` or custom admin |
| `"page-title" is missing` | Shadow DOM slot breaks FormData | Use custom admin with plain `<form>` |
| `ObjectFromFormData` validation fails | FormData.entries() returns empty | Manual field collection or custom admin |
| `ERR_MODULE_NOT_FOUND` on `studiocms:sdk` | Missing SDK import | Check studiocms.config.mjs is valid |
| `Failed to fetch` CORS error | `site` config doesn't match dev server URL | Set `ASTRO_SITE` env var or use correct `site` in config |

---

## 19. Project Setup Checklist (New Project)

```
Phase 1: Scaffold
□ bun create astro@latest my-project
□ bun add studiocms @astrojs/node @libsql/client zod
□ Copy studiocms.config.mjs template (from Section 14)
□ Copy astro.config.mjs template (from Section 14)
□ Set up .env with CMS_LIBSQL_URL, CMS_ENCRYPTION_KEY

Phase 2: Data layer
□ Create src/lib/cms.ts (from Section 17)
□ Create src/lib/schemas.ts (from Section 3)
□ Create src/types/sections.ts (from Section 3)
□ Create src/data/sections.json (from Section 11)
□ Create scripts/seed.mjs (from Section 10)

Phase 3: Components
□ Create 1 component following the template (Section 17)
□ Verify it works with fallback data
□ Repeat for all sections

Phase 4: Admin panel (skip if using built-in dashboard)
□ Create src/pages/admin/login.astro
□ Create src/layouts/AdminLayout.astro
□ Create src/pages/admin/sections/index.astro
□ Create src/pages/admin/sections/[slug].astro (from Section 5)
□ Create src/pages/api/admin/sections/[slug].ts (from Section 5)
□ Add CSRF tokens (Section 5.2)
□ Add write-side validation (Section 5.1)
□ Replace JSON textareas with RepeatableField (Section 5.3)

Phase 5: Production
□ Set up Turso database (optional, for production)
□ Run seed script
□ Create admin user via /dashboard start page
□ Add caching (Section 9.1)
□ Add health checks (Section 9.2)
□ Set up automated backups (Section 9.4)
□ Enable error monitoring (Section 9.3)
□ Deploy with bun build && node dist/server/entry.mjs
```

---

## 20. Summary: The Two Rules

**Rule 1**: Store structured JSON, not raw HTML. Validate with Zod.

**Rule 2**: Direct SQL for public reads. SDK for admin writes. Never patch node_modules.

If you follow these two rules, you will avoid every problem documented in Springbok's [`SDK_FIXES.md`](SDK_FIXES.md), [`EDITOR_FIXES.md`](EDITOR_FIXES.md), and [`SEED.md`](SEED.md).

---

**Last Updated**: 2026-05-29
**Based on**: Two-Nature (working reference, 0 patches), Springbok Expeditions (warning case, 3 patches)
