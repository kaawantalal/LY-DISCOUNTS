import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMerchantDto, UpdateMerchantDto } from './dto/merchants.dto';
import { MerchantStatus } from '@ly-discounts/schema';

@Injectable()
export class MerchantsService {
  constructor(private prisma: PrismaService) {}

  async create(createMerchantDto: CreateMerchantDto, userId: string) {
    // Check if slug already exists
    const existingMerchant = await this.prisma.merchant.findUnique({
      where: { slug: createMerchantDto.slug },
    });

    if (existingMerchant) {
      throw new ConflictException('Merchant with this slug already exists');
    }

    // Create merchant
    const merchant = await this.prisma.merchant.create({
      data: {
        ...createMerchantDto,
        status: MerchantStatus.PENDING,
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

  async findAll(page: number = 1, limit: number = 20, status?: MerchantStatus) {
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

  async findOne(id: string) {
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
      throw new NotFoundException('Merchant not found');
    }

    return merchant;
  }

  async findBySlug(slug: string) {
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
      throw new NotFoundException('Merchant not found');
    }

    return merchant;
  }

  async update(id: string, updateMerchantDto: UpdateMerchantDto, userId: string) {
    // Check if user has permission to update this merchant
    const merchantUser = await this.prisma.merchantUser.findFirst({
      where: {
        merchantId: id,
        userId,
        role: { in: ['OWNER', 'MANAGER'] },
      },
    });

    if (!merchantUser) {
      throw new NotFoundException('Merchant not found or insufficient permissions');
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
        throw new ConflictException('Merchant with this slug already exists');
      }
    }

    return this.prisma.merchant.update({
      where: { id },
      data: updateMerchantDto,
    });
  }

  async updateStatus(id: string, status: MerchantStatus) {
    const merchant = await this.prisma.merchant.findUnique({
      where: { id },
    });

    if (!merchant) {
      throw new NotFoundException('Merchant not found');
    }

    return this.prisma.merchant.update({
      where: { id },
      data: { status },
    });
  }

  async remove(id: string, userId: string) {
    // Check if user is owner
    const merchantUser = await this.prisma.merchantUser.findFirst({
      where: {
        merchantId: id,
        userId,
        role: 'OWNER',
      },
    });

    if (!merchantUser) {
      throw new NotFoundException('Merchant not found or insufficient permissions');
    }

    await this.prisma.merchant.delete({
      where: { id },
    });

    return { message: 'Merchant deleted successfully' };
  }

  async getUserMerchants(userId: string) {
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
}

