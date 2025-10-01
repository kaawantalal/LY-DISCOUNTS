import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors, radius, spacing, typography, elevation } from '../theme/tokens';
import { DiscountBadge } from './DiscountBadge';
import { TimerPill } from './TimerPill';
import { formatDistance } from '../utils/time';
import { Offer, useUser, useAppActions } from '../state/appStore';
import { useRTL } from '../utils/rtl';
import { track, EVENTS } from '../analytics/track';
import { navigation } from '../utils/navigation';

interface OfferCardProps {
  offer: Offer;
  onPress?: (offer: Offer) => void;
  onSave?: (offer: Offer) => void;
  onShare?: (offer: Offer) => void;
  onAddToCart?: (offer: Offer) => void;
  style?: any;
}

const { width } = Dimensions.get('window');
const cardWidth = width - (spacing.md * 2);

export const OfferCard: React.FC<OfferCardProps> = ({
  offer,
  onPress,
  onSave,
  onShare,
  onAddToCart,
  style,
}) => {
  const { isRTL, rtlStyle } = useRTL();
  const user = useUser();
  const { toggleSaved, addToCart } = useAppActions();
  const isSaved = user.savedIds.includes(offer.id);

  const handlePress = () => {
    track(EVENTS.OFFER_VIEW, { offerId: offer.id });
    if (onPress) {
      onPress(offer);
    } else {
      navigation.goToOffer(offer.id);
    }
  };

  const handleSave = () => {
    track(EVENTS.OFFER_SAVE, { offerId: offer.id });
    toggleSaved(offer.id);
    if (onSave) {
      onSave(offer);
    }
  };

  const handleShare = () => {
    track(EVENTS.OFFER_SHARE, { offerId: offer.id });
    if (onShare) {
      onShare(offer);
    }
  };

  const handleAddToCart = () => {
    track(EVENTS.ADD_TO_CART, { offerId: offer.id });
    addToCart(offer.id);
    if (onAddToCart) {
      onAddToCart(offer);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={handlePress}
      activeOpacity={0.9}
    >
      {/* Hero Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: offer.image }}
          style={styles.image}
          resizeMode="cover"
        />
        
        {/* Discount Badge */}
        <View style={styles.badgeContainer}>
          <DiscountBadge discount={offer.discountPercent} size="large" />
        </View>
        
        {/* Timer */}
        <View style={styles.timerContainer}>
          <TimerPill endTime={offer.endAt} />
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Title and Merchant */}
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={2}>
            {offer.title}
          </Text>
          <Text style={styles.merchant} numberOfLines={1}>
            {offer.merchant?.name || 'Demo Merchant'}
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          {/* Distance and Rating */}
          <View style={styles.metaInfo}>
            <View style={styles.metaItem}>
              <Icon name="map-marker" size={12} color={colors.textMuted} />
              <Text style={styles.metaText}>
                {formatDistance(offer.distanceKm)}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Icon name="star" size={12} color={colors.accent} />
              <Text style={styles.metaText}>
                {offer.rating.toFixed(1)}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleSave}
              activeOpacity={0.7}
            >
              <Icon
                name={isSaved ? "heart" : "heart-outline"}
                size={20}
                color={isSaved ? colors.discount : colors.textMuted}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleShare}
              activeOpacity={0.7}
            >
              <Icon
                name="share-variant"
                size={20}
                color={colors.textMuted}
              />
            </TouchableOpacity>
            {offer.type === 'product' && (
              <TouchableOpacity
                style={[styles.actionButton, styles.cartButton]}
                onPress={handleAddToCart}
                activeOpacity={0.7}
              >
                <Icon
                  name="cart-plus"
                  size={20}
                  color={colors.primary}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    backgroundColor: colors.white,
    borderRadius: radius,
    marginBottom: spacing.md,
    ...elevation.low,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  imageContainer: {
    position: 'relative',
    height: 200,
    borderTopLeftRadius: radius,
    borderTopRightRadius: radius,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgeContainer: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
  },
  timerContainer: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
  },
  content: {
    padding: spacing.md,
  },
  header: {
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  merchant: {
    ...typography.caption,
    color: colors.textMuted,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  metaText: {
    ...typography.small,
    color: colors.textMuted,
    marginLeft: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: spacing.xs,
    marginLeft: spacing.sm,
  },
  cartButton: {
    backgroundColor: colors.primaryLight,
    borderRadius: 6,
  },
});
