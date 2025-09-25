import { IsString, IsOptional, IsEnum, IsNumber, IsObject } from 'class-validator';
import { PaymentProvider, PaymentStatus } from '@prisma/client';

export class CreatePaymentIntentDto {
  @IsString()
  orderId: string;

  @IsOptional()
  @IsEnum(PaymentProvider)
  provider?: PaymentProvider = PaymentProvider.STRIPE;
}

export class WebhookPaymentDto {
  @IsString()
  id: string;

  @IsString()
  object: string;

  @IsEnum(PaymentStatus)
  status: PaymentStatus;

  @IsNumber()
  amount: number;

  @IsString()
  currency: string;

  @IsOptional()
  @IsObject()
  metadata?: any;
}

export class RefundPaymentDto {
  @IsString()
  paymentId: string;

  @IsOptional()
  @IsNumber()
  amount?: number;

  @IsOptional()
  @IsString()
  reason?: string;
}
