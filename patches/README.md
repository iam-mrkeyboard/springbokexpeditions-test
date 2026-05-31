# MySQL Compatibility Patches

## Patch 1: Empty IN() clause in collectors

**File**: `node_modules/@withstudiocms/sdk/dist/modules/util/collectors.js`
**Issue**: MySQL rejects `WHERE id IN ()` — Kysely generates empty IN clauses when category/tag arrays are empty
**Fix**: Guard `collectCategories` and `collectTags` calls with empty array checks at lines 90-91

```diff
@@ -88,11 +88,13 @@
       const [categories, tags, contributorsData, authorData] = yield* Effect.all([
-        parseIdNumberArray(page.categories || []).pipe(Effect.flatMap(collectCategories)),
-        parseIdNumberArray(page.tags || []).pipe(Effect.flatMap(collectTags)),
+        parseIdNumberArray(page.categories || []).pipe(
+          Effect.flatMap((ids) => ids.length === 0 ? Effect.succeed([]) : collectCategories(ids))
+        ),
+        parseIdNumberArray(page.tags || []).pipe(
+          Effect.flatMap((ids) => ids.length === 0 ? Effect.succeed([]) : collectTags(ids))
+        ),
```

Since this project uses bun (not npm/patch-package), reapply manually after `bun install`.
