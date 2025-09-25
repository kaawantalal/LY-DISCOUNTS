import { CanActivate, ExecutionContext } from '@nestjs/common';
export declare class WebhookSignatureGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean;
    private getWebhookSecret;
    private verifySignature;
    private verifyStripeSignature;
    private verifyPrestoSignature;
}
//# sourceMappingURL=webhook-signature.guard.d.ts.map