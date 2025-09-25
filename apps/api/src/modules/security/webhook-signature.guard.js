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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhookSignatureGuard = void 0;
const common_1 = require("@nestjs/common");
const crypto = __importStar(require("crypto"));
let WebhookSignatureGuard = class WebhookSignatureGuard {
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const signature = request.headers['stripe-signature'] || request.headers['x-presto-signature'];
        if (!signature) {
            throw new common_1.UnauthorizedException('Missing webhook signature');
        }
        const body = request.rawBody || request.body;
        const secret = this.getWebhookSecret(request.path);
        if (!this.verifySignature(body, signature, secret)) {
            throw new common_1.UnauthorizedException('Invalid webhook signature');
        }
        return true;
    }
    getWebhookSecret(path) {
        if (path.includes('stripe')) {
            return process.env.STRIPE_WEBHOOK_SECRET;
        }
        else if (path.includes('presto')) {
            return process.env.PRESTO_WEBHOOK_SECRET;
        }
        throw new common_1.UnauthorizedException('Unknown webhook provider');
    }
    verifySignature(payload, signature, secret) {
        try {
            if (signature.startsWith('whsec_')) {
                // Stripe signature verification
                return this.verifyStripeSignature(payload, signature, secret);
            }
            else {
                // Presto signature verification (implement based on their spec)
                return this.verifyPrestoSignature(payload, signature, secret);
            }
        }
        catch (error) {
            console.error('Webhook signature verification failed:', error);
            return false;
        }
    }
    verifyStripeSignature(payload, signature, secret) {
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
    verifyPrestoSignature(payload, signature, secret) {
        // Implement Presto signature verification based on their documentation
        // This is a placeholder implementation
        const expectedSignature = crypto
            .createHmac('sha256', secret)
            .update(JSON.stringify(payload))
            .digest('hex');
        return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
    }
};
exports.WebhookSignatureGuard = WebhookSignatureGuard;
exports.WebhookSignatureGuard = WebhookSignatureGuard = __decorate([
    (0, common_1.Injectable)()
], WebhookSignatureGuard);
//# sourceMappingURL=webhook-signature.guard.js.map