import { Redis } from '@upstash/redis';

export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

export const CACHE_TTL = 3600; // 1 hour

export const getCacheKey = (prefix: string, id: string) => `vedaai:${prefix}:${id}`;
