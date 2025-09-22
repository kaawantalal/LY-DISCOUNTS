# Side Menu Implementation

This document describes the implementation of the side menu with B2C/B2B category trees as requested.

## Changes Made

### 1. Navigation Refactor
- **File**: `apps/mobile/src/navigation/RootNavigator.tsx`
- **Changes**: 
  - Added `@react-navigation/drawer` dependency
  - Converted from Stack + Tabs to Drawer + Tabs layout
  - Added `AppTabsNavigator` with drawer configuration
  - RTL support: drawer opens from right in Arabic

### 2. State Management
- **File**: `apps/mobile/src/state/appStore.ts`
- **Changes**:
  - Added `CategoryNode` and `CategorySelection` types
  - Extended store with `taxonomy`, `roots`, and `selection` state
  - Added category actions: `setRoot`, `setKind`, `selectCategory`, `clearSelection`
  - Added comprehensive taxonomy data for B2C and B2B categories
  - Added selectors: `useTaxonomy`, `useRoots`, `useSelection`

### 3. Side Menu Components
- **File**: `apps/mobile/src/components/SideMenu/SideMenu.tsx`
- **Features**:
  - Brand logo and B2C/B2B toggle
  - Two accordion sections: Products and Services
  - Footer with Clear filters, Settings, Language buttons
  - RTL support with proper layout mirroring

- **File**: `apps/mobile/src/components/SideMenu/CategoryTree.tsx`
- **Features**:
  - Expandable accordion for Products/Services
  - Hierarchical category tree with animations
  - Category and subcategory selection
  - Visual feedback for selected items
  - Smooth expand/collapse animations

### 4. Home Screen Updates
- **File**: `apps/mobile/src/screens/Home/HomeScreen.tsx`
- **Changes**:
  - Added drawer menu button in header
  - Removed top category chips
  - Added dynamic section titles based on selection
  - Shows filtered sections when category is selected
  - Default sections when no selection

### 5. Filter Integration
- **File**: `apps/mobile/src/components/FilterChip.tsx`
- **Features**:
  - Shows current filter path (e.g., "B2B › Services › Marketing")
  - Clear filter functionality
  - RTL support

- **Files**: `apps/mobile/src/screens/Search/SearchScreen.tsx`, `apps/mobile/src/screens/Map/MapScreen.tsx`
- **Changes**: Added FilterChip component to show current selection

### 6. Analytics & RTL
- **File**: `apps/mobile/src/analytics/track.ts`
- **Added Events**:
  - `CATEGORY_ROOT_CHANGE`: B2C/B2B toggle
  - `CATEGORY_KIND_CHANGE`: Products/Services selection
  - `CATEGORY_SELECT`: Category/subcategory selection
  - `CATEGORY_CLEAR`: Clear filters

- **File**: `apps/mobile/src/utils/rtl.ts`
- **Changes**: Enhanced RTL support for drawer and menu icons

## Usage

### Opening the Drawer
- Tap the menu icon in the Home header
- Swipe from screen edge (left in LTR, right in RTL)

### Category Selection
1. Toggle between B2C and B2B
2. Expand Products or Services accordion
3. Select categories and subcategories
4. Drawer closes automatically on selection

### Filter Management
- Current selection shown in FilterChip on Search/Map screens
- Clear filters using the X button or "Clear filters" in drawer footer

## RTL Support
- Drawer opens from right side in Arabic
- All layouts and icons properly mirrored
- Text alignment and spacing adjusted for RTL

## Data Structure

### Taxonomy Example
```typescript
{
  b2c_products: { 
    id: 'b2c_products', 
    title: 'Products', 
    type: 'group', 
    kind: 'products', 
    children: ['b2c_food', 'b2c_fashion'] 
  },
  b2c_food: { 
    id: 'b2c_food', 
    title: 'Food & Grocery', 
    type: 'category', 
    kind: 'products', 
    parentId: 'b2c_products',
    children: ['b2c_food_pizza', 'b2c_food_healthy'] 
  },
  // ... more categories
}
```

### Selection State
```typescript
{
  root: 'B2C' | 'B2B',
  kind: 'products' | 'services' | null,
  categoryId?: string
}
```

## Future Enhancements
- API integration for dynamic taxonomy
- Deep linking support for category URLs
- Search within categories
- Category-based offer filtering
- Offline taxonomy caching
