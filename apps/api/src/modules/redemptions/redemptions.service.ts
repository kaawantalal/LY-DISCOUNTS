import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRedemptionDto, ScanRedemptionDto, ConfirmRedemptionDto, ManualRedemptionDto } from './dto/redemption.dto';
import { RedemptionStatus } from '@prisma/client';
import * as crypto from 'crypto';
import * as qrcode from 'qrcode';

@Injectable()
export class RedemptionsService {
  constructor(private prisma: PrismaService) {}

  async createRedemption(userId: string, createRedemptionDto: CreateRedemptionDto) {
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
      throw new NotFoundException('Offer not found');
    }

    if (!offer.active) {
      throw new BadRequestException('Offer is not active');
    }

    const now = new Date();
    if (now < offer.startsAt || now > offer.endsAt) {
      throw new BadRequestException('Offer is not available at this time');
    }

    // Check if user already has an active redemption for this offer
    const existingRedemption = await this.prisma.redemption.findFirst({
      where: {
        userId,
        offerId,
        status: RedemptionStatus.ISSUED,
        ttlExpiresAt: { gt: now },
      },
    });

    if (existingRedemption) {
      throw new BadRequestException('You already have an active redemption for this offer');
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
        status: RedemptionStatus.ISSUED,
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

  async scanRedemption(merchantUserId: string, scanRedemptionDto: ScanRedemptionDto) {
    const { tokenId } = scanRedemptionDto;

    // Get merchant user details
    const merchantUser = await this.prisma.merchantUser.findFirst({
      where: { userId: merchantUserId },
      include: { merchant: true },
    });

    if (!merchantUser) {
      throw new ForbiddenException('User is not associated with any merchant');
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
      throw new NotFoundException('Redemption not found');
    }

    // Check if redemption belongs to this merchant
    if (redemption.offer.merchantId !== merchantUser.merchantId) {
      throw new ForbiddenException('This redemption does not belong to your merchant');
    }

    // Check if redemption is still valid
    const now = new Date();
    if (redemption.ttlExpiresAt < now) {
      throw new BadRequestException('Redemption has expired');
    }

    if (redemption.status !== RedemptionStatus.ISSUED) {
      throw new BadRequestException('Redemption has already been used or revoked');
    }

    // Update redemption status to scanned
    const updatedRedemption = await this.prisma.redemption.update({
      where: { id: redemption.id },
      data: {
        status: RedemptionStatus.ISSUED, // Keep as ISSUED until confirmed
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

  async confirmRedemption(merchantUserId: string, confirmRedemptionDto: ConfirmRedemptionDto) {
    const { tokenId } = confirmRedemptionDto;

    // Get merchant user details
    const merchantUser = await this.prisma.merchantUser.findFirst({
      where: { userId: merchantUserId },
      include: { merchant: true },
    });

    if (!merchantUser) {
      throw new ForbiddenException('User is not associated with any merchant');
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
      throw new NotFoundException('Redemption not found');
    }

    // Check if redemption belongs to this merchant
    if (redemption.offer.merchantId !== merchantUser.merchantId) {
      throw new ForbiddenException('This redemption does not belong to your merchant');
    }

    // Check if redemption is still valid
    const now = new Date();
    if (redemption.ttlExpiresAt < now) {
      throw new BadRequestException('Redemption has expired');
    }

    if (redemption.status !== RedemptionStatus.ISSUED) {
      throw new BadRequestException('Redemption has already been used or revoked');
    }

    // Update redemption status to used
    const updatedRedemption = await this.prisma.redemption.update({
      where: { id: redemption.id },
      data: {
        status: RedemptionStatus.USED,
        usedAt: now,
      },
    });

    // Update offer limits/stock if applicable
    if (redemption.offer.values && typeof redemption.offer.values === 'object') {
      const offerValues = redemption.offer.values as any;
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
      status: RedemptionStatus.USED,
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

  async redeemByCode(merchantUserId: string, manualRedemptionDto: ManualRedemptionDto) {
    const { code } = manualRedemptionDto;

    // Get merchant user details
    const merchantUser = await this.prisma.merchantUser.findFirst({
      where: { userId: merchantUserId },
      include: { merchant: true },
    });

    if (!merchantUser) {
      throw new ForbiddenException('User is not associated with any merchant');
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
      throw new NotFoundException('Invalid redemption code');
    }

    // Check if redemption belongs to this merchant
    if (redemption.offer.merchantId !== merchantUser.merchantId) {
      throw new ForbiddenException('This redemption does not belong to your merchant');
    }

    // Check if redemption is still valid
    const now = new Date();
    if (redemption.ttlExpiresAt < now) {
      throw new BadRequestException('Redemption has expired');
    }

    if (redemption.status !== RedemptionStatus.ISSUED) {
      throw new BadRequestException('Redemption has already been used or revoked');
    }

    // Update redemption status to used
    const updatedRedemption = await this.prisma.redemption.update({
      where: { id: redemption.id },
      data: {
        status: RedemptionStatus.USED,
        usedAt: now,
      },
    });

    // Update offer limits/stock if applicable
    if (redemption.offer.values && typeof redemption.offer.values === 'object') {
      const offerValues = redemption.offer.values as any;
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
      status: RedemptionStatus.USED,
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

  async getUserRedemptions(userId: string, page: number = 1, limit: number = 20) {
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

  async getMerchantRedemptions(merchantId: string, page: number = 1, limit: number = 20) {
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
}
