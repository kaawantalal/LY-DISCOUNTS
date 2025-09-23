import { IsString, IsOptional, IsObject, IsNumber } from 'class-validator';

export class CreateOrderDto {
  @IsOptional()
  @IsObject()
  shippingAddress?: any;

  @IsString()
  @IsOptional()
  paymentMethod?: string = 'tlink';
}

export class InitiatePaymentDto {
  @IsString()
  orderId: string;
}


