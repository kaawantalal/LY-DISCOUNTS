import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  Animated,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// Components
import { OfferCard } from '../../components/OfferCard';
import { CategoryChip } from '../../components/CategoryChip';
import { CartIcon } from '../../components/Cart/CartIcon';
import { Empty } from '../../components/Empty';
import { ErrorView } from '../../components/ErrorView';
import { ListSkeleton, CategorySkeleton } from '../../components/Skeletons';

// State and Utils
import { useOffers, useAppActions, useUser, useSelection, useTaxonomy } from '../../state/appStore';
import { colors, spacing, typography } from '../../theme/tokens';
import { useRTL } from '../../utils/rtl';
import { track, EVENTS } from '../../analytics/track';

// Types
import { HomeStackParamList } from '../../navigation/RootNavigator';

type HomeScreenNavigationProp = NativeStackNavigationProp<HomeStackParamList, 'HomeMain'>;

const { width } = Dimensions.get('window');

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { isRTL, rtlStyle } = useRTL();
  
  const offers = useOffers();
  const user = useUser();
  const selection = useSelection();
  const taxonomy = useTaxonomy();
  const { fetchHome, refreshOffers, addToCart } = useAppActions();
  
  const [refreshing, setRefreshing] = useState(false);
  const [pullToRefreshAnim] = useState(new Animated.Value(0));
  const [tagRotation] = useState(new Animated.Value(0));

  useEffect(() => {
    fetchHome();
    track(EVENTS.SCREEN_VIEW, { screen: 'Home' });
  }, [fetchHome]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshOffers();
    setRefreshing(false);
  };

  const handlePullToRefresh = (event: any) => {
    const { contentOffset } = event.nativeEvent;
    const pullDistance = Math.max(0, -contentOffset.y);
    const maxPull = 100;
    const progress = Math.min(pullDistance / maxPull, 1);
    
    pullToRefreshAnim.setValue(progress);
    
    // Rotate tag icon up to 10 degrees
    const rotation = progress * 10;
    tagRotation.setValue(rotation);
  };

  const handleDrawerOpen = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  const handleOfferPress = (offer: any) => {
    navigation.navigate('OfferDetail', { offerId: offer.id });
  };

  const handleOfferSave = (offer: any) => {
    // This would be handled by the store action
    track(EVENTS.OFFER_SAVE, { offerId: offer.id });
  };

  const handleOfferShare = (offer: any) => {
    track(EVENTS.OFFER_SHARE, { offerId: offer.id });
  };

  const handleAddToCart = async (offer: any) => {
    await addToCart(offer.id);
  };

  const renderHeader = () => (
    <View style={[styles.header, rtlStyle(styles.header)]}>
      <TouchableOpacity
        style={styles.menuButton}
        onPress={handleDrawerOpen}
        activeOpacity={0.7}
      >
        <Icon name="menu" size={24} color={colors.text} />
      </TouchableOpacity>
      
      <View style={styles.locationContainer}>
        <Icon name="map-marker" size={16} color={colors.primary} />
        <Text style={styles.locationText}>Tripoli, Libya</Text>
      </View>
      
      <TouchableOpacity
        style={styles.searchButton}
        onPress={() => navigation.navigate('Search' as any)}
        activeOpacity={0.7}
      >
        <Icon name="magnify" size={20} color={colors.textMuted} />
        <Text style={styles.searchButtonText}>Search offers...</Text>
      </TouchableOpacity>
      
      <CartIcon style={styles.cartIcon} />
      
      <TouchableOpacity style={styles.notificationButton} activeOpacity={0.7}>
        <Icon name="bell-outline" size={24} color={colors.text} />
        {user.notifications?.unread > 0 && (
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>
              {user.notifications.unread}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );

  const getSelectedCategoryTitle = () => {
    if (!selection.categoryId) return null;
    const node = taxonomy[selection.categoryId];
    return node ? node.title : null;
  };

  const getSectionTitle = (baseTitle: string) => {
    const categoryTitle = getSelectedCategoryTitle();
    if (categoryTitle) {
      return `${baseTitle} in ${categoryTitle}`;
    }
    return baseTitle;
  };

  const renderSection = (title: string, offers: any[], showAll?: boolean) => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {showAll && (
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.showAllText}>Show all</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {offers.length === 0 ? (
        <Empty
          title="No offers in this section"
          subtitle="Check back later for new deals"
          icon="tag-outline"
        />
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.offersScroll}
        >
          {offers.map((offer) => (
            <OfferCard
              key={offer.id}
              offer={offer}
              onPress={handleOfferPress}
              onSave={handleOfferSave}
              onShare={handleOfferShare}
              onAddToCart={handleAddToCart}
              style={styles.offerCard}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );

  const renderContent = () => {
    if (offers.loading && offers.items.length === 0) {
      return <ListSkeleton count={3} />;
    }

    if (offers.error) {
      return (
        <ErrorView
          title="Failed to load offers"
          message={offers.error}
          onRetry={fetchHome}
        />
      );
    }

    if (offers.items.length === 0) {
      return (
        <Empty
          title="No offers available"
          subtitle="Try adjusting your filters or check back later"
          icon="tag-outline"
        />
      );
    }

    // Split offers into sections based on selection
    const hasSelection = selection.categoryId || selection.kind;
    
    if (hasSelection) {
      // Show filtered sections
      const featured = offers.items.slice(0, 3);
      const topRated = offers.items
        .filter(offer => offer.rating >= 4.0)
        .slice(0, 3);
      const expiringSoon = offers.items
        .filter(offer => new Date(offer.endAt).getTime() - Date.now() < 24 * 60 * 60 * 1000)
        .slice(0, 3);
      const nearby = offers.items
        .filter(offer => offer.distance <= 5)
        .slice(0, 3);

      return (
        <ScrollView
          style={styles.content}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={colors.primary}
            />
          }
          onScroll={handlePullToRefresh}
          scrollEventThrottle={16}
        >
          {renderSection(getSectionTitle('Featured'), featured, true)}
          {renderSection(getSectionTitle('Top Rated'), topRated, true)}
          {renderSection(getSectionTitle('Expiring Soon'), expiringSoon, true)}
          {renderSection(getSectionTitle('Nearby'), nearby, true)}
        </ScrollView>
      );
    } else {
      // Show default sections
    const nearYou = offers.items.slice(0, 3);
    const trending = offers.items.slice(3, 6);
    const endingSoon = offers.items
      .filter(offer => new Date(offer.endAt).getTime() - Date.now() < 24 * 60 * 60 * 1000)
      .slice(0, 3);

    return (
      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
        onScroll={handlePullToRefresh}
        scrollEventThrottle={16}
      >
        {renderSection('Near you', nearYou, true)}
        {renderSection('Trending', trending, true)}
        {renderSection('Ending soon', endingSoon, true)}
      </ScrollView>
    );
    }
  };

  return (
    <View style={styles.container}>
      {renderHeader()}
      {renderContent()}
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
  menuButton: {
    padding: spacing.xs,
    marginRight: spacing.sm,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  locationText: {
    ...typography.caption,
    color: colors.primary,
    marginLeft: spacing.xs,
    fontWeight: '600',
  },
  searchButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginRight: spacing.md,
  },
  searchButtonText: {
    ...typography.body,
    color: colors.textMuted,
    marginLeft: spacing.sm,
  },
  cartIcon: {
    marginRight: spacing.sm,
  },
  notificationButton: {
    position: 'relative',
    padding: spacing.xs,
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.discount,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    ...typography.small,
    color: colors.white,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.text,
  },
  showAllText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  offersScroll: {
    paddingHorizontal: spacing.md,
  },
  offerCard: {
    marginRight: spacing.md,
  },
});
