import { timingSafeEqual } from 'node:crypto';
import { revalidateTag } from 'next/cache';

/** Called by Strapi (simplelearner-cms/src/index.ts) whenever public content or media changes. */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const given = request.headers.get('authorization')?.replace(/^Bearer /, '') ?? '';
  if (!secret || given.length !== secret.length || !timingSafeEqual(Buffer.from(given), Buffer.from(secret))) {
    return Response.json({ revalidated: false }, { status: 401 });
  }
  const { model } = (await request.json().catch(() => ({}))) as { model?: string };
  // Media can appear anywhere, so a file change refreshes all CMS content.
  const tag = !model || model === 'file' ? 'cms' : model;
  revalidateTag(tag, { expire: 0 }); // editors see changes on the next page load
  return Response.json({ revalidated: true, tag });
}
