type RateLimitEntry = {
  windowStart: number;
  count: number;
};

type DailyLimitEntry = {
  dateKey: string;
  count: number;
};

type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  resetAt: number;
};

type DailyLimitResult = {
  allowed: boolean;
  remaining: number;
};

export type { DailyLimitEntry, DailyLimitResult, RateLimitEntry, RateLimitResult };
