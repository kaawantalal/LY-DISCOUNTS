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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FulfillmentService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const axios_1 = __importDefault(require("axios"));
let FulfillmentService = class FulfillmentService {
    prisma;
    prestoApiKey;
    prestoBaseUrl;
    constructor(prisma) {
        this.prisma = prisma;
        this.prestoApiKey = process.env.PRESTO_API_KEY;
        this.prestoBaseUrl = process.env.PRESTO_BASE_URL;
    }
    async createFulfillment(createFulfillmentDto) {
        const { orderId, provider = client_1.FulfillmentProvider.PRESTO, metadata } = createFulfillmentDto;
        // Get order details
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: {
                user: true,
                merchant: true,
            },
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        if (order.status !== client_1.OrderStatus.PAID) {
            throw new common_1.BadRequestException('Order must be paid before fulfillment');
        }
        // Check if fulfillment already exists
        const existingFulfillment = await this.prisma.fulfillment.findFirst({
            where: { orderId },
        });
        if (existingFulfillment) {
            throw new common_1.BadRequestException('Fulfillment already exists for this order');
        }
        let providerId = null;
        let trackingId = null;
        let eta = null;
        if (provider === client_1.FulfillmentProvider.PRESTO) {
            const prestoResponse = await this.createPrestoJob(order, metadata);
            providerId = prestoResponse.jobId;
            trackingId = prestoResponse.trackingId;
            eta = prestoResponse.eta;
        }
        // Create fulfillment record
        const fulfillment = await this.prisma.fulfillment.create({
            data: {
                orderId: order.id,
                provider,
                providerId,
                status: client_1.FulfillmentStatus.PENDING,
                trackingId,
                eta,
                metadata: {
                    ...metadata,
                    orderData: {
                        id: order.id,
                        total: order.total,
                        currency: order.currency,
                        fulfillment: order.fulfillment,
                    },
                },
            },
        });
        // Update order status
        await this.prisma.order.update({
            where: { id: orderId },
            data: {
                status: client_1.OrderStatus.PREPARING,
            },
        });
        return {
            fulfillmentId: fulfillment.id,
            trackingId: fulfillment.trackingId,
            eta: fulfillment.eta,
            status: fulfillment.status,
        };
    }
    async handleWebhook(payload, signature) {
        const webhookSecret = process.env.PRESTO_WEBHOOK_SECRET;
        // Verify webhook signature (implement based on Presto's signature verification)
        if (!this.verifyPrestoSignature(payload, signature, webhookSecret)) {
            throw new common_1.BadRequestException('Webhook signature verification failed');
        }
        const { jobId, status, trackingId, eta } = payload;
        const fulfillment = await this.prisma.fulfillment.findFirst({
            where: { providerId: jobId },
            include: { order: true },
        });
        if (!fulfillment) {
            console.error(`Fulfillment not found for Presto job: ${jobId}`);
            return { received: true };
        }
        // Map Presto status to our status
        const mappedStatus = this.mapPrestoStatus(status);
        // Update fulfillment
        await this.prisma.fulfillment.update({
            where: { id: fulfillment.id },
            data: {
                status: mappedStatus,
                trackingId: trackingId || fulfillment.trackingId,
                eta: eta ? new Date(eta) : fulfillment.eta,
                metadata: {
                    ...fulfillment.metadata,
                    prestoWebhook: payload,
                },
            },
        });
        // Update order status based on fulfillment status
        const orderStatus = this.mapFulfillmentToOrderStatus(mappedStatus);
        if (orderStatus) {
            await this.prisma.order.update({
                where: { id: fulfillment.orderId },
                data: { status: orderStatus },
            });
        }
        return { received: true };
    }
    async getTracking(orderId) {
        const fulfillment = await this.prisma.fulfillment.findFirst({
            where: { orderId },
            include: { order: true },
        });
        if (!fulfillment) {
            throw new common_1.NotFoundException('Fulfillment not found for this order');
        }
        // If using Presto, get real-time tracking
        if (fulfillment.provider === client_1.FulfillmentProvider.PRESTO && fulfillment.providerId) {
            try {
                const trackingData = await this.getPrestoTracking(fulfillment.providerId);
                return {
                    orderId,
                    trackingId: fulfillment.trackingId,
                    status: fulfillment.status,
                    eta: fulfillment.eta,
                    currentLocation: trackingData.currentLocation,
                    estimatedDelivery: trackingData.estimatedDelivery,
                    updates: trackingData.updates,
                };
            }
            catch (error) {
                console.error('Failed to fetch Presto tracking:', error);
            }
        }
        return {
            orderId,
            trackingId: fulfillment.trackingId,
            status: fulfillment.status,
            eta: fulfillment.eta,
        };
    }
    async updateFulfillmentStatus(fulfillmentId, updateFulfillmentStatusDto) {
        const { status, trackingId, eta, metadata } = updateFulfillmentStatusDto;
        const fulfillment = await this.prisma.fulfillment.findUnique({
            where: { id: fulfillmentId },
            include: { order: true },
        });
        if (!fulfillment) {
            throw new common_1.NotFoundException('Fulfillment not found');
        }
        // Update fulfillment
        const updatedFulfillment = await this.prisma.fulfillment.update({
            where: { id: fulfillmentId },
            data: {
                status,
                trackingId: trackingId || fulfillment.trackingId,
                eta: eta ? new Date(eta) : fulfillment.eta,
                metadata: {
                    ...fulfillment.metadata,
                    ...metadata,
                },
            },
        });
        // Update order status
        const orderStatus = this.mapFulfillmentToOrderStatus(status);
        if (orderStatus) {
            await this.prisma.order.update({
                where: { id: fulfillment.orderId },
                data: { status: orderStatus },
            });
        }
        return updatedFulfillment;
    }
    async createPrestoJob(order, metadata) {
        try {
            const response = await axios_1.default.post(`${this.prestoBaseUrl}/jobs`, {
                orderId: order.id,
                customer: {
                    name: order.user.phoneE164,
                    phone: order.user.phoneE164,
                },
                pickup: {
                    address: order.fulfillment.pickupAddress || 'Merchant Location',
                    coordinates: order.fulfillment.pickupCoordinates,
                },
                delivery: {
                    address: order.fulfillment.deliveryAddress,
                    coordinates: order.fulfillment.deliveryCoordinates,
                },
                items: order.items,
                total: order.total.toNumber(),
                currency: order.currency,
                metadata,
            }, {
                headers: {
                    'Authorization': `Bearer ${this.prestoApiKey}`,
                    'Content-Type': 'application/json',
                },
            });
            return {
                jobId: response.data.id,
                trackingId: response.data.trackingId,
                eta: response.data.estimatedDelivery ? new Date(response.data.estimatedDelivery) : null,
            };
        }
        catch (error) {
            console.error('Failed to create Presto job:', error);
            throw new common_1.BadRequestException('Failed to create delivery job');
        }
    }
    async getPrestoTracking(jobId) {
        try {
            const response = await axios_1.default.get(`${this.prestoBaseUrl}/jobs/${jobId}/tracking`, {
                headers: {
                    'Authorization': `Bearer ${this.prestoApiKey}`,
                },
            });
            return response.data;
        }
        catch (error) {
            console.error('Failed to fetch Presto tracking:', error);
            throw new common_1.BadRequestException('Failed to fetch tracking information');
        }
    }
    verifyPrestoSignature(payload, signature, secret) {
        // Implement Presto signature verification
        // This is a placeholder - implement based on Presto's webhook signature verification
        return true;
    }
    mapPrestoStatus(prestoStatus) {
        const statusMap = {
            'pending': client_1.FulfillmentStatus.PENDING,
            'accepted': client_1.FulfillmentStatus.ACCEPTED,
            'picked_up': client_1.FulfillmentStatus.OUT_FOR_DELIVERY,
            'in_transit': client_1.FulfillmentStatus.OUT_FOR_DELIVERY,
            'delivered': client_1.FulfillmentStatus.DELIVERED,
            'failed': client_1.FulfillmentStatus.FAILED,
            'cancelled': client_1.FulfillmentStatus.CANCELLED,
        };
        return statusMap[prestoStatus] || client_1.FulfillmentStatus.PENDING;
    }
    mapFulfillmentToOrderStatus(fulfillmentStatus) {
        const statusMap = {
            [client_1.FulfillmentStatus.PENDING]: null,
            [client_1.FulfillmentStatus.ACCEPTED]: client_1.OrderStatus.PREPARING,
            [client_1.FulfillmentStatus.PREPARING]: client_1.OrderStatus.PREPARING,
            [client_1.FulfillmentStatus.OUT_FOR_DELIVERY]: client_1.OrderStatus.OUT_FOR_DELIVERY,
            [client_1.FulfillmentStatus.DELIVERED]: client_1.OrderStatus.DELIVERED,
            [client_1.FulfillmentStatus.FAILED]: null,
            [client_1.FulfillmentStatus.CANCELLED]: client_1.OrderStatus.CANCELLED,
        };
        return statusMap[fulfillmentStatus];
    }
};
exports.FulfillmentService = FulfillmentService;
exports.FulfillmentService = FulfillmentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], FulfillmentService);
//# sourceMappingURL=fulfillment.service.js.map