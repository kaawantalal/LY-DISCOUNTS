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
exports.HomeScreen = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const native_1 = require("@react-navigation/native");
// Components
const OfferCard_1 = require("../../components/OfferCard");
const CartIcon_1 = require("../../components/Cart/CartIcon");
const Empty_1 = require("../../components/Empty");
const ErrorView_1 = require("../../components/ErrorView");
const Skeletons_1 = require("../../components/Skeletons");
// State and Utils
const appStore_1 = require("../../state/appStore");
const tokens_1 = require("../../theme/tokens");
const rtl_1 = require("../../utils/rtl");
const track_1 = require("../../analytics/track");
const { width } = react_native_1.Dimensions.get('window');
const HomeScreen = () => {
    const navigation = (0, native_1.useNavigation)();
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const offers = (0, appStore_1.useOffers)();
    const user = (0, appStore_1.useUser)();
    const selection = (0, appStore_1.useSelection)();
    const taxonomy = (0, appStore_1.useTaxonomy)();
    const { fetchHome, refreshOffers, addToCart } = (0, appStore_1.useAppActions)();
    const [refreshing, setRefreshing] = (0, react_1.useState)(false);
    const [pullToRefreshAnim] = (0, react_1.useState)(new react_native_1.Animated.Value(0));
    const [tagRotation] = (0, react_1.useState)(new react_native_1.Animated.Value(0));
    (0, react_1.useEffect)(() => {
        fetchHome();
        (0, track_1.track)(track_1.EVENTS.SCREEN_VIEW, { screen: 'Home' });
    }, [fetchHome]);
    const handleRefresh = async () => {
        setRefreshing(true);
        await refreshOffers();
        setRefreshing(false);
    };
    const handlePullToRefresh = (event) => {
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
        navigation.dispatch(native_1.DrawerActions.openDrawer());
    };
    const handleOfferPress = (offer) => {
        navigation.navigate('OfferDetail', { offerId: offer.id });
    };
    const handleOfferSave = (offer) => {
        // This would be handled by the store action
        (0, track_1.track)(track_1.EVENTS.OFFER_SAVE, { offerId: offer.id });
    };
    const handleOfferShare = (offer) => {
        (0, track_1.track)(track_1.EVENTS.OFFER_SHARE, { offerId: offer.id });
    };
    const handleAddToCart = async (offer) => {
        await addToCart(offer.id);
    };
    const renderHeader = () => (<react_native_1.View style={[styles.header, rtlStyle(styles.header)]}>
      <react_native_1.TouchableOpacity style={styles.menuButton} onPress={handleDrawerOpen} activeOpacity={0.7}>
        <MaterialCommunityIcons_1.default name="menu" size={24} color={tokens_1.colors.text}/>
      </react_native_1.TouchableOpacity>
      
      <react_native_1.View style={styles.locationContainer}>
        <MaterialCommunityIcons_1.default name="map-marker" size={16} color={tokens_1.colors.primary}/>
        <react_native_1.Text style={styles.locationText}>Tripoli, Libya</react_native_1.Text>
      </react_native_1.View>
      
      <react_native_1.TouchableOpacity style={styles.searchButton} onPress={() => navigation.navigate('Search')} activeOpacity={0.7}>
        <MaterialCommunityIcons_1.default name="magnify" size={20} color={tokens_1.colors.textMuted}/>
        <react_native_1.Text style={styles.searchButtonText}>Search offers...</react_native_1.Text>
      </react_native_1.TouchableOpacity>
      
      <CartIcon_1.CartIcon style={styles.cartIcon}/>
      
      <react_native_1.TouchableOpacity style={styles.notificationButton} activeOpacity={0.7}>
        <MaterialCommunityIcons_1.default name="bell-outline" size={24} color={tokens_1.colors.text}/>
        {user.notifications?.unread > 0 && (<react_native_1.View style={styles.notificationBadge}>
            <react_native_1.Text style={styles.notificationBadgeText}>
              {user.notifications.unread}
            </react_native_1.Text>
          </react_native_1.View>)}
      </react_native_1.TouchableOpacity>
    </react_native_1.View>);
    const getSelectedCategoryTitle = () => {
        if (!selection.categoryId)
            return null;
        const node = taxonomy[selection.categoryId];
        return node ? node.title : null;
    };
    const getSectionTitle = (baseTitle) => {
        const categoryTitle = getSelectedCategoryTitle();
        if (categoryTitle) {
            return `${baseTitle} in ${categoryTitle}`;
        }
        return baseTitle;
    };
    const renderSection = (title, offers, showAll) => (<react_native_1.View style={styles.section}>
      <react_native_1.View style={styles.sectionHeader}>
        <react_native_1.Text style={styles.sectionTitle}>{title}</react_native_1.Text>
        {showAll && (<react_native_1.TouchableOpacity activeOpacity={0.7}>
            <react_native_1.Text style={styles.showAllText}>Show all</react_native_1.Text>
          </react_native_1.TouchableOpacity>)}
      </react_native_1.View>
      
      {offers.length === 0 ? (<Empty_1.Empty title="No offers in this section" subtitle="Check back later for new deals" icon="tag-outline"/>) : (<react_native_1.ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.offersScroll}>
          {offers.map((offer) => (<OfferCard_1.OfferCard key={offer.id} offer={offer} onPress={handleOfferPress} onSave={handleOfferSave} onShare={handleOfferShare} onAddToCart={handleAddToCart} style={styles.offerCard}/>))}
        </react_native_1.ScrollView>)}
    </react_native_1.View>);
    const renderContent = () => {
        if (offers.loading && offers.items.length === 0) {
            return <Skeletons_1.ListSkeleton count={3}/>;
        }
        if (offers.error) {
            return (<ErrorView_1.ErrorView title="Failed to load offers" message={offers.error} onRetry={fetchHome}/>);
        }
        if (offers.items.length === 0) {
            return (<Empty_1.Empty title="No offers available" subtitle="Try adjusting your filters or check back later" icon="tag-outline"/>);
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
            return (<react_native_1.ScrollView style={styles.content} refreshControl={<react_native_1.RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={tokens_1.colors.primary}/>} onScroll={handlePullToRefresh} scrollEventThrottle={16}>
          {renderSection(getSectionTitle('Featured'), featured, true)}
          {renderSection(getSectionTitle('Top Rated'), topRated, true)}
          {renderSection(getSectionTitle('Expiring Soon'), expiringSoon, true)}
          {renderSection(getSectionTitle('Nearby'), nearby, true)}
        </react_native_1.ScrollView>);
        }
        else {
            // Show default sections
            const nearYou = offers.items.slice(0, 3);
            const trending = offers.items.slice(3, 6);
            const endingSoon = offers.items
                .filter(offer => new Date(offer.endAt).getTime() - Date.now() < 24 * 60 * 60 * 1000)
                .slice(0, 3);
            return (<react_native_1.ScrollView style={styles.content} refreshControl={<react_native_1.RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={tokens_1.colors.primary}/>} onScroll={handlePullToRefresh} scrollEventThrottle={16}>
        {renderSection('Near you', nearYou, true)}
        {renderSection('Trending', trending, true)}
        {renderSection('Ending soon', endingSoon, true)}
      </react_native_1.ScrollView>);
        }
    };
    return (<react_native_1.View style={styles.container}>
      {renderHeader()}
      {renderContent()}
    </react_native_1.View>);
};
exports.HomeScreen = HomeScreen;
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
    menuButton: {
        padding: tokens_1.spacing.xs,
        marginRight: tokens_1.spacing.sm,
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: tokens_1.spacing.md,
    },
    locationText: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.primary,
        marginLeft: tokens_1.spacing.xs,
        fontWeight: '600',
    },
    searchButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.bgLight,
        paddingHorizontal: tokens_1.spacing.md,
        paddingVertical: tokens_1.spacing.sm,
        borderRadius: 20,
        marginRight: tokens_1.spacing.md,
    },
    searchButtonText: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
        marginLeft: tokens_1.spacing.sm,
    },
    cartIcon: {
        marginRight: tokens_1.spacing.sm,
    },
    notificationButton: {
        position: 'relative',
        padding: tokens_1.spacing.xs,
    },
    notificationBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: tokens_1.colors.discount,
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    notificationBadgeText: {
        ...tokens_1.typography.small,
        color: tokens_1.colors.white,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
    },
    section: {
        marginBottom: tokens_1.spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: tokens_1.spacing.md,
        marginBottom: tokens_1.spacing.md,
    },
    sectionTitle: {
        ...tokens_1.typography.h2,
        color: tokens_1.colors.text,
    },
    showAllText: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.primary,
        fontWeight: '600',
    },
    offersScroll: {
        paddingHorizontal: tokens_1.spacing.md,
    },
    offerCard: {
        marginRight: tokens_1.spacing.md,
    },
});
//# sourceMappingURL=HomeScreen.js.map