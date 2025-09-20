import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { LoginDto, VerifyOtpDto, RefreshTokenDto } from './dto/auth.dto';
import { UsersService } from '../users/users.service';
export declare class AuthService {
    private prisma;
    private jwtService;
    private configService;
    private redisService;
    private usersService;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService, redisService: RedisService, usersService: UsersService);
    sendOtp(loginDto: LoginDto): Promise<{
        otp?: string | undefined;
        message: string;
        phoneE164: string;
    }>;
    verifyOtp(verifyOtpDto: VerifyOtpDto): Promise<{
        accessToken: string;
        refreshToken: string;
        expiresIn: number;
        user: {
            id: any;
            phoneE164: any;
            email: any;
            locale: any;
            role: any;
        };
    }>;
    refreshToken(refreshTokenDto: RefreshTokenDto): Promise<{
        accessToken: string;
        refreshToken: string;
        expiresIn: number;
    }>;
    logout(userId: string): Promise<{
        message: string;
    }>;
    validateUser(userId: string): Promise<{
        id: any;
        phoneE164: any;
        email: any;
        locale: any;
        role: any;
    } | null>;
    private generateTokens;
}
//# sourceMappingURL=auth.service.d.ts.map