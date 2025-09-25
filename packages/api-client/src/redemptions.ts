import { ApiClient } from './client';
import {
  CreateRedemptionRequest,
  RedemptionResponse,
  ScanRedemptionRequest,
  ScanRedemptionResponse,
  ConfirmRedemptionRequest,
  ConfirmRedemptionResponse,
  ManualRedemptionRequest,
  PaginatedResponse,
  ApiResponse,
} from './types';

export class RedemptionsClient {
  constructor(private client: ApiClient) {}

  async createRedemption(offerId: string, data: CreateRedemptionRequest): Promise<RedemptionResponse> {
    return this.client.post<RedemptionResponse>(`/redemptions/offers/${offerId}/redeem`, data);
  }

  async scanRedemption(data: ScanRedemptionRequest): Promise<ScanRedemptionResponse> {
    return this.client.post<ScanRedemptionResponse>('/redemptions/scan', data);
  }

  async confirmRedemption(data: ConfirmRedemptionRequest): Promise<ConfirmRedemptionResponse> {
    return this.client.post<ConfirmRedemptionResponse>('/redemptions/confirm', data);
  }

  async redeemByCode(data: ManualRedemptionRequest): Promise<ConfirmRedemptionResponse> {
    return this.client.post<ConfirmRedemptionResponse>('/redemptions/redeem-code', data);
  }

  async getUserRedemptions(page: number = 1, limit: number = 20): Promise<PaginatedResponse<any>> {
    return this.client.get<PaginatedResponse<any>>('/redemptions/my-redemptions', {
      params: { page, limit },
    });
  }

  async getMerchantRedemptions(page: number = 1, limit: number = 20): Promise<PaginatedResponse<any>> {
    return this.client.get<PaginatedResponse<any>>('/redemptions/merchant', {
      params: { page, limit },
    });
  }
}
