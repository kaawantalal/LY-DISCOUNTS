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
exports.OffersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let OffersService = class OffersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createOfferDto, merchantId) {
        const offer = await this.prisma.offer.create({
            data: {
                ...createOfferDto,
                merchantId,
                status: 'pending',
            },
            include: {
                merchant: true,
                category: true,
            },
        });
        return offer;
    }
    async findAll(filters = {}) {
        const { category, type, status, merchantId, page = 1, limit = 20 } = filters;
        const where = {};
        if (category)
            where.categoryId = category;
        if (type)
            where.type = type;
        if (status)
            where.status = status;
        if (merchantId)
            where.merchantId = merchantId;
        const [offers, total] = await Promise.all([
            this.prisma.offer.findMany({
                where,
                include: {
                    merchant: true,
                    category: true,
                },
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.offer.count({ where }),
        ]);
        return {
            offers,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }
    async findOne(id) {
        const offer = await this.prisma.offer.findUnique({
            where: { id },
            include: {
                merchant: true,
                category: true,
                reviews: {
                    include: {
                        user: true,
                    },
                },
            },
        });
        if (!offer) {
            throw new common_1.NotFoundException('Offer not found');
        }
        return offer;
    }
    async update(id, updateOfferDto, merchantId) {
        const offer = await this.findOne(id);
        if (offer.merchantId !== merchantId) {
            throw new common_1.BadRequestException('You can only update your own offers');
        }
        const updatedOffer = await this.prisma.offer.update({
            where: { id },
            data: updateOfferDto,
            include: {
                merchant: true,
                category: true,
            },
        });
        return updatedOffer;
    }
    async remove(id, merchantId) {
        const offer = await this.findOne(id);
        if (offer.merchantId !== merchantId) {
            throw new common_1.BadRequestException('You can only delete your own offers');
        }
        await this.prisma.offer.delete({
            where: { id },
        });
        return { message: 'Offer deleted successfully' };
    }
    async getNearbyOffers(latitude, longitude, radius = 5) {
        const offers = await this.prisma.$queryRaw `
      SELECT o.*, m.name as merchant_name, m.latitude, m.longitude,
             ST_Distance(
               ST_Point(m.longitude, m.latitude),
               ST_Point(${longitude}, ${latitude})
             ) as distance
      FROM "Offer" o
      JOIN "Merchant" m ON o."merchantId" = m.id
      WHERE ST_DWithin(
        ST_Point(m.longitude, m.latitude),
        ST_Point(${longitude}, ${latitude}),
        ${radius * 1000}
      )
      AND o.status = 'active'
      AND o."expiresAt" > NOW()
      ORDER BY distance
      LIMIT 20
    `;
        return offers;
    }
    async getPopularOffers(limit = 20) {
        const offers = await this.prisma.offer.findMany({
            where: {
                status: 'active',
                expiresAt: { gt: new Date() },
            },
            include: {
                merchant: true,
                category: true,
                _count: {
                    select: {
                        cartItems: true,
                        reviews: true,
                    },
                },
            },
            orderBy: {
                cartItems: {
                    _count: 'desc',
                },
            },
            take: limit,
        });
        return offers;
    }
};
exports.OffersService = OffersService;
exports.OffersService = OffersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OffersService);
//# sourceMappingURL=offers.service.js.map