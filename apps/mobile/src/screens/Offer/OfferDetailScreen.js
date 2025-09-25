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
exports.OfferDetailScreen = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const native_1 = require("@react-navigation/native");
// Components
const DiscountBadge_1 = require("../../components/DiscountBadge");
const TimerPill_1 = require("../../components/TimerPill");
// State and Utils
const appStore_1 = require("../../state/appStore");
const tokens_1 = require("../../theme/tokens");
const rtl_1 = require("../../utils/rtl");
const track_1 = require("../../analytics/track");
const client_1 = require("../../api/client");
const { width } = react_native_1.Dimensions.get('window');
const OfferDetailScreen = () => {
    const route = (0, native_1.useRoute)();
    const { offerId } = route.params;
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const { addToCart } = (0, appStore_1.useAppActions)();
    const cart = (0, appStore_1.useCart)();
    const [offer, setOffer] = (0, react_1.useState)(client_1.mockOffer);
    const [selectedVariant, setSelectedVariant] = (0, react_1.useState)();
    const [quantity, setQuantity] = (0, react_1.useState)(1);
    const [showTerms, setShowTerms] = (0, react_1.useState)(false);
    const [headerOpacity] = (0, react_1.useState)(new react_native_1.Animated.Value(0));
    (0, react_1.useEffect)(() => {
        // In a real app, fetch offer details
        setOffer({ ...client_1.mockOffer, id: offerId });
        (0, track_1.track)(track_1.EVENTS.OFFER_VIEW, { offerId });
        // Animate header
        react_native_1.Animated.timing(headerOpacity, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
        }).start();
    }, [offerId, headerOpacity]);
    const handleAddToCart = async () => {
        await addToCart(offerId, selectedVariant, quantity);
    };
    const handleQuantityChange = (newQuantity) => {
        setQuantity(Math.max(1, newQuantity));
    };
    const branches = [
        { id: 'b1', name: 'Main Branch', address: 'Tripoli, Libya', distance: '1.2km' },
        { id: 'b2', name: 'Downtown Branch', address: 'Downtown, Tripoli', distance: '2.5km' },
    ];
    return (<react_native_1.View style={styles.container}>
      <react_native_1.ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <react_native_1.View style={styles.imageContainer}>
          <react_native_1.Image source={{ uri: offer.image }} style={styles.image}/>
          <react_native_1.View style={styles.badgeContainer}>
            <DiscountBadge_1.DiscountBadge discount={offer.discountPercent} size="large"/>
          </react_native_1.View>
          <react_native_1.View style={styles.timerContainer}>
            <TimerPill_1.TimerPill endTime={offer.endAt}/>
          </react_native_1.View>
        </react_native_1.View>

        {/* Content */}
        <react_native_1.View style={styles.content}>
          {/* Title and Merchant */}
          <react_native_1.Animated.View style={[styles.header, { opacity: headerOpacity }]}>
            <react_native_1.Text style={styles.title}>{offer.title}</react_native_1.Text>
            <react_native_1.View style={styles.merchantInfo}>
              <react_native_1.View style={styles.merchantDetails}>
                <react_native_1.Text style={styles.merchantName}>
                  {offer.merchant?.name || 'Demo Merchant'}
                </react_native_1.Text>
                <react_native_1.View style={styles.ratingContainer}>
                  <MaterialCommunityIcons_1.default name="star" size={16} color={tokens_1.colors.accent}/>
                  <react_native_1.Text style={styles.rating}>{offer.rating.toFixed(1)}</react_native_1.Text>
                </react_native_1.View>
              </react_native_1.View>
              <react_native_1.TouchableOpacity style={styles.shareButton} activeOpacity={0.7}>
                <MaterialCommunityIcons_1.default name="share-variant" size={24} color={tokens_1.colors.primary}/>
              </react_native_1.TouchableOpacity>
            </react_native_1.View>
          </react_native_1.Animated.View>

          {/* Description */}
          <react_native_1.View style={styles.section}>
            <react_native_1.Text style={styles.sectionTitle}>Description</react_native_1.Text>
            <react_native_1.Text style={styles.description}>{offer.description}</react_native_1.Text>
          </react_native_1.View>

          {/* Branch Selector */}
          <react_native_1.View style={styles.section}>
            <react_native_1.Text style={styles.sectionTitle}>Available Locations</react_native_1.Text>
            {branches.map((branch, index) => (<react_native_1.TouchableOpacity key={branch.id} style={[
                styles.branchItem,
                selectedBranch === index && styles.selectedBranch,
            ]} onPress={() => setSelectedBranch(index)} activeOpacity={0.7}>
                <react_native_1.View style={styles.branchInfo}>
                  <react_native_1.Text style={styles.branchName}>{branch.name}</react_native_1.Text>
                  <react_native_1.Text style={styles.branchAddress}>{branch.address}</react_native_1.Text>
                </react_native_1.View>
                <react_native_1.View style={styles.branchMeta}>
                  <react_native_1.Text style={styles.branchDistance}>{branch.distance}</react_native_1.Text>
                  {selectedBranch === index && (<MaterialCommunityIcons_1.default name="check-circle" size={20} color={tokens_1.colors.primary}/>)}
                </react_native_1.View>
              </react_native_1.TouchableOpacity>))}
          </react_native_1.View>

          {/* Terms and Conditions */}
          <react_native_1.View style={styles.section}>
            <react_native_1.TouchableOpacity style={styles.termsHeader} onPress={() => setShowTerms(!showTerms)} activeOpacity={0.7}>
              <react_native_1.Text style={styles.sectionTitle}>Terms & Conditions</react_native_1.Text>
              <MaterialCommunityIcons_1.default name={showTerms ? "chevron-up" : "chevron-down"} size={24} color={tokens_1.colors.textMuted}/>
            </react_native_1.TouchableOpacity>
            {showTerms && (<react_native_1.Text style={styles.terms}>{offer.terms}</react_native_1.Text>)}
          </react_native_1.View>
        </react_native_1.View>
      </react_native_1.ScrollView>

      {/* CTA Button */}
      <react_native_1.View style={styles.ctaContainer}>
        {offer.type === 'product' ? (<react_native_1.View style={styles.productActions}>
            <react_native_1.View style={styles.quantitySelector}>
              <react_native_1.TouchableOpacity style={styles.quantityButton} onPress={() => handleQuantityChange(quantity - 1)} activeOpacity={0.7}>
                <MaterialCommunityIcons_1.default name="minus" size={20} color={tokens_1.colors.primary}/>
              </react_native_1.TouchableOpacity>
              <react_native_1.Text style={styles.quantityText}>{quantity}</react_native_1.Text>
              <react_native_1.TouchableOpacity style={styles.quantityButton} onPress={() => handleQuantityChange(quantity + 1)} activeOpacity={0.7}>
                <MaterialCommunityIcons_1.default name="plus" size={20} color={tokens_1.colors.primary}/>
              </react_native_1.TouchableOpacity>
            </react_native_1.View>
            <react_native_1.TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart} activeOpacity={0.8}>
              <MaterialCommunityIcons_1.default name="cart-plus" size={20} color={tokens_1.colors.white}/>
              <react_native_1.Text style={styles.addToCartButtonText}>Add to Cart</react_native_1.Text>
            </react_native_1.TouchableOpacity>
          </react_native_1.View>) : (<react_native_1.TouchableOpacity style={styles.serviceButton} onPress={handleAddToCart} activeOpacity={0.8}>
            <react_native_1.Text style={styles.serviceButtonText}>Book Service</react_native_1.Text>
          </react_native_1.TouchableOpacity>)}
      </react_native_1.View>
    </react_native_1.View>);
};
exports.OfferDetailScreen = OfferDetailScreen;
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: tokens_1.colors.white,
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
        top: tokens_1.spacing.lg,
        left: tokens_1.spacing.lg,
    },
    timerContainer: {
        position: 'absolute',
        top: tokens_1.spacing.lg,
        right: tokens_1.spacing.lg,
    },
    content: {
        padding: tokens_1.spacing.lg,
    },
    header: {
        marginBottom: tokens_1.spacing.lg,
    },
    title: {
        ...tokens_1.typography.h1,
        color: tokens_1.colors.text,
        marginBottom: tokens_1.spacing.md,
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
        ...tokens_1.typography.h3,
        color: tokens_1.colors.text,
        marginBottom: tokens_1.spacing.xs,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rating: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
        marginLeft: tokens_1.spacing.xs,
    },
    shareButton: {
        padding: tokens_1.spacing.sm,
    },
    section: {
        marginBottom: tokens_1.spacing.lg,
    },
    sectionTitle: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.text,
        marginBottom: tokens_1.spacing.md,
    },
    description: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
        lineHeight: 24,
    },
    branchItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: tokens_1.spacing.md,
        backgroundColor: tokens_1.colors.bgLight,
        borderRadius: tokens_1.radius,
        marginBottom: tokens_1.spacing.sm,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    selectedBranch: {
        borderColor: tokens_1.colors.primary,
        backgroundColor: tokens_1.colors.white,
    },
    branchInfo: {
        flex: 1,
    },
    branchName: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.text,
        fontWeight: '600',
        marginBottom: tokens_1.spacing.xs,
    },
    branchAddress: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
    },
    branchMeta: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    branchDistance: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
        marginRight: tokens_1.spacing.sm,
    },
    termsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    terms: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
        lineHeight: 24,
        marginTop: tokens_1.spacing.md,
    },
    ctaContainer: {
        padding: tokens_1.spacing.lg,
        backgroundColor: tokens_1.colors.white,
        borderTopWidth: 1,
        borderTopColor: tokens_1.colors.border,
    },
    productActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: tokens_1.spacing.md,
    },
    quantitySelector: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.bgLight,
        borderRadius: tokens_1.radius,
        padding: 4,
    },
    quantityButton: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.white,
        borderRadius: 4,
    },
    quantityText: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.text,
        fontWeight: '600',
        marginHorizontal: tokens_1.spacing.md,
        minWidth: 30,
        textAlign: 'center',
    },
    addToCartButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: tokens_1.colors.primary,
        paddingVertical: tokens_1.spacing.md,
        borderRadius: tokens_1.radius,
        gap: tokens_1.spacing.sm,
    },
    addToCartButtonText: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.white,
        fontWeight: 'bold',
    },
    serviceButton: {
        backgroundColor: tokens_1.colors.primary,
        paddingVertical: tokens_1.spacing.md,
        borderRadius: tokens_1.radius,
        alignItems: 'center',
    },
    serviceButtonText: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.white,
        fontWeight: 'bold',
    },
});
//# sourceMappingURL=OfferDetailScreen.js.map