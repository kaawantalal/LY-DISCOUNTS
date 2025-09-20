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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var RedisService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const ioredis_1 = __importDefault(require("ioredis"));
let RedisService = RedisService_1 = class RedisService {
    configService;
    logger = new common_1.Logger(RedisService_1.name);
    client;
    constructor(configService) {
        this.configService = configService;
        const redisUrl = configService.get('redis.url');
        const maxRetries = configService.get('redis.maxRetries') || 3;
        const retryDelayMs = configService.get('redis.retryDelayMs') || 1000;
        this.client = new ioredis_1.default(redisUrl, {
            maxRetriesPerRequest: maxRetries,
            retryDelayOnFailover: retryDelayMs,
            enableReadyCheck: true,
            lazyConnect: true,
        });
        this.client.on('error', (error) => {
            this.logger.error('Redis connection error:', error);
        });
        this.client.on('connect', () => {
            this.logger.log('✅ Connected to Redis');
        });
        this.client.on('disconnect', () => {
            this.logger.log('🔌 Disconnected from Redis');
        });
    }
    async onModuleInit() {
        try {
            await this.client.connect();
        }
        catch (error) {
            this.logger.error('❌ Failed to connect to Redis:', error);
            throw error;
        }
    }
    async onModuleDestroy() {
        await this.client.disconnect();
    }
    // Basic operations
    async get(key) {
        return this.client.get(key);
    }
    async set(key, value, ttlSeconds) {
        if (ttlSeconds) {
            await this.client.setex(key, ttlSeconds, value);
        }
        else {
            await this.client.set(key, value);
        }
    }
    async del(key) {
        await this.client.del(key);
    }
    async exists(key) {
        const result = await this.client.exists(key);
        return result === 1;
    }
    async expire(key, seconds) {
        await this.client.expire(key, seconds);
    }
    async ttl(key) {
        return this.client.ttl(key);
    }
    // JSON operations
    async getJson(key) {
        const value = await this.get(key);
        return value ? JSON.parse(value) : null;
    }
    async setJson(key, value, ttlSeconds) {
        await this.set(key, JSON.stringify(value), ttlSeconds);
    }
    // Hash operations
    async hget(key, field) {
        return this.client.hget(key, field);
    }
    async hset(key, field, value) {
        await this.client.hset(key, field, value);
    }
    async hgetall(key) {
        return this.client.hgetall(key);
    }
    async hdel(key, field) {
        await this.client.hdel(key, field);
    }
    // Set operations
    async sadd(key, member) {
        await this.client.sadd(key, member);
    }
    async srem(key, member) {
        await this.client.srem(key, member);
    }
    async smembers(key) {
        return this.client.smembers(key);
    }
    async sismember(key, member) {
        const result = await this.client.sismember(key, member);
        return result === 1;
    }
    // Rate limiting using token bucket
    async checkRateLimit(key, limit, windowMs) {
        const now = Date.now();
        const windowStart = Math.floor(now / windowMs) * windowMs;
        const windowKey = `${key}:${windowStart}`;
        const current = await this.client.incr(windowKey);
        if (current === 1) {
            // First request in this window, set expiration
            await this.client.pexpire(windowKey, windowMs);
        }
        const allowed = current <= limit;
        const remaining = Math.max(0, limit - current);
        const resetTime = windowStart + windowMs;
        return { allowed, remaining, resetTime };
    }
    // Caching with automatic serialization
    async cache(key, factory, ttlSeconds) {
        const cached = await this.getJson(key);
        if (cached !== null) {
            return cached;
        }
        const value = await factory();
        await this.setJson(key, value, ttlSeconds);
        return value;
    }
    // Distributed locks
    async acquireLock(key, ttlSeconds, identifier) {
        const result = await this.client.set(`lock:${key}`, identifier, 'PX', ttlSeconds * 1000, 'NX');
        return result === 'OK';
    }
    async releaseLock(key, identifier) {
        const script = `
      if redis.call("get", KEYS[1]) == ARGV[1] then
        return redis.call("del", KEYS[1])
      else
        return 0
      end
    `;
        const result = await this.client.eval(script, 1, `lock:${key}`, identifier);
        return result === 1;
    }
    // Pub/Sub
    async publish(channel, message) {
        await this.client.publish(channel, message);
    }
    async subscribe(channel, callback) {
        const subscriber = this.client.duplicate();
        await subscriber.subscribe(channel);
        subscriber.on('message', (receivedChannel, message) => {
            if (receivedChannel === channel) {
                callback(message);
            }
        });
    }
    // Cleanup utilities
    async deletePattern(pattern) {
        const keys = await this.client.keys(pattern);
        if (keys.length > 0) {
            await this.client.del(...keys);
        }
    }
    // Health check
    async ping() {
        return this.client.ping();
    }
};
exports.RedisService = RedisService;
exports.RedisService = RedisService = RedisService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], RedisService);
//# sourceMappingURL=redis.service.js.map