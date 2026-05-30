-- ============================================================
-- Springbok Expeditions — StudioCMS MySQL Schema
-- Based on StudioCMS v0.4.4 migration definitions
-- Adapted for MySQL with InnoDB engine
-- ============================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- -----------------------------------------------------------
-- 1. StudioCMSUsersTable
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSUsersTable` (
  `id` VARCHAR(36) NOT NULL,
  `url` TEXT NULL,
  `name` TEXT NOT NULL,
  `email` TEXT NULL,
  `avatar` TEXT NULL,
  `username` TEXT NOT NULL,
  `password` TEXT NULL,
  `updatedAt` TEXT NOT NULL,
  `createdAt` TEXT NOT NULL DEFAULT (CURRENT_TIMESTAMP),
  `emailVerified` INT NOT NULL DEFAULT 0,
  `notifications` TEXT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 2. StudioCMSOAuthAccounts
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSOAuthAccounts` (
  `providerUserId` TEXT NOT NULL,
  `provider` TEXT NOT NULL,
  `userId` VARCHAR(36) NOT NULL,
  INDEX `idx_oauth_userId` (`userId`),
  CONSTRAINT `fk_oauth_userId` FOREIGN KEY (`userId`) REFERENCES `StudioCMSUsersTable` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 3. StudioCMSSessionTable
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSSessionTable` (
  `id` VARCHAR(36) NOT NULL,
  `userId` VARCHAR(36) NOT NULL,
  `expiresAt` TEXT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_session_userId` (`userId`),
  CONSTRAINT `fk_session_userId` FOREIGN KEY (`userId`) REFERENCES `StudioCMSUsersTable` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 4. StudioCMSPermissions
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSPermissions` (
  `user` VARCHAR(36) NOT NULL,
  `rank` TEXT NOT NULL,
  INDEX `idx_permissions_user` (`user`),
  CONSTRAINT `fk_permissions_user` FOREIGN KEY (`user`) REFERENCES `StudioCMSUsersTable` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 5. StudioCMSAPIKeys
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSAPIKeys` (
  `id` VARCHAR(36) NOT NULL,
  `userId` VARCHAR(36) NOT NULL,
  `key` TEXT NOT NULL,
  `creationDate` TEXT NOT NULL,
  `description` TEXT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_apikeys_userId` (`userId`),
  CONSTRAINT `fk_apikeys_userId` FOREIGN KEY (`userId`) REFERENCES `StudioCMSUsersTable` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 6. StudioCMSUserResetTokens
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSUserResetTokens` (
  `id` VARCHAR(36) NOT NULL,
  `userId` VARCHAR(36) NOT NULL,
  `token` TEXT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_reset_userId` (`userId`),
  CONSTRAINT `fk_reset_userId` FOREIGN KEY (`userId`) REFERENCES `StudioCMSUsersTable` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 7. StudioCMSPageFolderStructure
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSPageFolderStructure` (
  `id` VARCHAR(36) NOT NULL,
  `name` TEXT NOT NULL,
  `parent` TEXT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 8. StudioCMSPageData
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSPageData` (
  `id` VARCHAR(36) NOT NULL,
  `package` TEXT NOT NULL,
  `title` TEXT NOT NULL,
  `description` TEXT NOT NULL,
  `showOnNav` INT NOT NULL DEFAULT 0,
  `publishedAt` TEXT NULL,
  `updatedAt` TEXT NOT NULL,
  `slug` TEXT NOT NULL,
  `contentLang` TEXT NOT NULL,
  `heroImage` TEXT NULL,
  `categories` TEXT NOT NULL DEFAULT ('[]'),
  `tags` TEXT NOT NULL DEFAULT ('[]'),
  `authorId` TEXT NOT NULL,
  `contributorIds` TEXT NOT NULL DEFAULT ('[]'),
  `showAuthor` INT NOT NULL DEFAULT 0,
  `showContributors` INT NOT NULL DEFAULT 0,
  `parentFolder` TEXT NULL,
  `draft` INT NOT NULL DEFAULT 0,
  `augments` TEXT NOT NULL DEFAULT ('[]'),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 9. StudioCMSDiffTracking
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSDiffTracking` (
  `id` VARCHAR(36) NOT NULL,
  `pageId` VARCHAR(36) NOT NULL,
  `userId` VARCHAR(36) NOT NULL,
  `timestamp` TEXT NOT NULL,
  `pageMetaData` TEXT NOT NULL,
  `pageContentStart` TEXT NOT NULL,
  `diff` TEXT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_diff_pageId` (`pageId`),
  INDEX `idx_diff_userId` (`userId`),
  CONSTRAINT `fk_diff_pageId` FOREIGN KEY (`pageId`) REFERENCES `StudioCMSPageData` (`id`),
  CONSTRAINT `fk_diff_userId` FOREIGN KEY (`userId`) REFERENCES `StudioCMSUsersTable` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 10. StudioCMSPageDataTags
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSPageDataTags` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `description` TEXT NOT NULL,
  `name` TEXT NOT NULL,
  `slug` TEXT NOT NULL,
  `meta` TEXT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 11. StudioCMSPageDataCategories
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSPageDataCategories` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `parent` INT NULL,
  `description` TEXT NOT NULL,
  `name` TEXT NOT NULL,
  `slug` TEXT NOT NULL,
  `meta` TEXT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 12. StudioCMSPageContent
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSPageContent` (
  `id` VARCHAR(36) NOT NULL,
  `contentId` VARCHAR(36) NOT NULL,
  `contentLang` TEXT NOT NULL,
  `content` TEXT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_content_contentId` (`contentId`),
  CONSTRAINT `fk_content_contentId` FOREIGN KEY (`contentId`) REFERENCES `StudioCMSPageData` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 13. StudioCMSEmailVerificationTokens
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSEmailVerificationTokens` (
  `id` VARCHAR(36) NOT NULL,
  `userId` VARCHAR(36) NOT NULL,
  `token` TEXT NOT NULL,
  `expiresAt` TEXT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_emailverify_userId` (`userId`),
  CONSTRAINT `fk_emailverify_userId` FOREIGN KEY (`userId`) REFERENCES `StudioCMSUsersTable` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 14. StudioCMSPluginData
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSPluginData` (
  `id` VARCHAR(36) NOT NULL,
  `data` TEXT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 15. StudioCMSDynamicConfigSettings
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSDynamicConfigSettings` (
  `id` VARCHAR(36) NOT NULL,
  `data` TEXT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- 16. StudioCMSStorageManagerUrlMappings
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `StudioCMSStorageManagerUrlMappings` (
  `identifier` VARCHAR(36) NOT NULL,
  `url` TEXT NOT NULL,
  `isPermanent` INT NOT NULL DEFAULT 0,
  `expiresAt` INT NULL,
  `createdAt` INT NOT NULL,
  `updatedAt` INT NOT NULL,
  PRIMARY KEY (`identifier`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------
-- Internal: _kysely_schema_v1 (migration tracking)
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `_kysely_schema_v1` (
  `id` INT NOT NULL,
  `definition` TEXT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
