import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

// Components
import { OfferCard } from '../../components/OfferCard';
import { CategoryChip } from '../../components/CategoryChip';
import { FilterChip } from '../../components/FilterChip';
import { Empty } from '../../components/Empty';
import { ListSkeleton } from '../../components/Skeletons';

// State and Utils
import { useOffers, useAppActions, useFilters } from '../../state/appStore';
import { colors, spacing, typography, radius } from '../../theme/tokens';
import { useRTL } from '../../utils/rtl';
import { track, EVENTS } from '../../analytics/track';
import { mockCategories, mockOffers } from '../../api/client';

export const SearchScreen: React.FC = () => {
  const navigation = useNavigation();
  const { isRTL, rtlStyle } = useRTL();
  
  const offers = useOffers();
  const filters = useFilters();
  const { setFilters, clearFilters } = useAppActions();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filteredOffers, setFilteredOffers] = useState(mockOffers);

  useEffect(() => {
    track(EVENTS.SCREEN_VIEW, { screen: 'Search' });
  }, []);

  useEffect(() => {
    // Filter offers based on search query and filters
    let filtered = mockOffers;
    
    if (searchQuery) {
      filtered = filtered.filter(offer =>
        offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        offer.merchant?.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (filters.category) {
      filtered = filtered.filter(offer => offer.category === filters.category);
    }
    
    if (filters.minDiscount) {
      filtered = filtered.filter(offer => offer.discountPercent >= filters.minDiscount!);
    }
    
    setFilteredOffers(filtered);
  }, [searchQuery, filters]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    track(EVENTS.SEARCH_QUERY, { query });
  };

  const handleCategoryFilter = (categoryId: string) => {
    const newCategory = filters.category === categoryId ? undefined : categoryId;
    setFilters({ category: newCategory });
    track(EVENTS.SEARCH_FILTER, { category: newCategory });
  };

  const handleMinDiscountFilter = (discount: number) => {
    const newDiscount = filters.minDiscount === discount ? undefined : discount;
    setFilters({ minDiscount: newDiscount });
    track(EVENTS.SEARCH_FILTER, { minDiscount: newDiscount });
  };

  const handleClearFilters = () => {
    clearFilters();
    setSearchQuery('');
    track(EVENTS.SEARCH_FILTER, { action: 'clear' });
  };

  const handleOfferPress = (offer: any) => {
    navigation.navigate('OfferDetail' as any, { offerId: offer.id });
  };

  const renderHeader = () => (
    <View style={[styles.header, rtlStyle(styles.header)]}>
      <View style={styles.searchContainer}>
        <Icon name="magnify" size={20} color={colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search offers..."
          placeholderTextColor={colors.textMuted}
          value={searchQuery}
          onChangeText={handleSearch}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Icon name="close" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>
      
      <TouchableOpacity
        style={styles.filterButton}
        onPress={() => setShowFilters(true)}
        activeOpacity={0.7}
      >
        <Icon name="tune" size={24} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );

  const renderFilters = () => (
    <View style={styles.filtersContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {mockCategories.map((category) => (
          <CategoryChip
            key={category.id}
            category={category}
            selected={filters.category === category.id}
            onPress={() => handleCategoryFilter(category.id)}
          />
        ))}
      </ScrollView>
    </View>
  );

  const renderResults = () => {
    if (offers.loading) {
      return <ListSkeleton count={5} />;
    }

    if (filteredOffers.length === 0) {
      return (
        <Empty
          title="No results found"
          subtitle="Try adjusting your search or filters"
          icon="magnify"
        />
      );
    }

    return (
      <ScrollView style={styles.results} showsVerticalScrollIndicator={false}>
        {filteredOffers.map((offer) => (
          <OfferCard
            key={offer.id}
            offer={offer}
            onPress={handleOfferPress}
            style={styles.offerCard}
          />
        ))}
      </ScrollView>
    );
  };

  const renderFiltersModal = () => (
    <Modal
      visible={showFilters}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Filters</Text>
          <TouchableOpacity onPress={() => setShowFilters(false)}>
            <Icon name="close" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
        
        <ScrollView style={styles.modalContent}>
          {/* Category Filter */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Category</Text>
            <View style={styles.filterOptions}>
              {mockCategories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.filterOption,
                    filters.category === category.id && styles.selectedFilterOption,
                  ]}
                  onPress={() => handleCategoryFilter(category.id)}
                >
                  <Text
                    style={[
                      styles.filterOptionText,
                      filters.category === category.id && styles.selectedFilterOptionText,
                    ]}
                  >
                    {category.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Min Discount Filter */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Minimum Discount</Text>
            <View style={styles.filterOptions}>
              {[10, 20, 30, 50].map((discount) => (
                <TouchableOpacity
                  key={discount}
                  style={[
                    styles.filterOption,
                    filters.minDiscount === discount && styles.selectedFilterOption,
                  ]}
                  onPress={() => handleMinDiscountFilter(discount)}
                >
                  <Text
                    style={[
                      styles.filterOptionText,
                      filters.minDiscount === discount && styles.selectedFilterOptionText,
                    ]}
                  >
                    {discount}%+
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
        
        <View style={styles.modalFooter}>
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearFilters}
          >
            <Text style={styles.clearButtonText}>Clear All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.applyButton}
            onPress={() => setShowFilters(false)}
          >
            <Text style={styles.applyButtonText}>Apply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      {renderHeader()}
      <FilterChip />
      {renderFilters()}
      {renderResults()}
      {renderFiltersModal()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginRight: spacing.md,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.sm,
  },
  filterButton: {
    padding: spacing.sm,
  },
  filtersContainer: {
    backgroundColor: colors.white,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  results: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  offerCard: {
    marginBottom: spacing.md,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalTitle: {
    ...typography.h2,
    color: colors.text,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  filterSection: {
    marginBottom: spacing.lg,
  },
  filterSectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  filterOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  filterOption: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.bgLight,
    borderRadius: radius,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectedFilterOption: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterOptionText: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: '500',
  },
  selectedFilterOptionText: {
    color: colors.white,
  },
  modalFooter: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  clearButton: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  clearButtonText: {
    ...typography.body,
    color: colors.textMuted,
    fontWeight: '600',
  },
  applyButton: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radius,
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  applyButtonText: {
    ...typography.body,
    color: colors.white,
    fontWeight: 'bold',
  },
});
