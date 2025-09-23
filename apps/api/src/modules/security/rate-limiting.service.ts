import { Injectable, Logger } from '@nestjs/common';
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

@Injectable()
export class RateLimitingService {
  private readonly logger = new Logger(RateLimitingService.name);

  constructor(private redisService: RedisService) {}

  async checkRateLimit(
    key: string,
    windowMs: number,
    maxRequests: number
  ): Promise<RateLimitResult> {
    try {
      const now = Date.now();
      const windowStart = now - windowMs;
      
      const pipeline = this.redisService.getClient().pipeline();
      
      pipeline.zremrangebyscore(key, 0, windowStart);
      pipeline.zcard(key);
      pipeline.zadd(key, now, `${now}-${Math.random()}`);
      pipeline.expire(key, Math.ceil(windowMs / 1000));
      
      const results = await pipeline.exec();
      const currentCount = results[1][1] as number;
      
      const allowed = currentCount < maxRequests;
      const remaining = Math.max(0, maxRequests - currentCount - 1);
      const resetTime = now + windowMs;
      
      return {
        allowed,
        remaining,
        resetTime,
        totalHits: currentCount + 1,
      };
    } catch (error) {
      this.logger.error(`Rate limit check failed for key ${key}:`, error);
      
      return {
        allowed: true,
        remaining: maxRequests - 1,
        resetTime: Date.now() + windowMs,
        totalHits: 1,
      };
    }
  }

  async checkApiRateLimit(req: any): Promise<RateLimitResult> {
    const userId = req.user?.id || req.ip;
    const endpoint = req.route?.path || req.path;
    const key = `api_rate_limit:${userId}:${endpoint}`;
    
    const limits = {
      '/api/v1/auth/login': { windowMs: 15 * 60 * 1000, maxRequests: 5 },
      '/api/v1/orders': { windowMs: 60 * 1000, maxRequests: 10 },
      '/api/v1/offers': { windowMs: 60 * 1000, maxRequests: 100 },
      default: { windowMs: 60 * 1000, maxRequests: 60 },
    };
    
    const config = limits[endpoint] || limits.default;
    return this.checkRateLimit(key, config.windowMs, config.maxRequests);
  }

  async checkUserRateLimit(userId: string, action: string): Promise<RateLimitResult> {
    const key = `user_rate_limit:${userId}:${action}`;
    
    const limits = {
      'add_to_cart': { windowMs: 60 * 1000, maxRequests: 30 },
      'create_order': { windowMs: 5 * 60 * 1000, maxRequests: 5 },
      'update_profile': { windowMs: 60 * 1000, maxRequests: 10 },
      default: { windowMs: 60 * 1000, maxRequests: 60 },
    };
    
    const config = limits[action] || limits.default;
    return this.checkRateLimit(key, config.windowMs, config.maxRequests);
  }

  async checkMerchantRateLimit(merchantId: string, action: string): Promise<RateLimitResult> {
    const key = `merchant_rate_limit:${merchantId}:${action}`;
    
    const limits = {
      'create_offer': { windowMs: 60 * 1000, maxRequests: 5 },
      'update_offer': { windowMs: 60 * 1000, maxRequests: 20 },
      'delete_offer': { windowMs: 60 * 1000, maxRequests: 10 },
      default: { windowMs: 60 * 1000, maxRequests: 30 },
    };
    
    const config = limits[action] || limits.default;
    return this.checkRateLimit(key, config.windowMs, config.maxRequests);
  }
}


