import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
export interface DeviceFingerprint {
    deviceId: string;
    platform: string;
    osVersion: string;
    appVersion: string;
    deviceModel: string;
    userAgent: string;
    ipAddress: string;
    fingerprint: string;
}
export declare class DeviceFingerprintService {
    private prisma;
    private redisService;
    private readonly logger;
    constructor(prisma: PrismaService, redisService: RedisService);
    generateFingerprint(deviceData: Partial<DeviceFingerprint>): Promise<DeviceFingerprint>;
    validateDevice(userId: string, fingerprint: string): Promise<boolean>;
    registerDevice(userId: string, deviceData: DeviceFingerprint): Promise<void>;
    getSuspiciousDevices(userId: string): Promise<any[]>;
    markDeviceAsSuspicious(userId: string, fingerprint: string): Promise<void>;
    private generateRandomId;
}
//# sourceMappingURL=device-fingerprint.service.d.ts.map