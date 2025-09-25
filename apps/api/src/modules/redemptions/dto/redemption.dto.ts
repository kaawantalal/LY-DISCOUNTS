import { IsString, IsOptional, IsEnum } from 'class-validator';
import { RedemptionStatus } from '@prisma/client';

export class CreateRedemptionDto {
  @IsString()
  offerId: string;

  @IsOptional()
  @IsString()
  storeId?: string;
}

export class ScanRedemptionDto {
  @IsString()
  tokenId: string;
}

export class ConfirmRedemptionDto {
  @IsString()
  tokenId: string;
}

export class ManualRedemptionDto {
  @IsString()
  code: string;
}
