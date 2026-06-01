# MySQL Compatibility Patches

## Patch: Empty IN() clause in collectors (auto-applied via patch-package)

**File**: `node_modules/@withstudiocms/sdk/dist/modules/util/collectors.js`
**Issue**: MySQL/MariaDB rejects `WHERE id IN ()` — Kysely generates empty IN clauses when category/tag arrays are empty. This crashes StudioCMS's global middleware on **every request** (including the homepage) with `near ')'` syntax error.
**Fix**: Guard `collectCategories` and `collectTags` calls with empty array checks.

**Status**: ✅ **Critical** — without this patch, the site returns 500 on all routes.

## How it works

`patch-package` (already a devDependency) automatically applies patches after `npm install` via the `postinstall` script in `package.json`:

```json
"scripts": {
  "postinstall": "patch-package"
}
```

When you run `npm install`, patch-package reads `patches/@withstudiocms+sdk+0.3.0.patch` and applies it to `node_modules`. **No manual steps required.**

## When you need to re-apply manually

If `npm install` is run with `--ignore-scripts` (e.g., in some CI environments), run:

```bash
npm run postinstall
```

## Updating the patch

If the SDK version changes, regenerate the patch:

1. Edit `node_modules/@withstudiocms/sdk/dist/modules/util/collectors.js`
2. Run: `npx patch-package @withstudiocms/sdk`
3. Commit the new `.patch` file in `patches/`
