import { Module } from '@nestjs/common';
import { SecurityController } from './security.controller';
import { SecurityService } from './security.service';
import { RateLimitingService } from './rate-limiting.service';
import { DeviceFingerprintService } from './device-fingerprint.service';
import { FraudDetectionService } from './fraud-detection.service';
import { WebhookSignatureGuard } from './webhook-signature.guard';
import { ApiKeyGuard } from './api-key.guard';
import { PrismaModule } from '../prisma/prisma.module';
import { RedisModule } from '../redis/redis.module';

@Module({
  imports: [PrismaModule, RedisModule],
  controllers: [SecurityController],
  providers: [
    SecurityService,
    RateLimitingService,
    DeviceFingerprintService,
    FraudDetectionService,
    WebhookSignatureGuard,
    ApiKeyGuard,
  ],
  exports: [
    SecurityService,
    RateLimitingService,
    DeviceFingerprintService,
    FraudDetectionService,
    WebhookSignatureGuard,
    ApiKeyGuard,
  ],
})
export class SecurityModule {}


