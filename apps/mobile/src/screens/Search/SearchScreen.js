"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchScreen = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const native_1 = require("@react-navigation/native");
// Components
const OfferCard_1 = require("../../components/OfferCard");
const CategoryChip_1 = require("../../components/CategoryChip");
const FilterChip_1 = require("../../components/FilterChip");
const Empty_1 = require("../../components/Empty");
const Skeletons_1 = require("../../components/Skeletons");
// State and Utils
const appStore_1 = require("../../state/appStore");
const tokens_1 = require("../../theme/tokens");
const rtl_1 = require("../../utils/rtl");
const track_1 = require("../../analytics/track");
const client_1 = require("../../api/client");
const SearchScreen = () => {
    const navigation = (0, native_1.useNavigation)();
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const offers = (0, appStore_1.useOffers)();
    const filters = (0, appStore_1.useFilters)();
    const { setFilters, clearFilters } = (0, appStore_1.useAppActions)();
    const [searchQuery, setSearchQuery] = (0, react_1.useState)('');
    const [showFilters, setShowFilters] = (0, react_1.useState)(false);
    const [filteredOffers, setFilteredOffers] = (0, react_1.useState)(client_1.mockOffers);
    (0, react_1.useEffect)(() => {
        (0, track_1.track)(track_1.EVENTS.SCREEN_VIEW, { screen: 'Search' });
    }, []);
    (0, react_1.useEffect)(() => {
        // Filter offers based on search query and filters
        let filtered = client_1.mockOffers;
        if (searchQuery) {
            filtered = filtered.filter(offer => offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                offer.merchant?.name.toLowerCase().includes(searchQuery.toLowerCase()));
        }
        if (filters.category) {
            filtered = filtered.filter(offer => offer.category === filters.category);
        }
        if (filters.minDiscount) {
            filtered = filtered.filter(offer => offer.discountPercent >= filters.minDiscount);
        }
        setFilteredOffers(filtered);
    }, [searchQuery, filters]);
    const handleSearch = (query) => {
        setSearchQuery(query);
        (0, track_1.track)(track_1.EVENTS.SEARCH_QUERY, { query });
    };
    const handleCategoryFilter = (categoryId) => {
        const newCategory = filters.category === categoryId ? undefined : categoryId;
        setFilters({ category: newCategory });
        (0, track_1.track)(track_1.EVENTS.SEARCH_FILTER, { category: newCategory });
    };
    const handleMinDiscountFilter = (discount) => {
        const newDiscount = filters.minDiscount === discount ? undefined : discount;
        setFilters({ minDiscount: newDiscount });
        (0, track_1.track)(track_1.EVENTS.SEARCH_FILTER, { minDiscount: newDiscount });
    };
    const handleClearFilters = () => {
        clearFilters();
        setSearchQuery('');
        (0, track_1.track)(track_1.EVENTS.SEARCH_FILTER, { action: 'clear' });
    };
    const handleOfferPress = (offer) => {
        navigation.navigate('OfferDetail', { offerId: offer.id });
    };
    const renderHeader = () => (<react_native_1.View style={[styles.header, rtlStyle(styles.header)]}>
      <react_native_1.View style={styles.searchContainer}>
        <MaterialCommunityIcons_1.default name="magnify" size={20} color={tokens_1.colors.textMuted}/>
        <react_native_1.TextInput style={styles.searchInput} placeholder="Search offers..." placeholderTextColor={tokens_1.colors.textMuted} value={searchQuery} onChangeText={handleSearch}/>
        {searchQuery.length > 0 && (<react_native_1.TouchableOpacity onPress={() => setSearchQuery('')}>
            <MaterialCommunityIcons_1.default name="close" size={20} color={tokens_1.colors.textMuted}/>
          </react_native_1.TouchableOpacity>)}
      </react_native_1.View>
      
      <react_native_1.TouchableOpacity style={styles.filterButton} onPress={() => setShowFilters(true)} activeOpacity={0.7}>
        <MaterialCommunityIcons_1.default name="tune" size={24} color={tokens_1.colors.primary}/>
      </react_native_1.TouchableOpacity>
    </react_native_1.View>);
    const renderFilters = () => (<react_native_1.View style={styles.filtersContainer}>
      <react_native_1.ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {client_1.mockCategories.map((category) => (<CategoryChip_1.CategoryChip key={category.id} category={category} selected={filters.category === category.id} onPress={() => handleCategoryFilter(category.id)}/>))}
      </react_native_1.ScrollView>
    </react_native_1.View>);
    const renderResults = () => {
        if (offers.loading) {
            return <Skeletons_1.ListSkeleton count={5}/>;
        }
        if (filteredOffers.length === 0) {
            return (<Empty_1.Empty title="No results found" subtitle="Try adjusting your search or filters" icon="magnify"/>);
        }
        return (<react_native_1.ScrollView style={styles.results} showsVerticalScrollIndicator={false}>
        {filteredOffers.map((offer) => (<OfferCard_1.OfferCard key={offer.id} offer={offer} onPress={handleOfferPress} style={styles.offerCard}/>))}
      </react_native_1.ScrollView>);
    };
    const renderFiltersModal = () => (<react_native_1.Modal visible={showFilters} animationType="slide" presentationStyle="pageSheet">
      <react_native_1.View style={styles.modalContainer}>
        <react_native_1.View style={styles.modalHeader}>
          <react_native_1.Text style={styles.modalTitle}>Filters</react_native_1.Text>
          <react_native_1.TouchableOpacity onPress={() => setShowFilters(false)}>
            <MaterialCommunityIcons_1.default name="close" size={24} color={tokens_1.colors.text}/>
          </react_native_1.TouchableOpacity>
        </react_native_1.View>
        
        <react_native_1.ScrollView style={styles.modalContent}>
          {/* Category Filter */}
          <react_native_1.View style={styles.filterSection}>
            <react_native_1.Text style={styles.filterSectionTitle}>Category</react_native_1.Text>
            <react_native_1.View style={styles.filterOptions}>
              {client_1.mockCategories.map((category) => (<react_native_1.TouchableOpacity key={category.id} style={[
                styles.filterOption,
                filters.category === category.id && styles.selectedFilterOption,
            ]} onPress={() => handleCategoryFilter(category.id)}>
                  <react_native_1.Text style={[
                styles.filterOptionText,
                filters.category === category.id && styles.selectedFilterOptionText,
            ]}>
                    {category.name}
                  </react_native_1.Text>
                </react_native_1.TouchableOpacity>))}
            </react_native_1.View>
          </react_native_1.View>

          {/* Min Discount Filter */}
          <react_native_1.View style={styles.filterSection}>
            <react_native_1.Text style={styles.filterSectionTitle}>Minimum Discount</react_native_1.Text>
            <react_native_1.View style={styles.filterOptions}>
              {[10, 20, 30, 50].map((discount) => (<react_native_1.TouchableOpacity key={discount} style={[
                styles.filterOption,
                filters.minDiscount === discount && styles.selectedFilterOption,
            ]} onPress={() => handleMinDiscountFilter(discount)}>
                  <react_native_1.Text style={[
                styles.filterOptionText,
                filters.minDiscount === discount && styles.selectedFilterOptionText,
            ]}>
                    {discount}%+
                  </react_native_1.Text>
                </react_native_1.TouchableOpacity>))}
            </react_native_1.View>
          </react_native_1.View>
        </react_native_1.ScrollView>
        
        <react_native_1.View style={styles.modalFooter}>
          <react_native_1.TouchableOpacity style={styles.clearButton} onPress={handleClearFilters}>
            <react_native_1.Text style={styles.clearButtonText}>Clear All</react_native_1.Text>
          </react_native_1.TouchableOpacity>
          <react_native_1.TouchableOpacity style={styles.applyButton} onPress={() => setShowFilters(false)}>
            <react_native_1.Text style={styles.applyButtonText}>Apply</react_native_1.Text>
          </react_native_1.TouchableOpacity>
        </react_native_1.View>
      </react_native_1.View>
    </react_native_1.Modal>);
    return (<react_native_1.View style={styles.container}>
      {renderHeader()}
      <FilterChip_1.FilterChip />
      {renderFilters()}
      {renderResults()}
      {renderFiltersModal()}
    </react_native_1.View>);
};
exports.SearchScreen = SearchScreen;
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: tokens_1.colors.bgLight,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: tokens_1.spacing.md,
        paddingVertical: tokens_1.spacing.md,
        backgroundColor: tokens_1.colors.white,
        borderBottomWidth: 1,
        borderBottomColor: tokens_1.colors.border,
    },
    searchContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.bgLight,
        paddingHorizontal: tokens_1.spacing.md,
        paddingVertical: tokens_1.spacing.sm,
        borderRadius: 20,
        marginRight: tokens_1.spacing.md,
    },
    searchInput: {
        flex: 1,
        ...tokens_1.typography.body,
        color: tokens_1.colors.text,
        marginLeft: tokens_1.spacing.sm,
    },
    filterButton: {
        padding: tokens_1.spacing.sm,
    },
    filtersContainer: {
        backgroundColor: tokens_1.colors.white,
        paddingVertical: tokens_1.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: tokens_1.colors.border,
    },
    results: {
        flex: 1,
        paddingHorizontal: tokens_1.spacing.md,
    },
    offerCard: {
        marginBottom: tokens_1.spacing.md,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: tokens_1.colors.white,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: tokens_1.spacing.lg,
        paddingVertical: tokens_1.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: tokens_1.colors.border,
    },
    modalTitle: {
        ...tokens_1.typography.h2,
        color: tokens_1.colors.text,
    },
    modalContent: {
        flex: 1,
        paddingHorizontal: tokens_1.spacing.lg,
    },
    filterSection: {
        marginBottom: tokens_1.spacing.lg,
    },
    filterSectionTitle: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.text,
        marginBottom: tokens_1.spacing.md,
    },
    filterOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    filterOption: {
        paddingHorizontal: tokens_1.spacing.md,
        paddingVertical: tokens_1.spacing.sm,
        backgroundColor: tokens_1.colors.bgLight,
        borderRadius: tokens_1.radius,
        marginRight: tokens_1.spacing.sm,
        marginBottom: tokens_1.spacing.sm,
        borderWidth: 1,
        borderColor: tokens_1.colors.border,
    },
    selectedFilterOption: {
        backgroundColor: tokens_1.colors.primary,
        borderColor: tokens_1.colors.primary,
    },
    filterOptionText: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
        fontWeight: '500',
    },
    selectedFilterOptionText: {
        color: tokens_1.colors.white,
    },
    modalFooter: {
        flexDirection: 'row',
        paddingHorizontal: tokens_1.spacing.lg,
        paddingVertical: tokens_1.spacing.md,
        borderTopWidth: 1,
        borderTopColor: tokens_1.colors.border,
    },
    clearButton: {
        flex: 1,
        paddingVertical: tokens_1.spacing.md,
        alignItems: 'center',
        marginRight: tokens_1.spacing.sm,
    },
    clearButtonText: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
        fontWeight: '600',
    },
    applyButton: {
        flex: 1,
        backgroundColor: tokens_1.colors.primary,
        paddingVertical: tokens_1.spacing.md,
        borderRadius: tokens_1.radius,
        alignItems: 'center',
        marginLeft: tokens_1.spacing.sm,
    },
    applyButtonText: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.white,
        fontWeight: 'bold',
    },
});
//# sourceMappingURL=SearchScreen.js.map