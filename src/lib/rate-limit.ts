import 'server-only';

/**
 * Small in-memory sliding-window limiter for form submissions. Per server instance, which is
 * enough to slow down scripted spam; Strapi only accepts creates via the server-side token.
 */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) return false;
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return true;
}
