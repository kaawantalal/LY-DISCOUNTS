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
exports.MerchantsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const schema_1 = require("@ly-discounts/schema");
let MerchantsService = class MerchantsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createMerchantDto, userId) {
        // Check if slug already exists
        const existingMerchant = await this.prisma.merchant.findUnique({
            where: { slug: createMerchantDto.slug },
        });
        if (existingMerchant) {
            throw new common_1.ConflictException('Merchant with this slug already exists');
        }
        // Create merchant
        const merchant = await this.prisma.merchant.create({
            data: {
                ...createMerchantDto,
                status: schema_1.MerchantStatus.PENDING,
            },
        });
        // Add user as merchant owner
        await this.prisma.merchantUser.create({
            data: {
                merchantId: merchant.id,
                userId,
                role: 'OWNER',
            },
        });
        return merchant;
    }
    async findAll(page = 1, limit = 20, status) {
        const skip = (page - 1) * limit;
        const where = status ? { status } : {};
        const [merchants, total] = await Promise.all([
            this.prisma.merchant.findMany({
                where,
                skip,
                take: limit,
                include: {
                    stores: {
                        select: {
                            id: true,
                            name: true,
                            city: true,
                        },
                    },
                    offers: {
                        where: { active: true },
                        select: {
                            id: true,
                            title: true,
                        },
                    },
                    _count: {
                        select: {
                            stores: true,
                            offers: true,
                            follows: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: 'desc',
                },
            }),
            this.prisma.merchant.count({ where }),
        ]);
        return {
            data: merchants,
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
        const merchant = await this.prisma.merchant.findUnique({
            where: { id },
            include: {
                stores: {
                    include: {
                        storeHours: true,
                    },
                },
                offers: {
                    where: { active: true },
                    include: {
                        offerCategories: {
                            include: {
                                category: true,
                            },
                        },
                    },
                },
                merchantUsers: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                phoneE164: true,
                                email: true,
                            },
                        },
                    },
                },
                _count: {
                    select: {
                        follows: true,
                    },
                },
            },
        });
        if (!merchant) {
            throw new common_1.NotFoundException('Merchant not found');
        }
        return merchant;
    }
    async findBySlug(slug) {
        const merchant = await this.prisma.merchant.findUnique({
            where: { slug },
            include: {
                stores: {
                    include: {
                        storeHours: true,
                    },
                },
                offers: {
                    where: { active: true },
                    include: {
                        offerCategories: {
                            include: {
                                category: true,
                            },
                        },
                    },
                },
                _count: {
                    select: {
                        follows: true,
                    },
                },
            },
        });
        if (!merchant) {
            throw new common_1.NotFoundException('Merchant not found');
        }
        return merchant;
    }
    async update(id, updateMerchantDto, userId) {
        // Check if user has permission to update this merchant
        const merchantUser = await this.prisma.merchantUser.findFirst({
            where: {
                merchantId: id,
                userId,
                role: { in: ['OWNER', 'MANAGER'] },
            },
        });
        if (!merchantUser) {
            throw new common_1.NotFoundException('Merchant not found or insufficient permissions');
        }
        // Check slug uniqueness if updating slug
        if (updateMerchantDto.slug) {
            const existingMerchant = await this.prisma.merchant.findFirst({
                where: {
                    slug: updateMerchantDto.slug,
                    id: { not: id },
                },
            });
            if (existingMerchant) {
                throw new common_1.ConflictException('Merchant with this slug already exists');
            }
        }
        return this.prisma.merchant.update({
            where: { id },
            data: updateMerchantDto,
        });
    }
    async updateStatus(id, status) {
        const merchant = await this.prisma.merchant.findUnique({
            where: { id },
        });
        if (!merchant) {
            throw new common_1.NotFoundException('Merchant not found');
        }
        return this.prisma.merchant.update({
            where: { id },
            data: { status },
        });
    }
    async remove(id, userId) {
        // Check if user is owner
        const merchantUser = await this.prisma.merchantUser.findFirst({
            where: {
                merchantId: id,
                userId,
                role: 'OWNER',
            },
        });
        if (!merchantUser) {
            throw new common_1.NotFoundException('Merchant not found or insufficient permissions');
        }
        await this.prisma.merchant.delete({
            where: { id },
        });
        return { message: 'Merchant deleted successfully' };
    }
    async getUserMerchants(userId) {
        const merchantUsers = await this.prisma.merchantUser.findMany({
            where: { userId },
            include: {
                merchant: {
                    include: {
                        _count: {
                            select: {
                                stores: true,
                                offers: true,
                            },
                        },
                    },
                },
            },
        });
        return merchantUsers.map(mu => ({
            ...mu.merchant,
            userRole: mu.role,
        }));
    }
};
exports.MerchantsService = MerchantsService;
exports.MerchantsService = MerchantsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MerchantsService);
//# sourceMappingURL=merchants.service.js.map