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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CartService = class CartService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getCart(userId) {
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
    async addToCart(userId, offerId, variantId, quantity = 1) {
        // Verify offer exists and is active
        const offer = await this.prisma.offer.findUnique({
            where: { id: offerId },
        });
        if (!offer || offer.status !== 'active') {
            throw new common_1.NotFoundException('Offer not found or inactive');
        }
        // Check stock for products
        if (offer.type === 'product' && offer.stock !== null) {
            if (offer.stock < quantity) {
                throw new common_1.BadRequestException('Insufficient stock');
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
        const existingItem = cart.items.find(item => item.offerId === offerId && item.variantId === variantId);
        if (existingItem) {
            // Update quantity
            const newQuantity = existingItem.quantity + quantity;
            await this.prisma.cartItem.update({
                where: { id: existingItem.id },
                data: { quantity: newQuantity },
            });
        }
        else {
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
    async updateCartItem(userId, itemId, quantity) {
        const cart = await this.prisma.cart.findUnique({
            where: { userId },
            include: { items: true },
        });
        if (!cart) {
            throw new common_1.NotFoundException('Cart not found');
        }
        const item = cart.items.find(i => i.id === itemId);
        if (!item) {
            throw new common_1.NotFoundException('Cart item not found');
        }
        if (quantity <= 0) {
            return this.removeFromCart(userId, itemId);
        }
        // Check stock
        const offer = await this.prisma.offer.findUnique({
            where: { id: item.offerId },
        });
        if (offer?.type === 'product' && offer.stock !== null && offer.stock < quantity) {
            throw new common_1.BadRequestException('Insufficient stock');
        }
        await this.prisma.cartItem.update({
            where: { id: itemId },
            data: { quantity },
        });
        await this.recalculateCartTotal(cart.id);
        return this.getCart(userId);
    }
    async removeFromCart(userId, itemId) {
        const cart = await this.prisma.cart.findUnique({
            where: { userId },
        });
        if (!cart) {
            throw new common_1.NotFoundException('Cart not found');
        }
        await this.prisma.cartItem.delete({
            where: { id: itemId },
        });
        await this.recalculateCartTotal(cart.id);
        return this.getCart(userId);
    }
    async clearCart(userId) {
        const cart = await this.prisma.cart.findUnique({
            where: { userId },
        });
        if (!cart) {
            throw new common_1.NotFoundException('Cart not found');
        }
        await this.prisma.cartItem.deleteMany({
            where: { cartId: cart.id },
        });
        await this.recalculateCartTotal(cart.id);
        return this.getCart(userId);
    }
    async createCart(userId) {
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
    async recalculateCartTotal(cartId) {
        const items = await this.prisma.cartItem.findMany({
            where: { cartId },
        });
        const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        await this.prisma.cart.update({
            where: { id: cartId },
            data: { total },
        });
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CartService);
//# sourceMappingURL=cart.service.js.map