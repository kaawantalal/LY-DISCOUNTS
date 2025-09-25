import { SecurityService } from './security.service';
export declare class SecurityController {
    private readonly securityService;
    constructor(securityService: SecurityService);
    performSecurityCheck(body: {
        action: string;
        data: any;
    }, req: any): Promise<{
        allowed: boolean;
        reason?: string;
        fraudScore?: number;
    }>;
    performOrderSecurityCheck(orderData: any, req: any): Promise<{
        allowed: boolean;
        alerts: any[];
        fraudScore: number;
    }>;
    performPaymentSecurityCheck(paymentData: any, req: any): Promise<{
        allowed: boolean;
        alerts: any[];
        fraudScore: number;
    }>;
    getFraudScore(req: any): Promise<{
        fraudScore: number;
    }>;
}
//# sourceMappingURL=security.controller.d.ts.map