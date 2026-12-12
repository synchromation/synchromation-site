type RateLimitOptions = {
  /** How many requests one key may make inside the window. */
  limit: number;
  windowMs: number;
};

export type RateLimitResult =
  | { allowed: true }
  | { allowed: false; retryAfterSeconds: number };

export type RateLimiter = (key: string, now?: number) => RateLimitResult;

const MAX_TRACKED_KEYS = 5000;

/**
 * Creates a sliding-window limiter that counts requests per key in this process's memory.
 *
 * The count is not shared between server instances and is lost on restart, so this slows
 * repeated requests rather than guaranteeing a hard limit.
 */
export function createRateLimiter({ limit, windowMs }: RateLimitOptions): RateLimiter {
  const requestTimes = new Map<string, number[]>();

  function forgetExpiredKeys(now: number): void {
    for (const [key, times] of requestTimes) {
      if (times.every((time) => now - time >= windowMs)) {
        requestTimes.delete(key);
      }
    }
  }

  function makeRoomForNewKey(now: number): void {
    if (requestTimes.size < MAX_TRACKED_KEYS) return;
    forgetExpiredKeys(now);
    if (requestTimes.size < MAX_TRACKED_KEYS) return;
    // Still full of live keys: drop the one tracked longest so memory stays bounded.
    const longestTracked = requestTimes.keys().next().value;
    if (longestTracked !== undefined) {
      requestTimes.delete(longestTracked);
    }
  }

  return function checkRateLimit(key: string, now: number = Date.now()): RateLimitResult {
    const recent = (requestTimes.get(key) ?? []).filter((time) => now - time < windowMs);

    if (recent.length >= limit) {
      requestTimes.set(key, recent);
      const earliest = recent[0] ?? now;
      const retryAfterMs = earliest + windowMs - now;
      return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)) };
    }

    if (!requestTimes.has(key)) {
      makeRoomForNewKey(now);
    }
    requestTimes.set(key, [...recent, now]);
    return { allowed: true };
  };
}
