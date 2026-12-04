// Sliding-window rate limiter, kept in memory.
// Good for one server (local dev, a VPS, `next start`). On serverless hosts such as
// Vercel each instance has its own memory, so use a shared store (e.g. Upstash Redis)
// there — see README.

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetSeconds: number; // seconds until a slot frees up
}

const LIMIT = Number(process.env.RATE_LIMIT_MAX ?? 30);           // requests…
const WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS ?? 60_000); // …per window

const hits = new Map<string, number[]>();
let lastSweep = Date.now();

export function rateLimit(key: string): RateLimitResult {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  // Drop idle clients now and then so memory doesn't grow forever.
  if (now - lastSweep > WINDOW_MS) {
    for (const [k, times] of hits) {
      if (times[times.length - 1] <= windowStart) hits.delete(k);
    }
    lastSweep = now;
  }

  const times = (hits.get(key) ?? []).filter((t) => t > windowStart);
  const allowed = times.length < LIMIT;
  if (allowed) times.push(now);
  hits.set(key, times);

  const oldest = times[0] ?? now;
  return {
    allowed,
    limit: LIMIT,
    remaining: Math.max(0, LIMIT - times.length),
    resetSeconds: Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000)),
  };
}

// Client IP from proxy headers. Only trustworthy behind a proxy that sets them
// (Vercel, Nginx, Cloudflare); otherwise clients can fake them.
export function clientIp(headers: Headers): string {
  return (
    headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  );
}
