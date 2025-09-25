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
exports.CartScreen = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const native_1 = require("@react-navigation/native");
// Components
const CartItem_1 = require("./CartItem");
const Empty_1 = require("../Empty");
const Skeletons_1 = require("../Skeletons");
// State
const appStore_1 = require("../../state/appStore");
const tokens_1 = require("../../theme/tokens");
const rtl_1 = require("../../utils/rtl");
const track_1 = require("../../analytics/track");
const CartScreen = () => {
    const navigation = (0, native_1.useNavigation)();
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const cart = (0, appStore_1.useCart)();
    const { fetchCart, updateCartItem, removeFromCart, clearCart, createOrder, initiatePayment } = (0, appStore_1.useAppActions)();
    const [isCheckingOut, setIsCheckingOut] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        fetchCart();
        (0, track_1.track)(track_1.EVENTS.SCREEN_VIEW, { screen: 'Cart' });
    }, [fetchCart]);
    const handleQuantityChange = async (itemId, quantity) => {
        if (quantity <= 0) {
            await removeFromCart(itemId);
        }
        else {
            await updateCartItem(itemId, quantity);
        }
    };
    const handleRemoveItem = async (itemId) => {
        react_native_1.Alert.alert('Remove Item', 'Are you sure you want to remove this item from your cart?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Remove', style: 'destructive', onPress: () => removeFromCart(itemId) },
        ]);
    };
    const handleClearCart = () => {
        react_native_1.Alert.alert('Clear Cart', 'Are you sure you want to remove all items from your cart?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Clear', style: 'destructive', onPress: clearCart },
        ]);
    };
    const handleCheckout = async () => {
        if (cart.items.length === 0)
            return;
        setIsCheckingOut(true);
        try {
            // Create order
            const orderData = {
                items: cart.items.map(item => ({
                    offerId: item.offerId,
                    variantId: item.variantId,
                    quantity: item.quantity,
                })),
                paymentMethod: 'tlink',
            };
            const orderId = await createOrder(orderData);
            (0, track_1.track)(track_1.EVENTS.ORDER_CREATE, { orderId, total: cart.total });
            // Initiate payment
            const paymentUrl = await initiatePayment(orderId);
            (0, track_1.track)(track_1.EVENTS.PAYMENT_INITIATE, { orderId, paymentUrl });
            // Open payment URL
            const supported = await react_native_1.Linking.canOpenURL(paymentUrl);
            if (supported) {
                await react_native_1.Linking.openURL(paymentUrl);
            }
            else {
                react_native_1.Alert.alert('Error', 'Cannot open payment link');
            }
        }
        catch (error) {
            react_native_1.Alert.alert('Error', 'Failed to process checkout. Please try again.');
            console.warn('Checkout error:', error);
        }
        finally {
            setIsCheckingOut(false);
        }
    };
    const renderHeader = () => (<react_native_1.View style={[styles.header, rtlStyle(styles.header)]}>
      <react_native_1.TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()} activeOpacity={0.7}>
        <MaterialCommunityIcons_1.default name={isRTL ? 'arrow-right' : 'arrow-left'} size={24} color={tokens_1.colors.text}/>
      </react_native_1.TouchableOpacity>
      
      <react_native_1.Text style={styles.headerTitle}>Shopping Cart</react_native_1.Text>
      
      {cart.items.length > 0 && (<react_native_1.TouchableOpacity style={styles.clearButton} onPress={handleClearCart} activeOpacity={0.7}>
          <react_native_1.Text style={styles.clearButtonText}>Clear</react_native_1.Text>
        </react_native_1.TouchableOpacity>)}
    </react_native_1.View>);
    const renderCartItems = () => {
        if (cart.loading) {
            return <Skeletons_1.ListSkeleton count={3}/>;
        }
        if (cart.items.length === 0) {
            return (<Empty_1.Empty title="Your cart is empty" subtitle="Add some items to get started" icon="cart-outline"/>);
        }
        return (<react_native_1.ScrollView style={styles.itemsContainer} showsVerticalScrollIndicator={false}>
        {cart.items.map((item) => (<CartItem_1.CartItem key={item.id} item={item} onQuantityChange={handleQuantityChange} onRemove={handleRemoveItem}/>))}
      </react_native_1.ScrollView>);
    };
    const renderFooter = () => {
        if (cart.items.length === 0)
            return null;
        return (<react_native_1.View style={[styles.footer, rtlStyle(styles.footer)]}>
        <react_native_1.View style={styles.totalContainer}>
          <react_native_1.Text style={styles.totalLabel}>Total</react_native_1.Text>
          <react_native_1.Text style={styles.totalAmount}>${cart.total.toFixed(2)}</react_native_1.Text>
        </react_native_1.View>
        
        <react_native_1.TouchableOpacity style={[styles.checkoutButton, isCheckingOut && styles.checkoutButtonDisabled]} onPress={handleCheckout} disabled={isCheckingOut} activeOpacity={0.7}>
          <react_native_1.Text style={styles.checkoutButtonText}>
            {isCheckingOut ? 'Processing...' : 'Checkout'}
          </react_native_1.Text>
          <MaterialCommunityIcons_1.default name="arrow-right" size={20} color={tokens_1.colors.white}/>
        </react_native_1.TouchableOpacity>
      </react_native_1.View>);
    };
    return (<react_native_1.View style={styles.container}>
      {renderHeader()}
      {renderCartItems()}
      {renderFooter()}
    </react_native_1.View>);
};
exports.CartScreen = CartScreen;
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
    backButton: {
        padding: tokens_1.spacing.xs,
        marginRight: tokens_1.spacing.sm,
    },
    headerTitle: {
        ...tokens_1.typography.h2,
        color: tokens_1.colors.text,
        flex: 1,
    },
    clearButton: {
        padding: tokens_1.spacing.xs,
    },
    clearButtonText: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.discount,
        fontWeight: '600',
    },
    itemsContainer: {
        flex: 1,
        paddingHorizontal: tokens_1.spacing.md,
    },
    footer: {
        backgroundColor: tokens_1.colors.white,
        paddingHorizontal: tokens_1.spacing.md,
        paddingVertical: tokens_1.spacing.md,
        borderTopWidth: 1,
        borderTopColor: tokens_1.colors.border,
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: tokens_1.spacing.md,
    },
    totalLabel: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.text,
    },
    totalAmount: {
        ...tokens_1.typography.h2,
        color: tokens_1.colors.primary,
        fontWeight: 'bold',
    },
    checkoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: tokens_1.colors.primary,
        paddingVertical: tokens_1.spacing.md,
        borderRadius: 8,
    },
    checkoutButtonDisabled: {
        backgroundColor: tokens_1.colors.textMuted,
    },
    checkoutButtonText: {
        ...tokens_1.typography.button,
        color: tokens_1.colors.white,
        marginRight: tokens_1.spacing.sm,
    },
});
//# sourceMappingURL=CartScreen.js.map