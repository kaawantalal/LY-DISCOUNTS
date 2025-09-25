"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedemptionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const crypto = __importStar(require("crypto"));
const qrcode = __importStar(require("qrcode"));
let RedemptionsService = class RedemptionsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createRedemption(userId, createRedemptionDto) {
        const { offerId, storeId } = createRedemptionDto;
        // Get offer details
        const offer = await this.prisma.offer.findUnique({
            where: { id: offerId },
            include: {
                merchant: true,
                store: true,
            },
        });
        if (!offer) {
            throw new common_1.NotFoundException('Offer not found');
        }
        if (!offer.active) {
            throw new common_1.BadRequestException('Offer is not active');
        }
        const now = new Date();
        if (now < offer.startsAt || now > offer.endsAt) {
            throw new common_1.BadRequestException('Offer is not available at this time');
        }
        // Check if user already has an active redemption for this offer
        const existingRedemption = await this.prisma.redemption.findFirst({
            where: {
                userId,
                offerId,
                status: client_1.RedemptionStatus.ISSUED,
                ttlExpiresAt: { gt: now },
            },
        });
        if (existingRedemption) {
            throw new common_1.BadRequestException('You already have an active redemption for this offer');
        }
        // Generate HMAC token
        const tokenData = {
            userId,
            offerId,
            timestamp: now.getTime(),
            deviceHash: crypto.randomBytes(16).toString('hex'),
        };
        const tokenId = crypto
            .createHmac('sha256', process.env.JWT_SECRET)
            .update(JSON.stringify(tokenData))
            .digest('hex');
        // Generate 6-digit code
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        // Generate QR code data
        const qrData = JSON.stringify({
            tokenId,
            code,
            offerId,
            merchantId: offer.merchantId,
        });
        const qrCodeDataUrl = await qrcode.toDataURL(qrData);
        // Set TTL to 60 seconds
        const ttlExpiresAt = new Date(now.getTime() + 60 * 1000);
        // Create redemption record
        const redemption = await this.prisma.redemption.create({
            data: {
                offerId,
                userId,
                storeId: storeId || offer.storeId,
                tokenId,
                qrData: qrCodeDataUrl,
                code,
                status: client_1.RedemptionStatus.ISSUED,
                ttlExpiresAt,
                deviceHash: tokenData.deviceHash,
            },
            include: {
                offer: {
                    include: {
                        merchant: true,
                    },
                },
                store: true,
            },
        });
        return {
            tokenId: redemption.tokenId,
            qrData: redemption.qrData,
            code: redemption.code,
            expiresAt: redemption.ttlExpiresAt,
            offer: {
                id: offer.id,
                title: offer.title,
                titleAr: offer.titleAr,
                merchant: {
                    name: offer.merchant.name,
                },
            },
        };
    }
    async scanRedemption(merchantUserId, scanRedemptionDto) {
        const { tokenId } = scanRedemptionDto;
        // Get merchant user details
        const merchantUser = await this.prisma.merchantUser.findFirst({
            where: { userId: merchantUserId },
            include: { merchant: true },
        });
        if (!merchantUser) {
            throw new common_1.ForbiddenException('User is not associated with any merchant');
        }
        // Find redemption
        const redemption = await this.prisma.redemption.findUnique({
            where: { tokenId },
            include: {
                offer: {
                    include: {
                        merchant: true,
                    },
                },
                user: true,
                store: true,
            },
        });
        if (!redemption) {
            throw new common_1.NotFoundException('Redemption not found');
        }
        // Check if redemption belongs to this merchant
        if (redemption.offer.merchantId !== merchantUser.merchantId) {
            throw new common_1.ForbiddenException('This redemption does not belong to your merchant');
        }
        // Check if redemption is still valid
        const now = new Date();
        if (redemption.ttlExpiresAt < now) {
            throw new common_1.BadRequestException('Redemption has expired');
        }
        if (redemption.status !== client_1.RedemptionStatus.ISSUED) {
            throw new common_1.BadRequestException('Redemption has already been used or revoked');
        }
        // Update redemption status to scanned
        const updatedRedemption = await this.prisma.redemption.update({
            where: { id: redemption.id },
            data: {
                status: client_1.RedemptionStatus.ISSUED, // Keep as ISSUED until confirmed
                scannedAt: now,
            },
        });
        return {
            tokenId: redemption.tokenId,
            code: redemption.code,
            user: {
                phoneE164: redemption.user.phoneE164,
            },
            offer: {
                id: redemption.offer.id,
                title: redemption.offer.title,
                titleAr: redemption.offer.titleAr,
            },
            store: redemption.store ? {
                name: redemption.store.name,
            } : null,
            expiresAt: redemption.ttlExpiresAt,
            scannedAt: now,
        };
    }
    async confirmRedemption(merchantUserId, confirmRedemptionDto) {
        const { tokenId } = confirmRedemptionDto;
        // Get merchant user details
        const merchantUser = await this.prisma.merchantUser.findFirst({
            where: { userId: merchantUserId },
            include: { merchant: true },
        });
        if (!merchantUser) {
            throw new common_1.ForbiddenException('User is not associated with any merchant');
        }
        // Find redemption
        const redemption = await this.prisma.redemption.findUnique({
            where: { tokenId },
            include: {
                offer: {
                    include: {
                        merchant: true,
                    },
                },
                user: true,
            },
        });
        if (!redemption) {
            throw new common_1.NotFoundException('Redemption not found');
        }
        // Check if redemption belongs to this merchant
        if (redemption.offer.merchantId !== merchantUser.merchantId) {
            throw new common_1.ForbiddenException('This redemption does not belong to your merchant');
        }
        // Check if redemption is still valid
        const now = new Date();
        if (redemption.ttlExpiresAt < now) {
            throw new common_1.BadRequestException('Redemption has expired');
        }
        if (redemption.status !== client_1.RedemptionStatus.ISSUED) {
            throw new common_1.BadRequestException('Redemption has already been used or revoked');
        }
        // Update redemption status to used
        const updatedRedemption = await this.prisma.redemption.update({
            where: { id: redemption.id },
            data: {
                status: client_1.RedemptionStatus.USED,
                usedAt: now,
            },
        });
        // Update offer limits/stock if applicable
        if (redemption.offer.values && typeof redemption.offer.values === 'object') {
            const offerValues = redemption.offer.values;
            if (offerValues.limit && offerValues.limit > 0) {
                await this.prisma.offer.update({
                    where: { id: redemption.offerId },
                    data: {
                        values: {
                            ...offerValues,
                            limit: offerValues.limit - 1,
                        },
                    },
                });
            }
        }
        return {
            tokenId: redemption.tokenId,
            status: client_1.RedemptionStatus.USED,
            usedAt: now,
            offer: {
                id: redemption.offer.id,
                title: redemption.offer.title,
                titleAr: redemption.offer.titleAr,
            },
            user: {
                phoneE164: redemption.user.phoneE164,
            },
        };
    }
    async redeemByCode(merchantUserId, manualRedemptionDto) {
        const { code } = manualRedemptionDto;
        // Get merchant user details
        const merchantUser = await this.prisma.merchantUser.findFirst({
            where: { userId: merchantUserId },
            include: { merchant: true },
        });
        if (!merchantUser) {
            throw new common_1.ForbiddenException('User is not associated with any merchant');
        }
        // Find redemption by code
        const redemption = await this.prisma.redemption.findUnique({
            where: { code },
            include: {
                offer: {
                    include: {
                        merchant: true,
                    },
                },
                user: true,
                store: true,
            },
        });
        if (!redemption) {
            throw new common_1.NotFoundException('Invalid redemption code');
        }
        // Check if redemption belongs to this merchant
        if (redemption.offer.merchantId !== merchantUser.merchantId) {
            throw new common_1.ForbiddenException('This redemption does not belong to your merchant');
        }
        // Check if redemption is still valid
        const now = new Date();
        if (redemption.ttlExpiresAt < now) {
            throw new common_1.BadRequestException('Redemption has expired');
        }
        if (redemption.status !== client_1.RedemptionStatus.ISSUED) {
            throw new common_1.BadRequestException('Redemption has already been used or revoked');
        }
        // Update redemption status to used
        const updatedRedemption = await this.prisma.redemption.update({
            where: { id: redemption.id },
            data: {
                status: client_1.RedemptionStatus.USED,
                usedAt: now,
            },
        });
        // Update offer limits/stock if applicable
        if (redemption.offer.values && typeof redemption.offer.values === 'object') {
            const offerValues = redemption.offer.values;
            if (offerValues.limit && offerValues.limit > 0) {
                await this.prisma.offer.update({
                    where: { id: redemption.offerId },
                    data: {
                        values: {
                            ...offerValues,
                            limit: offerValues.limit - 1,
                        },
                    },
                });
            }
        }
        return {
            tokenId: redemption.tokenId,
            code: redemption.code,
            status: client_1.RedemptionStatus.USED,
            usedAt: now,
            offer: {
                id: redemption.offer.id,
                title: redemption.offer.title,
                titleAr: redemption.offer.titleAr,
            },
            user: {
                phoneE164: redemption.user.phoneE164,
            },
        };
    }
    async getUserRedemptions(userId, page = 1, limit = 20) {
        const [redemptions, total] = await Promise.all([
            this.prisma.redemption.findMany({
                where: { userId },
                include: {
                    offer: {
                        include: {
                            merchant: true,
                        },
                    },
                    store: true,
                },
                orderBy: { issuedAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            this.prisma.redemption.count({ where: { userId } }),
        ]);
        return {
            redemptions,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }
    async getMerchantRedemptions(merchantId, page = 1, limit = 20) {
        const [redemptions, total] = await Promise.all([
            this.prisma.redemption.findMany({
                where: {
                    offer: {
                        merchantId,
                    },
                },
                include: {
                    offer: true,
                    user: true,
                    store: true,
                },
                orderBy: { issuedAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            this.prisma.redemption.count({
                where: {
                    offer: {
                        merchantId,
                    },
                },
            }),
        ]);
        return {
            redemptions,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }
};
exports.RedemptionsService = RedemptionsService;
exports.RedemptionsService = RedemptionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RedemptionsService);
//# sourceMappingURL=redemptions.service.js.map