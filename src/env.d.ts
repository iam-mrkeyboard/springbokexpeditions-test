/// <reference types="astro/client" />

declare module 'studiocms:sdk' {
  export const SDKCoreJs: {
    GET: {
      page: {
        bySlug: (slug: string) => Promise<{
          id: string;
          defaultContent?: {
            id: string;
            content: string;
          };
        } | null>;
      };
    };
    UPDATE: {
      pageContent: (params: {
        id: string;
        contentId: string;
        contentLang: string;
        content: string;
      }) => Promise<void>;
    };
    POST: {
      page: (params: {
        pageData: Record<string, unknown>;
        pageContent: { content: string; contentLang: string };
      }) => Promise<{ id: string }>;
    };
  };
  export function runSDK<T>(fn: Promise<T>): Promise<T>;
}

interface StudioCMSLocals {
  user?: {
    id: string;
    name: string;
    username: string;
    email: string;
    avatar: string;
    rank: string;
  };
}

declare namespace App {
  interface Locals {
    StudioCMS: StudioCMSLocals;
  }
}
