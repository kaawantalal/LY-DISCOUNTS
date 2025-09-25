import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class WebhookSignatureGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const signature = request.headers['stripe-signature'] || request.headers['x-presto-signature'];
    
    if (!signature) {
      throw new UnauthorizedException('Missing webhook signature');
    }

    const body = request.rawBody || request.body;
    const secret = this.getWebhookSecret(request.path);

    if (!this.verifySignature(body, signature, secret)) {
      throw new UnauthorizedException('Invalid webhook signature');
    }

    return true;
  }

  private getWebhookSecret(path: string): string {
    if (path.includes('stripe')) {
      return process.env.STRIPE_WEBHOOK_SECRET;
    } else if (path.includes('presto')) {
      return process.env.PRESTO_WEBHOOK_SECRET;
    }
    throw new UnauthorizedException('Unknown webhook provider');
  }

  private verifySignature(payload: any, signature: string, secret: string): boolean {
    try {
      if (signature.startsWith('whsec_')) {
        // Stripe signature verification
        return this.verifyStripeSignature(payload, signature, secret);
      } else {
        // Presto signature verification (implement based on their spec)
        return this.verifyPrestoSignature(payload, signature, secret);
      }
    } catch (error) {
      console.error('Webhook signature verification failed:', error);
      return false;
    }
  }

  private verifyStripeSignature(payload: any, signature: string, secret: string): boolean {
    const elements = signature.split(',');
    const timestamp = elements.find(el => el.startsWith('t='))?.split('=')[1];
    const v1 = elements.find(el => el.startsWith('v1='))?.split('=')[1];

    if (!timestamp || !v1) {
      return false;
    }

    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(timestamp + '.' + payload)
      .digest('hex');

    return crypto.timingSafeEqual(Buffer.from(v1), Buffer.from(expectedSignature));
  }

  private verifyPrestoSignature(payload: any, signature: string, secret: string): boolean {
    // Implement Presto signature verification based on their documentation
    // This is a placeholder implementation
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(JSON.stringify(payload))
      .digest('hex');

    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
  }
}
