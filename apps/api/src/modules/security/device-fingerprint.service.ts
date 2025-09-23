import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import * as crypto from 'crypto';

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

@Injectable()
export class DeviceFingerprintService {
  private readonly logger = new Logger(DeviceFingerprintService.name);

  constructor(
    private prisma: PrismaService,
    private redisService: RedisService,
  ) {}

  async generateFingerprint(deviceData: Partial<DeviceFingerprint>): Promise<DeviceFingerprint> {
    const fingerprint = crypto
      .createHash('sha256')
      .update(JSON.stringify(deviceData))
      .digest('hex');

    const deviceFingerprint: DeviceFingerprint = {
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

  async validateDevice(userId: string, fingerprint: string): Promise<boolean> {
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
    } catch (error) {
      this.logger.error(`Failed to validate device fingerprint:`, error);
      return false;
    }
  }

  async registerDevice(userId: string, deviceData: DeviceFingerprint): Promise<void> {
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
    } catch (error) {
      this.logger.error(`Failed to register device:`, error);
      throw error;
    }
  }

  async getSuspiciousDevices(userId: string): Promise<any[]> {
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

  async markDeviceAsSuspicious(userId: string, fingerprint: string): Promise<void> {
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

  private generateRandomId(): string {
    return crypto.randomBytes(16).toString('hex');
  }
}


