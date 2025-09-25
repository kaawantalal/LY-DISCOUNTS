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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let OrdersService = class OrdersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createOrder(userId, createOrderDto) {
        const { items, fulfillment } = createOrderDto;
        if (!items || items.length === 0) {
            throw new common_1.BadRequestException('Order must contain at least one item');
        }
        // Get offers and validate
        const offerIds = items.map(item => item.offerId);
        const offers = await this.prisma.offer.findMany({
            where: { id: { in: offerIds } },
            include: { merchant: true },
        });
        if (offers.length !== offerIds.length) {
            throw new common_1.BadRequestException('One or more offers not found');
        }
        // Validate stock and compute totals
        let subtotal = 0;
        const orderItems = [];
        for (const item of items) {
            const offer = offers.find(o => o.id === item.offerId);
            if (!offer) {
                throw new common_1.BadRequestException(`Offer ${item.offerId} not found`);
            }
            if (!offer.active) {
                throw new common_1.BadRequestException(`Offer ${offer.title} is not active`);
            }
            const now = new Date();
            if (now < offer.startsAt || now > offer.endsAt) {
                throw new common_1.BadRequestException(`Offer ${offer.title} is not available at this time`);
            }
            // Check stock if applicable
            if (offer.values && typeof offer.values === 'object') {
                const offerValues = offer.values;
                if (offerValues.stock !== undefined && offerValues.stock < item.qty) {
                    throw new common_1.BadRequestException(`Insufficient stock for ${offer.title}`);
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
                status: client_1.OrderStatus.PENDING,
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
                const offerValues = offer.values;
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
    async getOrder(orderId, userId) {
        const where = { id: orderId };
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
            throw new common_1.NotFoundException('Order not found');
        }
        // Get offer details for items
        const offerIds = order.items.map((item) => item.offerId);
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
        const enrichedItems = order.items.map((item) => {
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
    async getUserOrders(userId, page = 1, limit = 20) {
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
    async cancelOrder(orderId, userId, cancelOrderDto) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        if (order.userId !== userId) {
            throw new common_1.BadRequestException('You can only cancel your own orders');
        }
        if (order.status !== client_1.OrderStatus.PENDING) {
            throw new common_1.BadRequestException('Only pending orders can be cancelled');
        }
        const updatedOrder = await this.prisma.order.update({
            where: { id: orderId },
            data: {
                status: client_1.OrderStatus.CANCELLED,
                cancelledAt: new Date(),
            },
        });
        // Restore stock
        for (const item of order.items) {
            const offer = await this.prisma.offer.findUnique({
                where: { id: item.offerId },
            });
            if (offer && offer.values && typeof offer.values === 'object') {
                const offerValues = offer.values;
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
    async getAllOrders(filters = {}) {
        const { status, page = 1, limit = 20 } = filters;
        const where = {};
        if (status)
            where.status = status;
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
    calculateOfferPrice(offer, quantity) {
        // Simplified pricing logic - would need proper implementation based on offer type
        if (offer.values && typeof offer.values === 'object') {
            const offerValues = offer.values;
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
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map