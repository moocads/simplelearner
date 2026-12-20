import { STRAPI_URL } from '@/lib/media';

export async function GET() {
  try {
    const res = await fetch(`${STRAPI_URL}/_health`, { cache: 'no-store', signal: AbortSignal.timeout(3000) });
    if (res.status === 204) return Response.json({ cms: 'ok' });
  } catch {}
  return Response.json({ cms: 'unavailable' }, { status: 503 });
}
