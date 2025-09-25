import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async getCart(userId: string) {
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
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
      },
    });

    if (!cart) {
      // Create empty cart if it doesn't exist
      return this.createCart(userId);
    }

    return {
      items: cart.items,
      total: cart.total,
      itemCount: cart.items.length,
    };
  }

  async addToCart(userId: string, offerId: string, variantId?: string, quantity: number = 1) {
    // Verify offer exists and is active
    const offer = await this.prisma.offer.findUnique({
      where: { id: offerId },
    });

    if (!offer || offer.status !== 'active') {
      throw new NotFoundException('Offer not found or inactive');
    }

    // Check stock for products
    if (offer.type === 'product' && offer.stock !== null) {
      if (offer.stock < quantity) {
        throw new BadRequestException('Insufficient stock');
      }
    }

    // Get or create cart
    let cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: { items: true },
    });

    if (!cart) {
      cart = await this.createCart(userId);
    }

    // Check if item already exists in cart
    const existingItem = cart.items.find(
      item => item.offerId === offerId && item.variantId === variantId
    );

    if (existingItem) {
      // Update quantity
      const newQuantity = existingItem.quantity + quantity;
      
      await this.prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: newQuantity },
      });
    } else {
      // Add new item
      await this.prisma.cartItem.create({
        data: {
          cartId: cart.id,
          offerId,
          variantId,
          quantity,
          price: offer.price,
        },
      });
    }

    // Recalculate cart total
    await this.recalculateCartTotal(cart.id);

    return this.getCart(userId);
  }

  async updateCartItem(userId: string, itemId: string, quantity: number) {
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: { items: true },
    });

    if (!cart) {
      throw new NotFoundException('Cart not found');
    }

    const item = cart.items.find(i => i.id === itemId);
    if (!item) {
      throw new NotFoundException('Cart item not found');
    }

    if (quantity <= 0) {
      return this.removeFromCart(userId, itemId);
    }

    // Check stock
    const offer = await this.prisma.offer.findUnique({
      where: { id: item.offerId },
    });

    if (offer?.type === 'product' && offer.stock !== null && offer.stock < quantity) {
      throw new BadRequestException('Insufficient stock');
    }

    await this.prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity },
    });

    await this.recalculateCartTotal(cart.id);

    return this.getCart(userId);
  }

  async removeFromCart(userId: string, itemId: string) {
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
    });

    if (!cart) {
      throw new NotFoundException('Cart not found');
    }

    await this.prisma.cartItem.delete({
      where: { id: itemId },
    });

    await this.recalculateCartTotal(cart.id);

    return this.getCart(userId);
  }

  async clearCart(userId: string) {
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
    });

    if (!cart) {
      throw new NotFoundException('Cart not found');
    }

    await this.prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    await this.recalculateCartTotal(cart.id);

    return this.getCart(userId);
  }

  private async createCart(userId: string) {
    const cart = await this.prisma.cart.create({
      data: {
        userId,
        total: 0,
      },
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
      },
    });

    return {
      items: cart.items,
      total: cart.total,
      itemCount: cart.items.length,
    };
  }

  private async recalculateCartTotal(cartId: string) {
    const items = await this.prisma.cartItem.findMany({
      where: { cartId },
    });

    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    await this.prisma.cart.update({
      where: { id: cartId },
      data: { total },
    });
  }
}




