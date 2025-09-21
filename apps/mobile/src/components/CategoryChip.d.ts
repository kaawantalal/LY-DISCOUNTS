import React from 'react';
interface CategoryChipProps {
    category: {
        id: string;
        name: string;
        icon: string;
    };
    selected?: boolean;
    onPress?: () => void;
    style?: any;
}
export declare const CategoryChip: React.FC<CategoryChipProps>;
export {};
//# sourceMappingURL=CategoryChip.d.ts.map