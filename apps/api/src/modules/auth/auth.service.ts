import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { LoginDto, VerifyOtpDto, RefreshTokenDto } from './dto/auth.dto';
import { UsersService } from '../users/users.service';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private redisService: RedisService,
    private usersService: UsersService,
  ) {}

  async sendOtp(loginDto: LoginDto) {
    const { phoneE164, deviceHash } = loginDto;
    
    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store OTP in Redis with 5-minute expiration
    const otpKey = `otp:${phoneE164}`;
    await this.redisService.setJson(otpKey, { otp, deviceHash }, 300);
    
    // TODO: Send SMS via Twilio
    // await this.twilioService.sendSms(phoneE164, `Your LY Discounts verification code: ${otp}`);
    
    // For development, log the OTP
    console.log(`OTP for ${phoneE164}: ${otp}`);
    
    return {
      message: 'OTP sent successfully',
      phoneE164,
      // Remove this in production
      ...(process.env.NODE_ENV === 'development' && { otp }),
    };
  }

  async verifyOtp(verifyOtpDto: VerifyOtpDto) {
    const { phoneE164, otp, deviceHash } = verifyOtpDto;
    
    // Get OTP from Redis
    const otpKey = `otp:${phoneE164}`;
    const storedData = await this.redisService.getJson<{ otp: string; deviceHash: string }>(otpKey);
    
    if (!storedData || storedData.otp !== otp) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }
    
    if (storedData.deviceHash !== deviceHash) {
      throw new UnauthorizedException('Device mismatch');
    }
    
    // Delete used OTP
    await this.redisService.del(otpKey);
    
    // Find or create user
    let user = await this.prisma.user.findUnique({
      where: { phoneE164 },
    });
    
    if (!user) {
      user = await this.prisma.user.create({
        data: {
          phoneE164,
          deviceHash,
          locale: 'ar',
        },
      });
    }
    
    // Generate tokens
    const tokens = await this.generateTokens(user.id);
    
    return {
      user: {
        id: user.id,
        phoneE164: user.phoneE164,
        email: user.email,
        locale: user.locale,
        role: user.role,
      },
      ...tokens,
    };
  }

  async refreshToken(refreshTokenDto: RefreshTokenDto) {
    const { refreshToken } = refreshTokenDto;
    
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>('api.jwtRefreshSecret'),
      });
      
      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub },
      });
      
      if (!user) {
        throw new UnauthorizedException('User not found');
      }
      
      const tokens = await this.generateTokens(user.id);
      
      return tokens;
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async logout(userId: string) {
    // TODO: Blacklist tokens or invalidate sessions
    return { message: 'Logged out successfully' };
  }

  async validateUser(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    
    if (!user) {
      return null;
    }
    
    return {
      id: user.id,
      phoneE164: user.phoneE164,
      email: user.email,
      locale: user.locale,
      role: user.role,
    };
  }

  private async generateTokens(userId: string) {
    const payload = { sub: userId };
    
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('api.jwtSecret'),
        expiresIn: '24h',
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('api.jwtRefreshSecret'),
        expiresIn: '7d',
      }),
    ]);
    
    return {
      accessToken,
      refreshToken,
      expiresIn: 24 * 60 * 60, // 24 hours in seconds
    };
  }
}

