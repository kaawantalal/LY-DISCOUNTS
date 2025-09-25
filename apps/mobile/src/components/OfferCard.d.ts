import React from 'react';
import { Offer } from '../state/appStore';
interface OfferCardProps {
    offer: Offer;
    onPress?: (offer: Offer) => void;
    onSave?: (offer: Offer) => void;
    onShare?: (offer: Offer) => void;
    onAddToCart?: (offer: Offer) => void;
    style?: any;
}
export declare const OfferCard: React.FC<OfferCardProps>;
export {};
//# sourceMappingURL=OfferCard.d.ts.map