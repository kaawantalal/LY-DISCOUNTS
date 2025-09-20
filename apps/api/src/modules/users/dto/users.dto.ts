import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, IsEnum, IsPhoneNumber, Length } from 'class-validator';
import { UserRole } from '@ly-discounts/schema';

export class CreateUserDto {
  @ApiProperty({
    description: 'Phone number in E164 format',
    example: '+218911234567',
  })
  @IsPhoneNumber(null, { message: 'Invalid phone number format' })
  phoneE164: string;

  @ApiProperty({
    description: 'Email address',
    example: 'user@example.com',
    required: false,
  })
  @IsOptional()
  @IsEmail({}, { message: 'Invalid email format' })
  email?: string;

  @ApiProperty({
    description: 'User locale',
    example: 'ar',
    enum: ['ar', 'en'],
  })
  @IsOptional()
  @IsEnum(['ar', 'en'], { message: 'Locale must be either ar or en' })
  locale?: string;

  @ApiProperty({
    description: 'User role',
    example: 'USER',
    enum: UserRole,
  })
  @IsOptional()
  @IsEnum(UserRole, { message: 'Invalid user role' })
  role?: UserRole;

  @ApiProperty({
    description: 'Device fingerprint hash',
    example: 'abc123def456...',
  })
  @IsString()
  @Length(32, 128, { message: 'Device hash must be between 32 and 128 characters' })
  deviceHash: string;
}

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiProperty({
    description: 'Email address',
    example: 'user@example.com',
    required: false,
  })
  @IsOptional()
  @IsEmail({}, { message: 'Invalid email format' })
  email?: string;

  @ApiProperty({
    description: 'User locale',
    example: 'ar',
    enum: ['ar', 'en'],
    required: false,
  })
  @IsOptional()
  @IsEnum(['ar', 'en'], { message: 'Locale must be either ar or en' })
  locale?: string;
}

export class UserResponseDto {
  @ApiProperty({ description: 'User ID' })
  id: string;

  @ApiProperty({ description: 'Phone number in E164 format' })
  phoneE164: string;

  @ApiProperty({ description: 'Email address', required: false })
  email?: string;

  @ApiProperty({ description: 'User locale' })
  locale: string;

  @ApiProperty({ description: 'User role', enum: UserRole })
  role: UserRole;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt: Date;
}

export class UserStatsDto {
  @ApiProperty({ type: UserResponseDto })
  user: UserResponseDto;

  @ApiProperty({
    description: 'User statistics',
    type: 'object',
    properties: {
      totalRedemptions: { type: 'number' },
      totalFavorites: { type: 'number' },
      totalFollows: { type: 'number' },
    },
  })
  stats: {
    totalRedemptions: number;
    totalFavorites: number;
    totalFollows: number;
  };
}

