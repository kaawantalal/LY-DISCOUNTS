"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const prisma_service_1 = require("../prisma/prisma.service");
const redis_service_1 = require("../redis/redis.service");
const users_service_1 = require("../users/users.service");
let AuthService = class AuthService {
    prisma;
    jwtService;
    configService;
    redisService;
    usersService;
    constructor(prisma, jwtService, configService, redisService, usersService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.configService = configService;
        this.redisService = redisService;
        this.usersService = usersService;
    }
    async sendOtp(loginDto) {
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
    async verifyOtp(verifyOtpDto) {
        const { phoneE164, otp, deviceHash } = verifyOtpDto;
        // Get OTP from Redis
        const otpKey = `otp:${phoneE164}`;
        const storedData = await this.redisService.getJson(otpKey);
        if (!storedData || storedData.otp !== otp) {
            throw new common_1.UnauthorizedException('Invalid or expired OTP');
        }
        if (storedData.deviceHash !== deviceHash) {
            throw new common_1.UnauthorizedException('Device mismatch');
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
    async refreshToken(refreshTokenDto) {
        const { refreshToken } = refreshTokenDto;
        try {
            const payload = this.jwtService.verify(refreshToken, {
                secret: this.configService.get('api.jwtRefreshSecret'),
            });
            const user = await this.prisma.user.findUnique({
                where: { id: payload.sub },
            });
            if (!user) {
                throw new common_1.UnauthorizedException('User not found');
            }
            const tokens = await this.generateTokens(user.id);
            return tokens;
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
    }
    async logout(userId) {
        // TODO: Blacklist tokens or invalidate sessions
        return { message: 'Logged out successfully' };
    }
    async validateUser(userId) {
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
    async generateTokens(userId) {
        const payload = { sub: userId };
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload, {
                secret: this.configService.get('api.jwtSecret'),
                expiresIn: '24h',
            }),
            this.jwtService.signAsync(payload, {
                secret: this.configService.get('api.jwtRefreshSecret'),
                expiresIn: '7d',
            }),
        ]);
        return {
            accessToken,
            refreshToken,
            expiresIn: 24 * 60 * 60, // 24 hours in seconds
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService,
        config_1.ConfigService,
        redis_service_1.RedisService,
        users_service_1.UsersService])
], AuthService);
//# sourceMappingURL=auth.service.js.map