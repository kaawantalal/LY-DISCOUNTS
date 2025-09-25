import { IsString, IsOptional, IsEnum, IsObject, IsDateString } from 'class-validator';
import { FulfillmentProvider, FulfillmentStatus } from '@prisma/client';

export class CreateFulfillmentDto {
  @IsString()
  orderId: string;

  @IsOptional()
  @IsEnum(FulfillmentProvider)
  provider?: FulfillmentProvider = FulfillmentProvider.PRESTO;

  @IsOptional()
  @IsObject()
  metadata?: any;
}

export class WebhookFulfillmentDto {
  @IsString()
  id: string;

  @IsString()
  status: string;

  @IsOptional()
  @IsString()
  trackingId?: string;

  @IsOptional()
  @IsDateString()
  eta?: string;

  @IsOptional()
  @IsObject()
  metadata?: any;
}

export class UpdateFulfillmentStatusDto {
  @IsEnum(FulfillmentStatus)
  status: FulfillmentStatus;

  @IsOptional()
  @IsString()
  trackingId?: string;

  @IsOptional()
  @IsDateString()
  eta?: string;

  @IsOptional()
  @IsObject()
  metadata?: any;
}
