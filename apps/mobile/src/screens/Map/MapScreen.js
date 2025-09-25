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
exports.MapScreen = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const react_native_maps_1 = __importStar(require("react-native-maps"));
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
// Components
const OfferCard_1 = require("../../components/OfferCard");
const FilterChip_1 = require("../../components/FilterChip");
const Empty_1 = require("../../components/Empty");
// State and Utils
const appStore_1 = require("../../state/appStore");
const tokens_1 = require("../../theme/tokens");
const rtl_1 = require("../../utils/rtl");
const track_1 = require("../../analytics/track");
const client_1 = require("../../api/client");
const { width, height } = react_native_1.Dimensions.get('window');
const MapScreen = () => {
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const offers = (0, appStore_1.useOffers)();
    const [selectedOffer, setSelectedOffer] = (0, react_1.useState)(client_1.mockOffers[0]);
    const [mapRegion, setMapRegion] = (0, react_1.useState)({
        latitude: 32.8872,
        longitude: 13.1913,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    });
    (0, react_1.useEffect)(() => {
        (0, track_1.track)(track_1.EVENTS.SCREEN_VIEW, { screen: 'Map' });
    }, []);
    const handleMarkerPress = (offer) => {
        setSelectedOffer(offer);
        (0, track_1.track)(track_1.EVENTS.MAP_PIN_TAP, { offerId: offer.id });
    };
    const handleOfferPress = (offer) => {
        // Navigate to offer detail
        (0, track_1.track)(track_1.EVENTS.OFFER_VIEW, { offerId: offer.id });
    };
    const renderMap = () => (<react_native_1.View style={styles.mapContainer}>
      <react_native_maps_1.default provider={react_native_maps_1.PROVIDER_GOOGLE} style={styles.map} region={mapRegion} onRegionChangeComplete={setMapRegion}>
        {client_1.mockOffers.map((offer) => (<react_native_maps_1.Marker key={offer.id} coordinate={{
                latitude: 32.8872 + (Math.random() - 0.5) * 0.1,
                longitude: 13.1913 + (Math.random() - 0.5) * 0.1,
            }} onPress={() => handleMarkerPress(offer)}>
            <react_native_1.View style={styles.markerContainer}>
              <react_native_1.View style={styles.marker}>
                <react_native_1.Text style={styles.markerText}>{offer.discountPercent}%</react_native_1.Text>
              </react_native_1.View>
            </react_native_1.View>
          </react_native_maps_1.Marker>))}
      </react_native_maps_1.default>
    </react_native_1.View>);
    const renderOfferCarousel = () => (<react_native_1.View style={styles.carouselContainer}>
      <react_native_1.View style={styles.carouselHeader}>
        <react_native_1.Text style={styles.carouselTitle}>Nearby Offers</react_native_1.Text>
        <react_native_1.Text style={styles.carouselSubtitle}>
          {client_1.mockOffers.length} offers found
        </react_native_1.Text>
      </react_native_1.View>
      
      <react_native_1.ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carouselContent}>
        {client_1.mockOffers.map((offer) => (<react_native_1.View key={offer.id} style={styles.carouselItem}>
            <OfferCard_1.OfferCard offer={offer} onPress={handleOfferPress} style={styles.carouselOfferCard}/>
          </react_native_1.View>))}
      </react_native_1.ScrollView>
    </react_native_1.View>);
    const renderSelectedOffer = () => {
        if (!selectedOffer)
            return null;
        return (<react_native_1.View style={styles.selectedOfferContainer}>
        <react_native_1.View style={styles.selectedOfferHeader}>
          <react_native_1.Text style={styles.selectedOfferTitle}>{selectedOffer.title}</react_native_1.Text>
          <react_native_1.TouchableOpacity style={styles.closeButton} onPress={() => setSelectedOffer(null)}>
            <MaterialCommunityIcons_1.default name="close" size={24} color={tokens_1.colors.textMuted}/>
          </react_native_1.TouchableOpacity>
        </react_native_1.View>
        
        <react_native_1.View style={styles.selectedOfferContent}>
          <react_native_1.Text style={styles.selectedOfferMerchant}>
            {selectedOffer.merchant?.name || 'Demo Merchant'}
          </react_native_1.Text>
          <react_native_1.Text style={styles.selectedOfferDiscount}>
            {selectedOffer.discountPercent}% off
          </react_native_1.Text>
          <react_native_1.Text style={styles.selectedOfferDistance}>
            {selectedOffer.distanceKm.toFixed(1)}km away
          </react_native_1.Text>
        </react_native_1.View>
      </react_native_1.View>);
    };
    if (offers.loading) {
        return (<react_native_1.View style={styles.loadingContainer}>
        <react_native_1.Text style={styles.loadingText}>Loading map...</react_native_1.Text>
      </react_native_1.View>);
    }
    if (offers.error) {
        return (<Empty_1.Empty title="Map unavailable" subtitle="Unable to load the map. Please check your connection." icon="map-outline"/>);
    }
    return (<react_native_1.View style={styles.container}>
      <FilterChip_1.FilterChip style={styles.filterChip}/>
      {renderMap()}
      {renderOfferCarousel()}
      {selectedOffer && renderSelectedOffer()}
    </react_native_1.View>);
};
exports.MapScreen = MapScreen;
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: tokens_1.colors.bgLight,
    },
    filterChip: {
        position: 'absolute',
        top: tokens_1.spacing.md,
        left: tokens_1.spacing.md,
        right: tokens_1.spacing.md,
        zIndex: 1000,
    },
    mapContainer: {
        flex: 1,
    },
    map: {
        width: '100%',
        height: '100%',
    },
    markerContainer: {
        alignItems: 'center',
    },
    marker: {
        backgroundColor: tokens_1.colors.primary,
        paddingHorizontal: tokens_1.spacing.sm,
        paddingVertical: tokens_1.spacing.xs,
        borderRadius: 16,
        minWidth: 40,
        alignItems: 'center',
    },
    markerText: {
        ...tokens_1.typography.small,
        color: tokens_1.colors.white,
        fontWeight: 'bold',
    },
    carouselContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: tokens_1.colors.white,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingTop: tokens_1.spacing.md,
        maxHeight: height * 0.4,
    },
    carouselHeader: {
        paddingHorizontal: tokens_1.spacing.lg,
        marginBottom: tokens_1.spacing.md,
    },
    carouselTitle: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.text,
        marginBottom: tokens_1.spacing.xs,
    },
    carouselSubtitle: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
    },
    carouselContent: {
        paddingHorizontal: tokens_1.spacing.lg,
    },
    carouselItem: {
        marginRight: tokens_1.spacing.md,
    },
    carouselOfferCard: {
        width: width * 0.7,
    },
    selectedOfferContainer: {
        position: 'absolute',
        top: tokens_1.spacing.lg,
        left: tokens_1.spacing.lg,
        right: tokens_1.spacing.lg,
        backgroundColor: tokens_1.colors.white,
        borderRadius: 16,
        padding: tokens_1.spacing.md,
        ...tokens_1.colors.shadow,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    selectedOfferHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: tokens_1.spacing.sm,
    },
    selectedOfferTitle: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.text,
        flex: 1,
        marginRight: tokens_1.spacing.sm,
    },
    closeButton: {
        padding: tokens_1.spacing.xs,
    },
    selectedOfferContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    selectedOfferMerchant: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
        flex: 1,
    },
    selectedOfferDiscount: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.discount,
        fontWeight: 'bold',
        marginHorizontal: tokens_1.spacing.sm,
    },
    selectedOfferDistance: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
    },
});
//# sourceMappingURL=MapScreen.js.map