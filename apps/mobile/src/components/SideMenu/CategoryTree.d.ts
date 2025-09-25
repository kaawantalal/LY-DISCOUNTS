import React from 'react';
import { CategoryNode, CategorySelection } from '../../state/appStore';
interface CategoryTreeProps {
    title: string;
    kind: 'products' | 'services';
    nodeIds: string[];
    taxonomy: Record<string, CategoryNode>;
    selection: CategorySelection;
    onKindChange: (kind: 'products' | 'services') => void;
    onCategorySelect: (id: string, title: string, level: 'category' | 'subcategory') => void;
}
export declare const CategoryTree: React.FC<CategoryTreeProps>;
export {};
//# sourceMappingURL=CategoryTree.d.ts.map