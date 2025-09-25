import { ApiClient } from './client';
import { CreateRedemptionRequest, RedemptionResponse, ScanRedemptionRequest, ScanRedemptionResponse, ConfirmRedemptionRequest, ConfirmRedemptionResponse, ManualRedemptionRequest, PaginatedResponse } from './types';
export declare class RedemptionsClient {
    private client;
    constructor(client: ApiClient);
    createRedemption(offerId: string, data: CreateRedemptionRequest): Promise<RedemptionResponse>;
    scanRedemption(data: ScanRedemptionRequest): Promise<ScanRedemptionResponse>;
    confirmRedemption(data: ConfirmRedemptionRequest): Promise<ConfirmRedemptionResponse>;
    redeemByCode(data: ManualRedemptionRequest): Promise<ConfirmRedemptionResponse>;
    getUserRedemptions(page?: number, limit?: number): Promise<PaginatedResponse<any>>;
    getMerchantRedemptions(page?: number, limit?: number): Promise<PaginatedResponse<any>>;
}
//# sourceMappingURL=redemptions.d.ts.map