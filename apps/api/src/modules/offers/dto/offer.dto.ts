import { IsString, IsNumber, IsOptional, IsEnum, IsDateString, IsArray, Min, Max } from 'class-validator';

export enum OfferType {
  PRODUCT = 'product',
  SERVICE = 'service',
}

export enum OfferStatus {
  DRAFT = 'draft',
  PENDING = 'pending',
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  EXPIRED = 'expired',
}

export class CreateOfferDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsEnum(OfferType)
  type: OfferType;

  @IsNumber()
  @Min(0)
  price: number;

  @IsNumber()
  @Min(0)
  originalPrice: number;

  @IsString()
  categoryId: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  images?: string[];

  @IsNumber()
  @IsOptional()
  @Min(0)
  stock?: number;

  @IsDateString()
  @IsOptional()
  expiresAt?: string;

  @IsArray()
  @IsOptional()
  variants?: any[];

  @IsOptional()
  specifications?: any;
}

export class UpdateOfferDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  @Min(0)
  price?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  originalPrice?: number;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  images?: string[];

  @IsNumber()
  @IsOptional()
  @Min(0)
  stock?: number;

  @IsDateString()
  @IsOptional()
  expiresAt?: string;

  @IsArray()
  @IsOptional()
  variants?: any[];

  @IsOptional()
  specifications?: any;

  @IsEnum(OfferStatus)
  @IsOptional()
  status?: OfferStatus;
}


