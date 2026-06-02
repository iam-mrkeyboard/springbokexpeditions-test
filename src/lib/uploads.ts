import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export const ALLOWED_MIMES = ['image/webp', 'image/png', 'image/jpeg'] as const;
export type AllowedMime = (typeof ALLOWED_MIMES)[number];

const MIME_TO_EXT: Record<AllowedMime, string> = {
  'image/webp': 'webp',
  'image/png': 'png',
  'image/jpeg': 'jpg',
};

export const MAX_UPLOAD_MB = Number(process.env.MAX_UPLOAD_MB) || 5;
export const MAX_UPLOAD_BYTES = MAX_UPLOAD_MB * 1024 * 1024;

export type UploadValidationError =
  | { kind: 'missing' }
  | { kind: 'too_large'; maxBytes: number }
  | { kind: 'bad_mime'; got: string };

export function validateImage(file: File | undefined): { ok: true; mime: AllowedMime } | { ok: false; error: UploadValidationError } {
  if (!file || file.size === 0) {
    return { ok: false, error: { kind: 'missing' } };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: { kind: 'too_large', maxBytes: MAX_UPLOAD_BYTES } };
  }
  const mime = file.type;
  if (!ALLOWED_MIMES.includes(mime as AllowedMime)) {
    return { ok: false, error: { kind: 'bad_mime', got: mime } };
  }
  return { ok: true, mime: mime as AllowedMime };
}

export function safeFilename(mime: AllowedMime): string {
  return `${randomUUID()}.${MIME_TO_EXT[mime]}`;
}

export function publicUploadsDir(): string {
  return path.join(process.cwd(), 'public', 'uploads');
}

export function sectionUploadsDir(slug: string): string {
  return path.join(publicUploadsDir(), slug);
}

export async function writeUpload(
  sectionSlug: string,
  filename: string,
  data: ArrayBuffer | Uint8Array,
): Promise<string> {
  const dir = sectionUploadsDir(sectionSlug);
  await fs.mkdir(dir, { recursive: true });
  const fullPath = path.join(dir, filename);
  const buf = data instanceof Uint8Array ? data : new Uint8Array(data);
  await fs.writeFile(fullPath, buf);
  await fs.chmod(fullPath, 0o644);
  await fs.chmod(dir, 0o755);
  return `/uploads/${sectionSlug}/${filename}`;
}
