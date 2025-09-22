import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useRoute, RouteProp } from '@react-navigation/native';

// Components
import { DiscountBadge } from '../../components/DiscountBadge';
import { TimerPill } from '../../components/TimerPill';

// State and Utils
import { useAppActions, useCart } from '../../state/appStore';
import { colors, spacing, typography, radius } from '../../theme/tokens';
import { useRTL } from '../../utils/rtl';
import { track, EVENTS } from '../../analytics/track';
import { mockOffer } from '../../api/client';

// Types
import { RootStackParamList } from '../../navigation/RootNavigator';

type OfferDetailRouteProp = RouteProp<RootStackParamList, 'OfferDetail'>;

const { width } = Dimensions.get('window');

export const OfferDetailScreen: React.FC = () => {
  const route = useRoute<OfferDetailRouteProp>();
  const { offerId } = route.params;
  const { isRTL, rtlStyle } = useRTL();
  
  const { addToCart } = useAppActions();
  const cart = useCart();
  
  const [offer, setOffer] = useState(mockOffer);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);
  const [showTerms, setShowTerms] = useState(false);
  const [headerOpacity] = useState(new Animated.Value(0));

  useEffect(() => {
    // In a real app, fetch offer details
    setOffer({ ...mockOffer, id: offerId });
    track(EVENTS.OFFER_VIEW, { offerId });
    
    // Animate header
    Animated.timing(headerOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [offerId, headerOpacity]);

  const handleAddToCart = async () => {
    await addToCart(offerId, selectedVariant, quantity);
  };

  const handleQuantityChange = (newQuantity: number) => {
    setQuantity(Math.max(1, newQuantity));
  };

  const branches = [
    { id: 'b1', name: 'Main Branch', address: 'Tripoli, Libya', distance: '1.2km' },
    { id: 'b2', name: 'Downtown Branch', address: 'Downtown, Tripoli', distance: '2.5km' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: offer.image }} style={styles.image} />
          <View style={styles.badgeContainer}>
            <DiscountBadge discount={offer.discountPercent} size="large" />
          </View>
          <View style={styles.timerContainer}>
            <TimerPill endTime={offer.endAt} />
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title and Merchant */}
          <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
            <Text style={styles.title}>{offer.title}</Text>
            <View style={styles.merchantInfo}>
              <View style={styles.merchantDetails}>
                <Text style={styles.merchantName}>
                  {offer.merchant?.name || 'Demo Merchant'}
                </Text>
                <View style={styles.ratingContainer}>
                  <Icon name="star" size={16} color={colors.accent} />
                  <Text style={styles.rating}>{offer.rating.toFixed(1)}</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.shareButton} activeOpacity={0.7}>
                <Icon name="share-variant" size={24} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{offer.description}</Text>
          </View>

          {/* Branch Selector */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Available Locations</Text>
            {branches.map((branch, index) => (
              <TouchableOpacity
                key={branch.id}
                style={[
                  styles.branchItem,
                  selectedBranch === index && styles.selectedBranch,
                ]}
                onPress={() => setSelectedBranch(index)}
                activeOpacity={0.7}
              >
                <View style={styles.branchInfo}>
                  <Text style={styles.branchName}>{branch.name}</Text>
                  <Text style={styles.branchAddress}>{branch.address}</Text>
                </View>
                <View style={styles.branchMeta}>
                  <Text style={styles.branchDistance}>{branch.distance}</Text>
                  {selectedBranch === index && (
                    <Icon name="check-circle" size={20} color={colors.primary} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Terms and Conditions */}
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.termsHeader}
              onPress={() => setShowTerms(!showTerms)}
              activeOpacity={0.7}
            >
              <Text style={styles.sectionTitle}>Terms & Conditions</Text>
              <Icon
                name={showTerms ? "chevron-up" : "chevron-down"}
                size={24}
                color={colors.textMuted}
              />
            </TouchableOpacity>
            {showTerms && (
              <Text style={styles.terms}>{offer.terms}</Text>
            )}
          </View>
        </View>
      </ScrollView>

      {/* CTA Button */}
      <View style={styles.ctaContainer}>
        {offer.type === 'product' ? (
          <View style={styles.productActions}>
            <View style={styles.quantitySelector}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => handleQuantityChange(quantity - 1)}
                activeOpacity={0.7}
              >
                <Icon name="minus" size={20} color={colors.primary} />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => handleQuantityChange(quantity + 1)}
                activeOpacity={0.7}
              >
                <Icon name="plus" size={20} color={colors.primary} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.addToCartButton}
              onPress={handleAddToCart}
              activeOpacity={0.8}
            >
              <Icon name="cart-plus" size={20} color={colors.white} />
              <Text style={styles.addToCartButtonText}>Add to Cart</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.serviceButton}
            onPress={handleAddToCart}
            activeOpacity={0.8}
          >
            <Text style={styles.serviceButtonText}>Book Service</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    height: 300,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgeContainer: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
  },
  timerContainer: {
    position: 'absolute',
    top: spacing.lg,
    right: spacing.lg,
  },
  content: {
    padding: spacing.lg,
  },
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.md,
  },
  merchantInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  merchantDetails: {
    flex: 1,
  },
  merchantName: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    ...typography.caption,
    color: colors.textMuted,
    marginLeft: spacing.xs,
  },
  shareButton: {
    padding: spacing.sm,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  description: {
    ...typography.body,
    color: colors.textMuted,
    lineHeight: 24,
  },
  branchItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.bgLight,
    borderRadius: radius,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedBranch: {
    borderColor: colors.primary,
    backgroundColor: colors.white,
  },
  branchInfo: {
    flex: 1,
  },
  branchName: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  branchAddress: {
    ...typography.caption,
    color: colors.textMuted,
  },
  branchMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  branchDistance: {
    ...typography.caption,
    color: colors.textMuted,
    marginRight: spacing.sm,
  },
  termsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  terms: {
    ...typography.body,
    color: colors.textMuted,
    lineHeight: 24,
    marginTop: spacing.md,
  },
  ctaContainer: {
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  productActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgLight,
    borderRadius: radius,
    padding: 4,
  },
  quantityButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 4,
  },
  quantityText: {
    ...typography.h3,
    color: colors.text,
    fontWeight: '600',
    marginHorizontal: spacing.md,
    minWidth: 30,
    textAlign: 'center',
  },
  addToCartButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radius,
    gap: spacing.sm,
  },
  addToCartButtonText: {
    ...typography.h3,
    color: colors.white,
    fontWeight: 'bold',
  },
  serviceButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radius,
    alignItems: 'center',
  },
  serviceButtonText: {
    ...typography.h3,
    color: colors.white,
    fontWeight: 'bold',
  },
});
