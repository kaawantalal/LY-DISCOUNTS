import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async createOrder(userId: string, orderData: any) {
    // Get user's cart
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            offer: true,
          },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    // Validate stock availability
    for (const item of cart.items) {
      if (item.offer.type === 'product' && item.offer.stock !== null) {
        if (item.offer.stock < item.quantity) {
          throw new BadRequestException(`Insufficient stock for ${item.offer.title}`);
        }
      }
    }

    // Create order
    const order = await this.prisma.order.create({
      data: {
        userId,
        status: 'pending',
        total: cart.total,
        shippingAddress: orderData.shippingAddress,
        paymentMethod: orderData.paymentMethod || 'tlink',
        items: {
          create: cart.items.map(item => ({
            offerId: item.offerId,
            variantId: item.variantId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        items: {
          include: {
            offer: {
              include: {
                merchant: true,
              },
            },
          },
        },
      },
    });

    // Update stock for products
    for (const item of cart.items) {
      if (item.offer.type === 'product' && item.offer.stock !== null) {
        await this.prisma.offer.update({
          where: { id: item.offerId },
          data: {
            stock: item.offer.stock - item.quantity,
          },
        });
      }
    }

    // Clear cart
    await this.prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    await this.prisma.cart.update({
      where: { id: cart.id },
      data: { total: 0 },
    });

    return order;
  }

  async getOrder(orderId: string, userId?: string) {
    const where: any = { id: orderId };
    if (userId) {
      where.userId = userId;
    }

    const order = await this.prisma.order.findUnique({
      where,
      include: {
        items: {
          include: {
            offer: {
              include: {
                merchant: true,
                category: true,
              },
            },
          },
        },
        user: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async getUserOrders(userId: string, page: number = 1, limit: number = 20) {
    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where: { userId },
        include: {
          items: {
            include: {
              offer: {
                include: {
                  merchant: true,
                },
              },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.order.count({ where: { userId } }),
    ]);

    return {
      orders,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async updateOrderStatus(orderId: string, status: string) {
    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
    
    if (!validStatuses.includes(status)) {
      throw new BadRequestException('Invalid status');
    }

    const order = await this.prisma.order.update({
      where: { id: orderId },
      data: { status },
    });

    return order;
  }

  async initiatePayment(orderId: string) {
    const order = await this.getOrder(orderId);

    if (order.status !== 'pending') {
      throw new BadRequestException('Order is not in pending status');
    }

    // Generate payment URL (this would integrate with tlink API)
    const paymentUrl = await this.generatePaymentUrl(order);

    // Update order status
    await this.prisma.order.update({
      where: { id: orderId },
      data: { status: 'confirmed' },
    });

    return {
      orderId,
      paymentUrl,
    };
  }

  async getAllOrders(filters: any = {}) {
    const { status, page = 1, limit = 20 } = filters;
    
    const where: any = {};
    if (status) where.status = status;

    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where,
        include: {
          user: true,
          items: {
            include: {
              offer: {
                include: {
                  merchant: true,
                },
              },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.order.count({ where }),
    ]);

    return {
      orders,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  private async generatePaymentUrl(order: any): Promise<string> {
    // This would integrate with tlink API
    // For now, return a mock URL
    return `https://tlink.ly/payment/${order.id}`;
  }
}


