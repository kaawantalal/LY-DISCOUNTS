import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto, CancelOrderDto } from './dto/order.dto';
import { OrderStatus } from '@prisma/client';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async createOrder(userId: string, createOrderDto: CreateOrderDto) {
    const { items, fulfillment } = createOrderDto;

    if (!items || items.length === 0) {
      throw new BadRequestException('Order must contain at least one item');
    }

    // Get offers and validate
    const offerIds = items.map(item => item.offerId);
    const offers = await this.prisma.offer.findMany({
      where: { id: { in: offerIds } },
      include: { merchant: true },
    });

    if (offers.length !== offerIds.length) {
      throw new BadRequestException('One or more offers not found');
    }

    // Validate stock and compute totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const offer = offers.find(o => o.id === item.offerId);
      if (!offer) {
        throw new BadRequestException(`Offer ${item.offerId} not found`);
      }

      if (!offer.active) {
        throw new BadRequestException(`Offer ${offer.title} is not active`);
      }

      const now = new Date();
      if (now < offer.startsAt || now > offer.endsAt) {
        throw new BadRequestException(`Offer ${offer.title} is not available at this time`);
      }

      // Check stock if applicable
      if (offer.values && typeof offer.values === 'object') {
        const offerValues = offer.values as any;
        if (offerValues.stock !== undefined && offerValues.stock < item.qty) {
          throw new BadRequestException(`Insufficient stock for ${offer.title}`);
        }
      }

      // Calculate price (simplified - would need proper pricing logic)
      const price = this.calculateOfferPrice(offer, item.qty);
      const itemTotal = price * item.qty;
      subtotal += itemTotal;

      orderItems.push({
        offerId: item.offerId,
        qty: item.qty,
        price,
        total: itemTotal,
      });
    }

    // Calculate tax (simplified)
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    // Get merchant ID from first offer (assuming all items are from same merchant)
    const merchantId = offers[0].merchantId;

    // Create order
    const order = await this.prisma.order.create({
      data: {
        userId,
        merchantId,
        status: OrderStatus.PENDING,
        fulfillment,
        items: orderItems,
        subtotal,
        tax,
        total,
        currency: 'LYD',
      },
      include: {
        user: true,
        merchant: true,
      },
    });

    // Update stock for products
    for (const item of items) {
      const offer = offers.find(o => o.id === item.offerId);
      if (offer && offer.values && typeof offer.values === 'object') {
        const offerValues = offer.values as any;
        if (offerValues.stock !== undefined) {
          await this.prisma.offer.update({
            where: { id: item.offerId },
            data: {
              values: {
                ...offerValues,
                stock: offerValues.stock - item.qty,
              },
            },
          });
        }
      }
    }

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
        user: true,
        merchant: true,
        payments: true,
        fulfillments: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    // Get offer details for items
    const offerIds = order.items.map((item: any) => item.offerId);
    const offers = await this.prisma.offer.findMany({
      where: { id: { in: offerIds } },
      include: {
        merchant: true,
        offerCategories: {
          include: {
            category: true,
          },
        },
      },
    });

    const enrichedItems = order.items.map((item: any) => {
      const offer = offers.find(o => o.id === item.offerId);
      return {
        ...item,
        offer,
      };
    });

    return {
      ...order,
      items: enrichedItems,
    };
  }

  async getUserOrders(userId: string, page: number = 1, limit: number = 20) {
    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where: { userId },
        include: {
          merchant: true,
          payments: true,
          fulfillments: true,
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

  async cancelOrder(orderId: string, userId: string, cancelOrderDto?: CancelOrderDto) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.userId !== userId) {
      throw new BadRequestException('You can only cancel your own orders');
    }

    if (order.status !== OrderStatus.PENDING) {
      throw new BadRequestException('Only pending orders can be cancelled');
    }

    const updatedOrder = await this.prisma.order.update({
      where: { id: orderId },
      data: {
        status: OrderStatus.CANCELLED,
        cancelledAt: new Date(),
      },
    });

    // Restore stock
    for (const item of order.items as any[]) {
      const offer = await this.prisma.offer.findUnique({
        where: { id: item.offerId },
      });

      if (offer && offer.values && typeof offer.values === 'object') {
        const offerValues = offer.values as any;
        if (offerValues.stock !== undefined) {
          await this.prisma.offer.update({
            where: { id: item.offerId },
            data: {
              values: {
                ...offerValues,
                stock: offerValues.stock + item.qty,
              },
            },
          });
        }
      }
    }

    return updatedOrder;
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
          merchant: true,
          payments: true,
          fulfillments: true,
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

  private calculateOfferPrice(offer: any, quantity: number): number {
    // Simplified pricing logic - would need proper implementation based on offer type
    if (offer.values && typeof offer.values === 'object') {
      const offerValues = offer.values as any;
      
      if (offerValues.price) {
        return offerValues.price;
      }
      
      if (offerValues.originalPrice && offerValues.discount) {
        return offerValues.originalPrice - offerValues.discount;
      }
    }
    
    // Default fallback
    return 10.0;
  }
}




