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
var SecurityService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecurityService = void 0;
const common_1 = require("@nestjs/common");
const rate_limiting_service_1 = require("./rate-limiting.service");
const device_fingerprint_service_1 = require("./device-fingerprint.service");
const fraud_detection_service_1 = require("./fraud-detection.service");
let SecurityService = SecurityService_1 = class SecurityService {
    rateLimitingService;
    deviceFingerprintService;
    fraudDetectionService;
    logger = new common_1.Logger(SecurityService_1.name);
    constructor(rateLimitingService, deviceFingerprintService, fraudDetectionService) {
        this.rateLimitingService = rateLimitingService;
        this.deviceFingerprintService = deviceFingerprintService;
        this.fraudDetectionService = fraudDetectionService;
    }
    async performSecurityCheck(userId, action, data) {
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
                const isValidDevice = await this.deviceFingerprintService.validateDevice(userId, data.deviceFingerprint);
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
        }
        catch (error) {
            this.logger.error('Security check failed:', error);
            return {
                allowed: true, // Fail open for security
            };
        }
    }
    async performOrderSecurityCheck(userId, orderData) {
        const fraudAlerts = await this.fraudDetectionService.checkOrderFraud(userId, orderData);
        const fraudScore = await this.fraudDetectionService.getFraudScore(userId);
        const allowed = fraudScore < 50 && fraudAlerts.length === 0;
        return {
            allowed,
            alerts: fraudAlerts,
            fraudScore,
        };
    }
    async performPaymentSecurityCheck(userId, paymentData) {
        const fraudAlerts = await this.fraudDetectionService.checkPaymentFraud(userId, paymentData);
        const fraudScore = await this.fraudDetectionService.getFraudScore(userId);
        const allowed = fraudScore < 50 && fraudAlerts.length === 0;
        return {
            allowed,
            alerts: fraudAlerts,
            fraudScore,
        };
    }
};
exports.SecurityService = SecurityService;
exports.SecurityService = SecurityService = SecurityService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [rate_limiting_service_1.RateLimitingService,
        device_fingerprint_service_1.DeviceFingerprintService,
        fraud_detection_service_1.FraudDetectionService])
], SecurityService);
//# sourceMappingURL=security.service.js.map