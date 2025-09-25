"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var RateLimitingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimitingService = void 0;
const common_1 = require("@nestjs/common");
const redis_service_1 = require("../redis/redis.service");
let RateLimitingService = RateLimitingService_1 = class RateLimitingService {
    redisService;
    logger = new common_1.Logger(RateLimitingService_1.name);
    constructor(redisService) {
        this.redisService = redisService;
    }
    async checkRateLimit(key, windowMs, maxRequests) {
        try {
            const now = Date.now();
            const windowStart = now - windowMs;
            const pipeline = this.redisService.getClient().pipeline();
            pipeline.zremrangebyscore(key, 0, windowStart);
            pipeline.zcard(key);
            pipeline.zadd(key, now, `${now}-${Math.random()}`);
            pipeline.expire(key, Math.ceil(windowMs / 1000));
            const results = await pipeline.exec();
            const currentCount = results[1][1];
            const allowed = currentCount < maxRequests;
            const remaining = Math.max(0, maxRequests - currentCount - 1);
            const resetTime = now + windowMs;
            return {
                allowed,
                remaining,
                resetTime,
                totalHits: currentCount + 1,
            };
        }
        catch (error) {
            this.logger.error(`Rate limit check failed for key ${key}:`, error);
            return {
                allowed: true,
                remaining: maxRequests - 1,
                resetTime: Date.now() + windowMs,
                totalHits: 1,
            };
        }
    }
    async checkApiRateLimit(req) {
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
    async checkUserRateLimit(userId, action) {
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
    async checkMerchantRateLimit(merchantId, action) {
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
};
exports.RateLimitingService = RateLimitingService;
exports.RateLimitingService = RateLimitingService = RateLimitingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [redis_service_1.RedisService])
], RateLimitingService);
//# sourceMappingURL=rate-limiting.service.js.map