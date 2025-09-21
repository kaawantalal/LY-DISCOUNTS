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
exports.SavedScreen = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
// Components
const OfferCard_1 = require("../../components/OfferCard");
const Empty_1 = require("../../components/Empty");
// State and Utils
const appStore_1 = require("../../state/appStore");
const tokens_1 = require("../../theme/tokens");
const rtl_1 = require("../../utils/rtl");
const track_1 = require("../../analytics/track");
const client_1 = require("../../api/client");
const SavedScreen = () => {
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const user = (0, appStore_1.useUser)();
    const { toggleSaved } = (0, appStore_1.useAppActions)();
    const [savedOffers, setSavedOffers] = (0, react_1.useState)(client_1.mockOffers.filter(offer => user.savedIds.includes(offer.id)));
    (0, react_1.useEffect)(() => {
        (0, track_1.track)(track_1.EVENTS.SCREEN_VIEW, { screen: 'Saved' });
    }, []);
    (0, react_1.useEffect)(() => {
        // Update saved offers when user savedIds change
        setSavedOffers(client_1.mockOffers.filter(offer => user.savedIds.includes(offer.id)));
    }, [user.savedIds]);
    const handleOfferPress = (offer) => {
        (0, track_1.track)(track_1.EVENTS.OFFER_VIEW, { offerId: offer.id });
        // Navigate to offer detail
    };
    const handleOfferSave = (offer) => {
        toggleSaved(offer.id);
        (0, track_1.track)(track_1.EVENTS.OFFER_UNSAVE, { offerId: offer.id });
    };
    const handleOfferShare = (offer) => {
        (0, track_1.track)(track_1.EVENTS.OFFER_SHARE, { offerId: offer.id });
    };
    const handleRemoveAll = () => {
        user.savedIds.forEach(id => toggleSaved(id));
        (0, track_1.track)(track_1.EVENTS.OFFER_UNSAVE, { action: 'remove_all' });
    };
    const renderHeader = () => (<react_native_1.View style={[styles.header, rtlStyle(styles.header)]}>
      <react_native_1.View style={styles.headerContent}>
        <react_native_1.Text style={styles.title}>Saved Offers</react_native_1.Text>
        <react_native_1.Text style={styles.subtitle}>
          {savedOffers.length} saved offer{savedOffers.length !== 1 ? 's' : ''}
        </react_native_1.Text>
      </react_native_1.View>
      
      {savedOffers.length > 0 && (<react_native_1.TouchableOpacity style={styles.clearButton} onPress={handleRemoveAll} activeOpacity={0.7}>
          <MaterialCommunityIcons_1.default name="delete-outline" size={24} color={tokens_1.colors.discount}/>
        </react_native_1.TouchableOpacity>)}
    </react_native_1.View>);
    const renderEmpty = () => (<Empty_1.Empty title="No saved offers" subtitle="Save offers you like to find them easily later" icon="heart-outline"/>);
    const renderOffer = ({ item: offer }) => (<OfferCard_1.OfferCard offer={offer} onPress={handleOfferPress} onSave={handleOfferSave} onShare={handleOfferShare} style={styles.offerCard}/>);
    const renderContent = () => {
        if (savedOffers.length === 0) {
            return renderEmpty();
        }
        return (<react_native_1.FlatList data={savedOffers} renderItem={renderOffer} keyExtractor={(item) => item.id} contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}/>);
    };
    return (<react_native_1.View style={styles.container}>
      {renderHeader()}
      {renderContent()}
    </react_native_1.View>);
};
exports.SavedScreen = SavedScreen;
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: tokens_1.colors.bgLight,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: tokens_1.spacing.lg,
        paddingVertical: tokens_1.spacing.lg,
        backgroundColor: tokens_1.colors.white,
        borderBottomWidth: 1,
        borderBottomColor: tokens_1.colors.border,
    },
    headerContent: {
        flex: 1,
    },
    title: {
        ...tokens_1.typography.h1,
        color: tokens_1.colors.text,
        marginBottom: tokens_1.spacing.xs,
    },
    subtitle: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
    },
    clearButton: {
        padding: tokens_1.spacing.sm,
    },
    listContent: {
        paddingHorizontal: tokens_1.spacing.lg,
        paddingTop: tokens_1.spacing.lg,
    },
    offerCard: {
        marginBottom: tokens_1.spacing.lg,
    },
});
//# sourceMappingURL=SavedScreen.js.map