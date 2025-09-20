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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const schema_1 = require("@ly-discounts/schema");
let UsersService = class UsersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createUserDto) {
        return this.prisma.user.create({
            data: createUserDto,
        });
    }
    async findAll(page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [users, total] = await Promise.all([
            this.prisma.user.findMany({
                skip,
                take: limit,
                select: {
                    id: true,
                    phoneE164: true,
                    email: true,
                    locale: true,
                    role: true,
                    createdAt: true,
                    updatedAt: true,
                },
                orderBy: {
                    createdAt: 'desc',
                },
            }),
            this.prisma.user.count(),
        ]);
        return {
            data: users,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                hasNext: page * limit < total,
                hasPrev: page > 1,
            },
        };
    }
    async findOne(id) {
        const user = await this.prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                phoneE164: true,
                email: true,
                locale: true,
                role: true,
                createdAt: true,
                updatedAt: true,
            },
        });
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        return user;
    }
    async findByPhone(phoneE164) {
        return this.prisma.user.findUnique({
            where: { phoneE164 },
            select: {
                id: true,
                phoneE164: true,
                email: true,
                locale: true,
                role: true,
                createdAt: true,
                updatedAt: true,
            },
        });
    }
    async update(id, updateUserDto) {
        const user = await this.findOne(id);
        return this.prisma.user.update({
            where: { id },
            data: updateUserDto,
            select: {
                id: true,
                phoneE164: true,
                email: true,
                locale: true,
                role: true,
                updatedAt: true,
            },
        });
    }
    async remove(id) {
        const user = await this.findOne(id);
        await this.prisma.user.delete({
            where: { id },
        });
        return { message: 'User deleted successfully' };
    }
    async getUserStats(userId) {
        const [user, redemptionsCount, favoritesCount, followsCount] = await Promise.all([
            this.findOne(userId),
            this.prisma.redemption.count({ where: { userId } }),
            this.prisma.favorite.count({ where: { userId } }),
            this.prisma.follow.count({ where: { userId } }),
        ]);
        return {
            user,
            stats: {
                totalRedemptions: redemptionsCount,
                totalFavorites: favoritesCount,
                totalFollows: followsCount,
            },
        };
    }
    async promoteToMerchant(userId) {
        return this.prisma.user.update({
            where: { id: userId },
            data: { role: schema_1.UserRole.MERCHANT },
            select: {
                id: true,
                phoneE164: true,
                email: true,
                locale: true,
                role: true,
                updatedAt: true,
            },
        });
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map