import { PrismaService } from '../prisma/prisma.service';
export declare class CartService {
    private prisma;
    constructor(prisma: PrismaService);
    getCart(userId: string): Promise<{
        items: any;
        total: any;
        itemCount: any;
    }>;
    addToCart(userId: string, offerId: string, variantId?: string, quantity?: number): Promise<{
        items: any;
        total: any;
        itemCount: any;
    }>;
    updateCartItem(userId: string, itemId: string, quantity: number): Promise<{
        items: any;
        total: any;
        itemCount: any;
    }>;
    removeFromCart(userId: string, itemId: string): Promise<{
        items: any;
        total: any;
        itemCount: any;
    }>;
    clearCart(userId: string): Promise<{
        items: any;
        total: any;
        itemCount: any;
    }>;
    private createCart;
    private recalculateCartTotal;
}
//# sourceMappingURL=cart.service.d.ts.map