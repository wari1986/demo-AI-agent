import 'server-only';

import type { DailyLimitEntry, DailyLimitResult, RateLimitEntry, RateLimitResult } from '@/types';

const rateLimitEntries = new Map<string, RateLimitEntry>();
const dailyLimitEntries = new Map<string, DailyLimitEntry>();

const getDateKey = (date: Date) => date.toISOString().slice(0, 10);

const consumeRateLimit = (key: string, limit: number, windowMs: number): RateLimitResult => {
  const now = Date.now();
  const existing = rateLimitEntries.get(key);

  if (!existing || now - existing.windowStart >= windowMs) {
    rateLimitEntries.set(key, { windowStart: now, count: 1 });
    return {
      allowed: true,
      remaining: Math.max(limit - 1, 0),
      resetAt: now + windowMs,
    };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      resetAt: existing.windowStart + windowMs,
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(limit - existing.count, 0),
    resetAt: existing.windowStart + windowMs,
  };
};

const consumeDailyLimit = (key: string, limit: number): DailyLimitResult => {
  const dateKey = getDateKey(new Date());
  const existing = dailyLimitEntries.get(key);

  if (!existing || existing.dateKey !== dateKey) {
    dailyLimitEntries.set(key, { dateKey, count: 1 });
    return {
      allowed: true,
      remaining: Math.max(limit - 1, 0),
    };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(limit - existing.count, 0),
  };
};

export { consumeDailyLimit, consumeRateLimit };
