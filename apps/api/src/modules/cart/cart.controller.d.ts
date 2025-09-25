import { CartService } from './cart.service';
import { AddToCartDto, UpdateCartItemDto } from './dto/cart.dto';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    getCart(req: any): Promise<{
        items: any;
        total: any;
        itemCount: any;
    }>;
    addToCart(addToCartDto: AddToCartDto, req: any): Promise<{
        items: any;
        total: any;
        itemCount: any;
    }>;
    updateCartItem(itemId: string, updateCartItemDto: UpdateCartItemDto, req: any): Promise<{
        items: any;
        total: any;
        itemCount: any;
    }>;
    removeFromCart(itemId: string, req: any): Promise<{
        items: any;
        total: any;
        itemCount: any;
    }>;
    clearCart(req: any): Promise<{
        items: any;
        total: any;
        itemCount: any;
    }>;
}
//# sourceMappingURL=cart.controller.d.ts.map