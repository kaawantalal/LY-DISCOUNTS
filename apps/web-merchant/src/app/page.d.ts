import React from 'react';
export interface Offer {
    id: string;
    title: string;
    description: string;
    type: 'product' | 'service';
    price: number;
    originalPrice: number;
    category: string;
    images: string[];
    stock?: number;
    status: 'draft' | 'pending' | 'approved' | 'rejected';
    createdAt: string;
    updatedAt: string;
}
export default function MerchantPortal(): React.JSX.Element;
//# sourceMappingURL=page.d.ts.map