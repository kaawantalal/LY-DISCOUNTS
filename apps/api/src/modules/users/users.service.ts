import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, UpdateUserDto } from './dto/users.dto';
import { UserRole } from '@ly-discounts/schema';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    return this.prisma.user.create({
      data: createUserDto,
    });
  }

  async findAll(page: number = 1, limit: number = 20) {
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

  async findOne(id: string) {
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
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findByPhone(phoneE164: string) {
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

  async update(id: string, updateUserDto: UpdateUserDto) {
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

  async remove(id: string) {
    const user = await this.findOne(id);
    
    await this.prisma.user.delete({
      where: { id },
    });

    return { message: 'User deleted successfully' };
  }

  async getUserStats(userId: string) {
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

  async promoteToMerchant(userId: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { role: UserRole.MERCHANT },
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
}

