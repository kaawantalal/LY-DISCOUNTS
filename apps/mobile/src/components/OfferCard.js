"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OfferCard = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const tokens_1 = require("../theme/tokens");
const DiscountBadge_1 = require("./DiscountBadge");
const TimerPill_1 = require("./TimerPill");
const time_1 = require("../utils/time");
const rtl_1 = require("../utils/rtl");
const track_1 = require("../analytics/track");
const { width } = react_native_1.Dimensions.get('window');
const cardWidth = width - (tokens_1.spacing.md * 2);
const OfferCard = ({ offer, onPress, onSave, onShare, onAddToCart, style, }) => {
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const isSaved = false; // This would come from the store
    const handlePress = () => {
        (0, track_1.track)(track_1.EVENTS.OFFER_VIEW, { offerId: offer.id });
        onPress?.(offer);
    };
    const handleSave = () => {
        (0, track_1.track)(track_1.EVENTS.OFFER_SAVE, { offerId: offer.id });
        onSave?.(offer);
    };
    const handleShare = () => {
        (0, track_1.track)(track_1.EVENTS.OFFER_SHARE, { offerId: offer.id });
        onShare?.(offer);
    };
    const handleAddToCart = () => {
        (0, track_1.track)(track_1.EVENTS.ADD_TO_CART, { offerId: offer.id });
        onAddToCart?.(offer);
    };
    return (<react_native_1.TouchableOpacity style={[styles.container, style]} onPress={handlePress} activeOpacity={0.9}>
      {/* Hero Image */}
      <react_native_1.View style={styles.imageContainer}>
        <react_native_1.Image source={{ uri: offer.image }} style={styles.image} resizeMode="cover"/>
        
        {/* Discount Badge */}
        <react_native_1.View style={styles.badgeContainer}>
          <DiscountBadge_1.DiscountBadge discount={offer.discountPercent} size="large"/>
        </react_native_1.View>
        
        {/* Timer */}
        <react_native_1.View style={styles.timerContainer}>
          <TimerPill_1.TimerPill endTime={offer.endAt}/>
        </react_native_1.View>
      </react_native_1.View>

      {/* Content */}
      <react_native_1.View style={styles.content}>
        {/* Title and Merchant */}
        <react_native_1.View style={styles.header}>
          <react_native_1.Text style={styles.title} numberOfLines={2}>
            {offer.title}
          </react_native_1.Text>
          <react_native_1.Text style={styles.merchant} numberOfLines={1}>
            {offer.merchant?.name || 'Demo Merchant'}
          </react_native_1.Text>
        </react_native_1.View>

        {/* Footer */}
        <react_native_1.View style={styles.footer}>
          {/* Distance and Rating */}
          <react_native_1.View style={styles.metaInfo}>
            <react_native_1.View style={styles.metaItem}>
              <MaterialCommunityIcons_1.default name="map-marker" size={12} color={tokens_1.colors.textMuted}/>
              <react_native_1.Text style={styles.metaText}>
                {(0, time_1.formatDistance)(offer.distanceKm)}
              </react_native_1.Text>
            </react_native_1.View>
            <react_native_1.View style={styles.metaItem}>
              <MaterialCommunityIcons_1.default name="star" size={12} color={tokens_1.colors.accent}/>
              <react_native_1.Text style={styles.metaText}>
                {offer.rating.toFixed(1)}
              </react_native_1.Text>
            </react_native_1.View>
          </react_native_1.View>

          {/* Action Buttons */}
          <react_native_1.View style={styles.actions}>
            <react_native_1.TouchableOpacity style={styles.actionButton} onPress={handleSave} activeOpacity={0.7}>
              <MaterialCommunityIcons_1.default name={isSaved ? "heart" : "heart-outline"} size={20} color={isSaved ? tokens_1.colors.discount : tokens_1.colors.textMuted}/>
            </react_native_1.TouchableOpacity>
            <react_native_1.TouchableOpacity style={styles.actionButton} onPress={handleShare} activeOpacity={0.7}>
              <MaterialCommunityIcons_1.default name="share-variant" size={20} color={tokens_1.colors.textMuted}/>
            </react_native_1.TouchableOpacity>
            {offer.type === 'product' && (<react_native_1.TouchableOpacity style={[styles.actionButton, styles.cartButton]} onPress={handleAddToCart} activeOpacity={0.7}>
                <MaterialCommunityIcons_1.default name="cart-plus" size={20} color={tokens_1.colors.primary}/>
              </react_native_1.TouchableOpacity>)}
          </react_native_1.View>
        </react_native_1.View>
      </react_native_1.View>
    </react_native_1.TouchableOpacity>);
};
exports.OfferCard = OfferCard;
const styles = react_native_1.StyleSheet.create({
    container: {
        width: cardWidth,
        backgroundColor: tokens_1.colors.white,
        borderRadius: tokens_1.radius,
        marginBottom: tokens_1.spacing.md,
        ...tokens_1.elevation.low,
        shadowColor: tokens_1.colors.shadow,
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
        borderTopLeftRadius: tokens_1.radius,
        borderTopRightRadius: tokens_1.radius,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    badgeContainer: {
        position: 'absolute',
        top: tokens_1.spacing.md,
        left: tokens_1.spacing.md,
    },
    timerContainer: {
        position: 'absolute',
        top: tokens_1.spacing.md,
        right: tokens_1.spacing.md,
    },
    content: {
        padding: tokens_1.spacing.md,
    },
    header: {
        marginBottom: tokens_1.spacing.sm,
    },
    title: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.text,
        marginBottom: tokens_1.spacing.xs,
    },
    merchant: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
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
        marginRight: tokens_1.spacing.md,
    },
    metaText: {
        ...tokens_1.typography.small,
        color: tokens_1.colors.textMuted,
        marginLeft: tokens_1.spacing.xs,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionButton: {
        padding: tokens_1.spacing.xs,
        marginLeft: tokens_1.spacing.sm,
    },
    cartButton: {
        backgroundColor: tokens_1.colors.primaryLight,
        borderRadius: 6,
    },
});
//# sourceMappingURL=OfferCard.js.map