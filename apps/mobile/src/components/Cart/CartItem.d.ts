import React from 'react';
import { CartItem as CartItemType } from '../../state/appStore';
interface CartItemProps {
    item: CartItemType;
    onQuantityChange: (itemId: string, quantity: number) => void;
    onRemove: (itemId: string) => void;
}
export declare const CartItem: React.FC<CartItemProps>;
export {};
//# sourceMappingURL=CartItem.d.ts.map