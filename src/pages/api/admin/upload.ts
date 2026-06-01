import type { APIRoute } from 'astro';
import { logger } from '../../../lib/logger';
import {
  ALLOWED_MIMES,
  validateImage,
  safeFilename,
  writeUpload,
  MAX_UPLOAD_BYTES,
} from '../../../lib/uploads';

function jsonError(error: string, code: string, status: number): Response {
  return new Response(JSON.stringify({ error, code }), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function jsonOk(data: Record<string, unknown>): Response {
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

function slugSafe(slug: string): boolean {
  return /^[a-z0-9][a-z0-9-]{0,63}$/.test(slug);
}

export const POST: APIRoute = async ({ request, cookies }) => {
  const csrfCookie = cookies.get('csrf-token');
  const csrfHeader = request.headers.get('x-csrf-token');

  if (!csrfCookie || !csrfHeader || csrfCookie.value !== csrfHeader) {
    logger.warn('UploadAPI', 'CSRF mismatch');
    return jsonError('Invalid or missing CSRF token. Refresh the page and try again.', 'CSRF_ERROR', 403);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch (err) {
    logger.error('UploadAPI', 'Failed to parse multipart form', err);
    return jsonError('Invalid multipart form data', 'PARSE_ERROR', 400);
  }

  const sectionSlug = form.get('section');
  if (typeof sectionSlug !== 'string' || !slugSafe(sectionSlug)) {
    return jsonError('Invalid or missing section slug', 'BAD_SECTION', 400);
  }

  const file = form.get('file');
  if (!(file instanceof File)) {
    return jsonError('No file uploaded under field "file"', 'NO_FILE', 400);
  }

  const validation = validateImage(file);
  if (!validation.ok) {
    switch (validation.error.kind) {
      case 'missing':
        return jsonError('Uploaded file is empty', 'EMPTY_FILE', 400);
      case 'too_large':
        return jsonError(
          `File too large. Max ${Math.round(validation.error.maxBytes / 1024 / 1024)} MB`,
          'TOO_LARGE',
          413,
        );
      case 'bad_mime': {
        const allowed = ALLOWED_MIMES.join(', ');
        return jsonError(
          `Unsupported file type. Allowed: ${allowed}. Got: ${validation.error.got || 'unknown'}`,
          'BAD_MIME',
          415,
        );
      }
    }
  }

  const filename = safeFilename(validation.mime);

  try {
    const buffer = await file.arrayBuffer();
    const url = await writeUpload(sectionSlug, filename, buffer);

    logger.info('UploadAPI', `Saved ${filename} (${file.size} bytes) to ${sectionSlug}`);

    return jsonOk({
      url,
      size: file.size,
      mime: validation.mime,
      maxBytes: MAX_UPLOAD_BYTES,
    });
  } catch (err) {
    logger.error('UploadAPI', `Write failed for ${sectionSlug}/${filename}`, err);
    return jsonError('Failed to write file to disk', 'WRITE_ERROR', 500);
  }
};
