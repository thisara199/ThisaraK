export class RateLimiter {
  private buckets = new Map<string, { count: number; expires: number }>();
  constructor(
    private limit = 60,
    private duration = 60_000,
    private now = () => Date.now(),
  ) {}
  allow(key: string) {
    for (const [id, bucket] of this.buckets)
      if (bucket.expires <= this.now()) this.buckets.delete(id);
    const existing = this.buckets.get(key);
    if (existing) {
      if (existing.count >= this.limit) return false;
      existing.count++;
      return true;
    }
    if (this.buckets.size >= 5000) return false;
    this.buckets.set(key, { count: 1, expires: this.now() + this.duration });
    return true;
  }
}
const globalLimiter = globalThis as typeof globalThis & {
  portfolioLimiter?: RateLimiter;
};
export const limiter = (globalLimiter.portfolioLimiter ??= new RateLimiter());
