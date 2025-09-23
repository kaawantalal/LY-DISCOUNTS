import { IsString, IsNumber, IsOptional, Min, Max } from 'class-validator';

export class RegisterTokenDto {
  @IsString()
  token: string;
}

export class SendLocationNotificationDto {
  @IsNumber()
  latitude: number;

  @IsNumber()
  longitude: number;

  @IsNumber()
  @IsOptional()
  @Min(1)
  @Max(50)
  radius?: number = 5;
}


