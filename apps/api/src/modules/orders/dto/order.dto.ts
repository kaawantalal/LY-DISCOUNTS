import { IsString, IsOptional, IsObject, IsNumber, IsArray, ValidateNested, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';

export class OrderItemDto {
  @IsString()
  offerId: string;

  @IsNumber()
  qty: number;
}

export class FulfillmentDto {
  @IsEnum(['delivery', 'pickup', 'in_store'])
  mode: 'delivery' | 'pickup' | 'in_store';

  @IsOptional()
  @IsObject()
  address?: any;

  @IsOptional()
  @IsString()
  storeId?: string;
}

export class CreateOrderDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @ValidateNested()
  @Type(() => FulfillmentDto)
  fulfillment: FulfillmentDto;
}

export class CancelOrderDto {
  @IsString()
  @IsOptional()
  reason?: string;
}




