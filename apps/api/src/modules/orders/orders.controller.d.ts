import { OrdersService } from './orders.service';
import { CreateOrderDto, CancelOrderDto } from './dto/order.dto';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    createOrder(createOrderDto: CreateOrderDto, req: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        merchantId: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        fulfillment: import("@prisma/client/runtime/library").JsonValue;
        items: import("@prisma/client/runtime/library").JsonValue;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        tax: import("@prisma/client/runtime/library").Decimal;
        total: import("@prisma/client/runtime/library").Decimal;
        currency: string;
        paidAt: Date | null;
        cancelledAt: Date | null;
        userId: string;
    }>;
    getUserOrders(page: number | undefined, limit: number | undefined, req: any): Promise<{
        orders: ({
            merchant: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                status: import("@prisma/client").$Enums.MerchantStatus;
                slug: string;
                logoUrl: string | null;
            };
            payments: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                status: import("@prisma/client").$Enums.PaymentStatus;
                currency: string;
                orderId: string;
                provider: import("@prisma/client").$Enums.PaymentProvider;
                providerId: string;
                amount: import("@prisma/client/runtime/library").Decimal;
                metadata: import("@prisma/client/runtime/library").JsonValue | null;
                completedAt: Date | null;
                failedAt: Date | null;
            }[];
            fulfillments: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                status: import("@prisma/client").$Enums.FulfillmentStatus;
                orderId: string;
                provider: import("@prisma/client").$Enums.FulfillmentProvider;
                providerId: string | null;
                metadata: import("@prisma/client/runtime/library").JsonValue | null;
                trackingId: string | null;
                eta: Date | null;
                deliveredAt: Date | null;
            }[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            merchantId: string;
            status: import("@prisma/client").$Enums.OrderStatus;
            fulfillment: import("@prisma/client/runtime/library").JsonValue;
            items: import("@prisma/client/runtime/library").JsonValue;
            subtotal: import("@prisma/client/runtime/library").Decimal;
            tax: import("@prisma/client/runtime/library").Decimal;
            total: import("@prisma/client/runtime/library").Decimal;
            currency: string;
            paidAt: Date | null;
            cancelledAt: Date | null;
            userId: string;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    getOrder(id: string, req: any): Promise<{
        items: any;
        user: {
            phoneE164: string;
            id: string;
            email: string | null;
            locale: string;
            role: import("@prisma/client").$Enums.UserRole;
            deviceHash: string;
            createdAt: Date;
            updatedAt: Date;
        };
        merchant: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            status: import("@prisma/client").$Enums.MerchantStatus;
            slug: string;
            logoUrl: string | null;
        };
        payments: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("@prisma/client").$Enums.PaymentStatus;
            currency: string;
            orderId: string;
            provider: import("@prisma/client").$Enums.PaymentProvider;
            providerId: string;
            amount: import("@prisma/client/runtime/library").Decimal;
            metadata: import("@prisma/client/runtime/library").JsonValue | null;
            completedAt: Date | null;
            failedAt: Date | null;
        }[];
        fulfillments: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("@prisma/client").$Enums.FulfillmentStatus;
            orderId: string;
            provider: import("@prisma/client").$Enums.FulfillmentProvider;
            providerId: string | null;
            metadata: import("@prisma/client/runtime/library").JsonValue | null;
            trackingId: string | null;
            eta: Date | null;
            deliveredAt: Date | null;
        }[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
        merchantId: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        fulfillment: import("@prisma/client/runtime/library").JsonValue;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        tax: import("@prisma/client/runtime/library").Decimal;
        total: import("@prisma/client/runtime/library").Decimal;
        currency: string;
        paidAt: Date | null;
        cancelledAt: Date | null;
        userId: string;
    }>;
    cancelOrder(id: string, cancelOrderDto: CancelOrderDto, req: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        merchantId: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        fulfillment: import("@prisma/client/runtime/library").JsonValue;
        items: import("@prisma/client/runtime/library").JsonValue;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        tax: import("@prisma/client/runtime/library").Decimal;
        total: import("@prisma/client/runtime/library").Decimal;
        currency: string;
        paidAt: Date | null;
        cancelledAt: Date | null;
        userId: string;
    }>;
    getAllOrders(status?: string, page?: number, limit?: number): Promise<{
        orders: ({
            user: {
                phoneE164: string;
                id: string;
                email: string | null;
                locale: string;
                role: import("@prisma/client").$Enums.UserRole;
                deviceHash: string;
                createdAt: Date;
                updatedAt: Date;
            };
            merchant: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                status: import("@prisma/client").$Enums.MerchantStatus;
                slug: string;
                logoUrl: string | null;
            };
            payments: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                status: import("@prisma/client").$Enums.PaymentStatus;
                currency: string;
                orderId: string;
                provider: import("@prisma/client").$Enums.PaymentProvider;
                providerId: string;
                amount: import("@prisma/client/runtime/library").Decimal;
                metadata: import("@prisma/client/runtime/library").JsonValue | null;
                completedAt: Date | null;
                failedAt: Date | null;
            }[];
            fulfillments: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                status: import("@prisma/client").$Enums.FulfillmentStatus;
                orderId: string;
                provider: import("@prisma/client").$Enums.FulfillmentProvider;
                providerId: string | null;
                metadata: import("@prisma/client/runtime/library").JsonValue | null;
                trackingId: string | null;
                eta: Date | null;
                deliveredAt: Date | null;
            }[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            merchantId: string;
            status: import("@prisma/client").$Enums.OrderStatus;
            fulfillment: import("@prisma/client/runtime/library").JsonValue;
            items: import("@prisma/client/runtime/library").JsonValue;
            subtotal: import("@prisma/client/runtime/library").Decimal;
            tax: import("@prisma/client/runtime/library").Decimal;
            total: import("@prisma/client/runtime/library").Decimal;
            currency: string;
            paidAt: Date | null;
            cancelledAt: Date | null;
            userId: string;
        })[];
        total: number;
        page: any;
        limit: any;
        totalPages: number;
    }>;
}
//# sourceMappingURL=orders.controller.d.ts.map