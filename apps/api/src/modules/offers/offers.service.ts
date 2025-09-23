import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOfferDto, UpdateOfferDto } from './dto/offer.dto';

@Injectable()
export class OffersService {
  constructor(private prisma: PrismaService) {}

  async create(createOfferDto: CreateOfferDto, merchantId: string) {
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

  async findAll(filters: any = {}) {
    const { category, type, status, merchantId, page = 1, limit = 20 } = filters;
    
    const where: any = {};
    
    if (category) where.categoryId = category;
    if (type) where.type = type;
    if (status) where.status = status;
    if (merchantId) where.merchantId = merchantId;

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

  async findOne(id: string) {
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
      throw new NotFoundException('Offer not found');
    }

    return offer;
  }

  async update(id: string, updateOfferDto: UpdateOfferDto, merchantId: string) {
    const offer = await this.findOne(id);
    
    if (offer.merchantId !== merchantId) {
      throw new BadRequestException('You can only update your own offers');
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

  async remove(id: string, merchantId: string) {
    const offer = await this.findOne(id);
    
    if (offer.merchantId !== merchantId) {
      throw new BadRequestException('You can only delete your own offers');
    }

    await this.prisma.offer.delete({
      where: { id },
    });

    return { message: 'Offer deleted successfully' };
  }

  async getNearbyOffers(latitude: number, longitude: number, radius: number = 5) {
    const offers = await this.prisma.$queryRaw`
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

  async getPopularOffers(limit: number = 20) {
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
}


