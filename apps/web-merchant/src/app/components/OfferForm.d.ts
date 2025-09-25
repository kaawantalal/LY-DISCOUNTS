import React from 'react';
import { Offer } from '../page';
interface OfferFormProps {
    offer?: Offer | null;
    onSubmit: (data: Partial<Offer>) => void;
    onCancel: () => void;
}
export declare const OfferForm: React.FC<OfferFormProps>;
export {};
//# sourceMappingURL=OfferForm.d.ts.map