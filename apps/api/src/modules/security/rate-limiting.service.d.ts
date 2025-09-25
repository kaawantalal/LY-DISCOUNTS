import { RedisService } from '../redis/redis.service';
export interface RateLimitConfig {
    windowMs: number;
    maxRequests: number;
    keyGenerator: (req: any) => string;
    skipSuccessfulRequests?: boolean;
    skipFailedRequests?: boolean;
}
export interface RateLimitResult {
    allowed: boolean;
    remaining: number;
    resetTime: number;
    totalHits: number;
}
export declare class RateLimitingService {
    private redisService;
    private readonly logger;
    constructor(redisService: RedisService);
    checkRateLimit(key: string, windowMs: number, maxRequests: number): Promise<RateLimitResult>;
    checkApiRateLimit(req: any): Promise<RateLimitResult>;
    checkUserRateLimit(userId: string, action: string): Promise<RateLimitResult>;
    checkMerchantRateLimit(merchantId: string, action: string): Promise<RateLimitResult>;
}
//# sourceMappingURL=rate-limiting.service.d.ts.map