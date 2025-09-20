import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsPhoneNumber, Length, Matches } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    description: 'Phone number in E164 format',
    example: '+218911234567',
  })
  @IsPhoneNumber(null, { message: 'Invalid phone number format' })
  phoneE164: string;

  @ApiProperty({
    description: 'Device fingerprint hash',
    example: 'abc123def456...',
  })
  @IsString()
  @Length(32, 128, { message: 'Device hash must be between 32 and 128 characters' })
  deviceHash: string;
}

export class VerifyOtpDto extends LoginDto {
  @ApiProperty({
    description: '6-digit OTP code',
    example: '123456',
  })
  @IsString()
  @Length(6, 6, { message: 'OTP must be exactly 6 digits' })
  @Matches(/^\d{6}$/, { message: 'OTP must contain only digits' })
  otp: string;
}

export class RefreshTokenDto {
  @ApiProperty({
    description: 'JWT refresh token',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  @IsString()
  refreshToken: string;
}

export class AuthResponseDto {
  @ApiProperty({
    description: 'User information',
  })
  user: {
    id: string;
    phoneE164: string;
    email?: string;
    locale: string;
    role: string;
  };

  @ApiProperty({
    description: 'JWT access token',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  accessToken: string;

  @ApiProperty({
    description: 'JWT refresh token',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  refreshToken: string;

  @ApiProperty({
    description: 'Token expiration time in seconds',
    example: 86400,
  })
  expiresIn: number;
}

