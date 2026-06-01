import { Data, Effect, Schema } from "@withstudiocms/effect";
import { DBClientLive, StorageManagerResolver } from "../../context.js";
import { resolveStorageManagerUrls } from "../../lib/storage-manager.js";
import {
  StudioCMSOAuthAccounts,
  StudioCMSPageContent,
  StudioCMSPageDataCategories,
  StudioCMSPageDataTags,
  StudioCMSPermissions,
  StudioCMSUsersTable
} from "../../tables.js";
import { SDKFolderTree } from "./folderTree.js";
import { SDKParsers } from "./parsers.js";
import { slugify } from "./slugify.js";
class CollectorError extends Data.TaggedError("CollectorError") {
}
const useCollectorError = (_try) => Effect.try({
  try: _try,
  catch: (error) => new CollectorError({ cause: error })
});
const SDKCollectors = Effect.gen(function* () {
  const [
    { withCodec },
    { findNodesAlongPathToId },
    { parseIdNumberArray, parseIdStringArray },
    smResolver
  ] = yield* Effect.all([DBClientLive, SDKFolderTree, SDKParsers, StorageManagerResolver]);
  const resolveUrls = resolveStorageManagerUrls(smResolver);
  const _getUserData = withCodec({
    encoder: Schema.String,
    decoder: Schema.UndefinedOr(StudioCMSUsersTable.Select),
    callbackFn: (query, id) => query(
      (db) => db.selectFrom("StudioCMSUsersTable").selectAll().where("id", "=", id).executeTakeFirst()
    )
  });
  const _getPageContent = withCodec({
    encoder: Schema.String,
    decoder: Schema.Array(StudioCMSPageContent.Select),
    callbackFn: (query, id) => query(
      (db) => db.selectFrom("StudioCMSPageContent").selectAll().where("contentId", "=", id).execute()
    )
  });
  const _getOAuthAccountData = withCodec({
    encoder: Schema.String,
    decoder: Schema.Array(StudioCMSOAuthAccounts.Select),
    callbackFn: (query, id) => query(
      (db) => db.selectFrom("StudioCMSOAuthAccounts").selectAll().where("userId", "=", id).execute()
    )
  });
  const _getUserPermissionsData = withCodec({
    encoder: Schema.String,
    decoder: Schema.UndefinedOr(StudioCMSPermissions.Select),
    callbackFn: (query, id) => query(
      (db) => db.selectFrom("StudioCMSPermissions").selectAll().where("user", "=", id).executeTakeFirst()
    )
  });
  const _transformPageDataToMetaOnly = (data) => useCollectorError(() => {
    if (Array.isArray(data)) {
      return data.map(
        ({ defaultContent, multiLangContent, ...rest2 }) => rest2
      );
    }
    const {
      defaultContent: _dump1,
      multiLangContent: _dump2,
      ...rest
    } = data;
    return rest;
  });
  const _collectContributorData = Effect.fn(
    (ids) => Effect.all(ids.map((id) => _getUserData(id))).pipe(
      Effect.map((results) => results.filter((user) => !!user))
    )
  );
  const collectCategories = withCodec({
    encoder: Schema.Array(Schema.Number),
    decoder: Schema.Array(StudioCMSPageDataCategories.Select),
    callbackFn: (db, ids) => db(
      (c) => c.selectFrom("StudioCMSPageDataCategories").selectAll().where("id", "in", ids).execute()
    )
  });
  const collectTags = withCodec({
    encoder: Schema.Array(Schema.Number),
    decoder: Schema.Array(StudioCMSPageDataTags.Select),
    callbackFn: (db, ids) => db((c) => c.selectFrom("StudioCMSPageDataTags").selectAll().where("id", "in", ids).execute())
  });
  function collectPageData(page, tree, metaOnly = false) {
    return Effect.gen(function* () {
      const [categories, tags, contributorsData, authorData] = yield* Effect.all([
        parseIdNumberArray(page.categories || []).pipe(
          Effect.flatMap((ids) => ids.length === 0 ? Effect.succeed([]) : collectCategories(ids))
        ),
        parseIdNumberArray(page.tags || []).pipe(
          Effect.flatMap((ids) => ids.length === 0 ? Effect.succeed([]) : collectTags(ids))
        ),
        parseIdStringArray(page.contributorIds || []).pipe(Effect.flatMap(_collectContributorData)),
        _getUserData(page.authorId)
      ]);
      let multiLangContent = [];
      if (!metaOnly) {
        multiLangContent = yield* _getPageContent(page.id);
      }
      const defaultContent = multiLangContent?.find(
        (content) => content.contentLang === page.contentLang
      );
      const safeSlug = page.slug === "index" ? "/" : slugify(page.slug);
      let urlRoute = safeSlug.startsWith("/") ? safeSlug : `/${safeSlug}`;
      if (page.parentFolder) {
        const urlParts = yield* findNodesAlongPathToId(tree, page.parentFolder);
        const folderPath = urlParts.map(({ name }) => slugify(name)).join("/");
        urlRoute = folderPath.length > 0 ? `/${folderPath}${safeSlug === "/" ? "" : `/${safeSlug}`}` : safeSlug;
      }
      let authorDataTyped;
      if (authorData) {
        const { email, password, ...rest } = authorData;
        authorDataTyped = {
          ...rest
        };
      }
      let contributorsDataTyped;
      if (contributorsData) {
        contributorsDataTyped = contributorsData.map(({ email, password, ...rest }) => ({
          ...rest
        }));
      }
      const returnData = yield* resolveUrls(
        {
          ...page,
          urlRoute,
          categories,
          tags,
          authorData: authorDataTyped,
          contributorsData: contributorsDataTyped,
          multiLangContent,
          defaultContent
        },
        ["heroImage"]
      ).pipe(Effect.catchTag("UnknownException", (e) => new CollectorError({ cause: e })));
      if (!returnData) {
        return yield* new CollectorError({
          cause: "Unknown error occurred while resolving storage manager URL"
        });
      }
      if (metaOnly) {
        return yield* _transformPageDataToMetaOnly(returnData);
      }
      return returnData;
    });
  }
  const collectUserData = Effect.fn(
    (user) => Effect.all([_getOAuthAccountData(user.id), _getUserPermissionsData(user.id)]).pipe(
      Effect.map(
        ([oAuthData, permissionsData]) => ({
          ...user,
          oAuthData,
          permissionsData
        })
      )
    )
  );
  return {
    collectCategories,
    collectTags,
    collectPageData,
    collectUserData
  };
});
export {
  CollectorError,
  SDKCollectors,
  useCollectorError
};
