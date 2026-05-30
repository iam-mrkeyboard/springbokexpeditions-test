/// <reference types="astro/client" />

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
