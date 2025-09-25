import { RateLimitingService } from './rate-limiting.service';
import { DeviceFingerprintService } from './device-fingerprint.service';
import { FraudDetectionService } from './fraud-detection.service';
export declare class SecurityService {
    private rateLimitingService;
    private deviceFingerprintService;
    private fraudDetectionService;
    private readonly logger;
    constructor(rateLimitingService: RateLimitingService, deviceFingerprintService: DeviceFingerprintService, fraudDetectionService: FraudDetectionService);
    performSecurityCheck(userId: string, action: string, data: any): Promise<{
        allowed: boolean;
        reason?: string;
        fraudScore?: number;
    }>;
    performOrderSecurityCheck(userId: string, orderData: any): Promise<{
        allowed: boolean;
        alerts: any[];
        fraudScore: number;
    }>;
    performPaymentSecurityCheck(userId: string, paymentData: any): Promise<{
        allowed: boolean;
        alerts: any[];
        fraudScore: number;
    }>;
}
//# sourceMappingURL=security.service.d.ts.map