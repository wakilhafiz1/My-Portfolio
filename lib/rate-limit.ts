// In-memory rate limiter (fallback when Upstash env vars are absent)
// Upstash Redis is used when UPSTASH_REDIS_REST_URL is set.

interface RateLimitResult {
  success: boolean;
  remaining: number;
  reset: number;
}

// Simple in-memory store
const store = new Map<string, { count: number; reset: number }>();

const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS = 5;

export async function rateLimit(ip: string): Promise<RateLimitResult> {
  // Try Upstash if env vars exist
  if (
    process.env.UPSTASH_REDIS_REST_URL &&
    process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    try {
      const { Ratelimit } = await import("@upstash/ratelimit");
      const { Redis } = await import("@upstash/redis");
      const redis = new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      });
      const limiter = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(MAX_REQUESTS, "1 h"),
        analytics: false,
      });
      const result = await limiter.limit(ip);
      return {
        success: result.success,
        remaining: result.remaining,
        reset: result.reset,
      };
    } catch {
      // Fall through to in-memory
    }
  }

  // In-memory fallback
  const now = Date.now();
  const record = store.get(ip);

  if (!record || now > record.reset) {
    store.set(ip, { count: 1, reset: now + WINDOW_MS });
    return { success: true, remaining: MAX_REQUESTS - 1, reset: now + WINDOW_MS };
  }

  if (record.count >= MAX_REQUESTS) {
    return { success: false, remaining: 0, reset: record.reset };
  }

  record.count += 1;
  return {
    success: true,
    remaining: MAX_REQUESTS - record.count,
    reset: record.reset,
  };
}
