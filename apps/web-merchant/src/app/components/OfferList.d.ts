import React from 'react';
import { Offer } from '../page';
interface OfferListProps {
    offers: Offer[];
    onEdit: (offer: Offer) => void;
    onDelete: (id: string) => void;
    onNewOffer: () => void;
}
export declare const OfferList: React.FC<OfferListProps>;
export {};
//# sourceMappingURL=OfferList.d.ts.map