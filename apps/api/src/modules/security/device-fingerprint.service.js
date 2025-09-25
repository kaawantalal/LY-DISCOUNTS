"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var DeviceFingerprintService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeviceFingerprintService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const redis_service_1 = require("../redis/redis.service");
const crypto = __importStar(require("crypto"));
let DeviceFingerprintService = DeviceFingerprintService_1 = class DeviceFingerprintService {
    prisma;
    redisService;
    logger = new common_1.Logger(DeviceFingerprintService_1.name);
    constructor(prisma, redisService) {
        this.prisma = prisma;
        this.redisService = redisService;
    }
    async generateFingerprint(deviceData) {
        const fingerprint = crypto
            .createHash('sha256')
            .update(JSON.stringify(deviceData))
            .digest('hex');
        const deviceFingerprint = {
            deviceId: deviceData.deviceId || this.generateRandomId(),
            platform: deviceData.platform || 'unknown',
            osVersion: deviceData.osVersion || 'unknown',
            appVersion: deviceData.appVersion || 'unknown',
            deviceModel: deviceData.deviceModel || 'unknown',
            userAgent: deviceData.userAgent || 'unknown',
            ipAddress: deviceData.ipAddress || 'unknown',
            fingerprint,
        };
        return deviceFingerprint;
    }
    async validateDevice(userId, fingerprint) {
        try {
            const device = await this.prisma.device.findFirst({
                where: {
                    userId,
                    fingerprint,
                    isActive: true,
                },
            });
            if (!device) {
                this.logger.warn(`Unknown device fingerprint for user ${userId}`);
                return false;
            }
            return true;
        }
        catch (error) {
            this.logger.error(`Failed to validate device fingerprint:`, error);
            return false;
        }
    }
    async registerDevice(userId, deviceData) {
        try {
            await this.prisma.device.upsert({
                where: {
                    userId_fingerprint: {
                        userId,
                        fingerprint: deviceData.fingerprint,
                    },
                },
                update: {
                    lastSeen: new Date(),
                    isActive: true,
                },
                create: {
                    userId,
                    fingerprint: deviceData.fingerprint,
                    deviceId: deviceData.deviceId,
                    platform: deviceData.platform,
                    osVersion: deviceData.osVersion,
                    appVersion: deviceData.appVersion,
                    deviceModel: deviceData.deviceModel,
                    userAgent: deviceData.userAgent,
                    ipAddress: deviceData.ipAddress,
                    isActive: true,
                    lastSeen: new Date(),
                },
            });
        }
        catch (error) {
            this.logger.error(`Failed to register device:`, error);
            throw error;
        }
    }
    async getSuspiciousDevices(userId) {
        const devices = await this.prisma.device.findMany({
            where: {
                userId,
                isActive: true,
            },
            orderBy: {
                lastSeen: 'desc',
            },
        });
        return devices.filter(device => {
            const daysSinceLastSeen = (Date.now() - device.lastSeen.getTime()) / (1000 * 60 * 60 * 24);
            return daysSinceLastSeen > 30;
        });
    }
    async markDeviceAsSuspicious(userId, fingerprint) {
        await this.prisma.device.updateMany({
            where: {
                userId,
                fingerprint,
            },
            data: {
                isActive: false,
                isSuspicious: true,
            },
        });
    }
    generateRandomId() {
        return crypto.randomBytes(16).toString('hex');
    }
};
exports.DeviceFingerprintService = DeviceFingerprintService;
exports.DeviceFingerprintService = DeviceFingerprintService = DeviceFingerprintService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_service_1.RedisService])
], DeviceFingerprintService);
//# sourceMappingURL=device-fingerprint.service.js.map