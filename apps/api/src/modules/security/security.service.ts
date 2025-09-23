import { Injectable, Logger } from '@nestjs/common';
import { RateLimitingService } from './rate-limiting.service';
import { DeviceFingerprintService } from './device-fingerprint.service';
import { FraudDetectionService } from './fraud-detection.service';

@Injectable()
export class SecurityService {
  private readonly logger = new Logger(SecurityService.name);

  constructor(
    private rateLimitingService: RateLimitingService,
    private deviceFingerprintService: DeviceFingerprintService,
    private fraudDetectionService: FraudDetectionService,
  ) {}

  async performSecurityCheck(userId: string, action: string, data: any): Promise<{
    allowed: boolean;
    reason?: string;
    fraudScore?: number;
  }> {
    try {
      // Check rate limiting
      const rateLimitResult = await this.rateLimitingService.checkUserRateLimit(userId, action);
      if (!rateLimitResult.allowed) {
        return {
          allowed: false,
          reason: 'Rate limit exceeded',
        };
      }

      // Check fraud detection
      const fraudScore = await this.fraudDetectionService.getFraudScore(userId);
      if (fraudScore >= 50) {
        return {
          allowed: false,
          reason: 'High fraud score detected',
          fraudScore,
        };
      }

      // Check device fingerprint
      if (data.deviceFingerprint) {
        const isValidDevice = await this.deviceFingerprintService.validateDevice(
          userId,
          data.deviceFingerprint,
        );
        if (!isValidDevice) {
          return {
            allowed: false,
            reason: 'Invalid device fingerprint',
            fraudScore,
          };
        }
      }

      return {
        allowed: true,
        fraudScore,
      };
    } catch (error) {
      this.logger.error('Security check failed:', error);
      return {
        allowed: true, // Fail open for security
      };
    }
  }

  async performOrderSecurityCheck(userId: string, orderData: any): Promise<{
    allowed: boolean;
    alerts: any[];
    fraudScore: number;
  }> {
    const fraudAlerts = await this.fraudDetectionService.checkOrderFraud(userId, orderData);
    const fraudScore = await this.fraudDetectionService.getFraudScore(userId);
    
    const allowed = fraudScore < 50 && fraudAlerts.length === 0;

    return {
      allowed,
      alerts: fraudAlerts,
      fraudScore,
    };
  }

  async performPaymentSecurityCheck(userId: string, paymentData: any): Promise<{
    allowed: boolean;
    alerts: any[];
    fraudScore: number;
  }> {
    const fraudAlerts = await this.fraudDetectionService.checkPaymentFraud(userId, paymentData);
    const fraudScore = await this.fraudDetectionService.getFraudScore(userId);
    
    const allowed = fraudScore < 50 && fraudAlerts.length === 0;

    return {
      allowed,
      alerts: fraudAlerts,
      fraudScore,
    };
  }
}


