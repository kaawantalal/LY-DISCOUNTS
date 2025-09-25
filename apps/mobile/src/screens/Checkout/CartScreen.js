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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartScreen = CartScreen;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const appStore_1 = require("../../state/appStore");
const CartItem_1 = require("../../components/Cart/CartItem");
const Empty_1 = require("../../components/Empty");
const ErrorView_1 = require("../../components/ErrorView");
function CartScreen({ navigation }) {
    const { cart, actions } = (0, appStore_1.useAppStore)();
    const [loading, setLoading] = (0, react_1.useState)(false);
    const handleCheckout = async () => {
        if (cart.items.length === 0) {
            react_native_1.Alert.alert('Empty Cart', 'Please add items to your cart before checkout.');
            return;
        }
        setLoading(true);
        try {
            // Convert cart items to order items
            const items = cart.items.map(item => ({
                offerId: item.offerId,
                qty: item.quantity,
            }));
            // For now, default to delivery mode
            const fulfillment = {
                mode: 'delivery',
                address: {
                    street: '123 Main St',
                    city: 'Tripoli',
                    country: 'Libya',
                },
            };
            const order = await actions.createOrder(items, fulfillment);
            // Navigate to payment screen
            navigation.navigate('Payment', { orderId: order.id });
        }
        catch (error) {
            react_native_1.Alert.alert('Error', 'Failed to create order. Please try again.');
        }
        finally {
            setLoading(false);
        }
    };
    const handleUpdateQuantity = async (itemId, quantity) => {
        if (quantity <= 0) {
            await actions.removeFromCart(itemId);
        }
        else {
            await actions.updateCartItem(itemId, quantity);
        }
    };
    const handleRemoveItem = async (itemId) => {
        react_native_1.Alert.alert('Remove Item', 'Are you sure you want to remove this item from your cart?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Remove', style: 'destructive', onPress: () => actions.removeFromCart(itemId) },
        ]);
    };
    const renderCartItem = ({ item }) => (<CartItem_1.CartItem item={item} onUpdateQuantity={(quantity) => handleUpdateQuantity(item.id, quantity)} onRemove={() => handleRemoveItem(item.id)}/>);
    if (cart.error) {
        return (<react_native_1.SafeAreaView style={styles.container}>
        <ErrorView_1.ErrorView message={cart.error} onRetry={() => actions.fetchCart()}/>
      </react_native_1.SafeAreaView>);
    }
    if (cart.items.length === 0) {
        return (<react_native_1.SafeAreaView style={styles.container}>
        <Empty_1.Empty icon="🛒" title="Your cart is empty" message="Add some offers to get started" actionText="Browse Offers" onAction={() => navigation.navigate('Home')}/>
      </react_native_1.SafeAreaView>);
    }
    return (<react_native_1.SafeAreaView style={styles.container}>
      <react_native_1.View style={styles.header}>
        <react_native_1.Text style={styles.title}>Shopping Cart</react_native_1.Text>
        <react_native_1.Text style={styles.itemCount}>{cart.itemCount} items</react_native_1.Text>
      </react_native_1.View>

      <react_native_1.FlatList data={cart.items} renderItem={renderCartItem} keyExtractor={(item) => item.id} style={styles.list} contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}/>

      <react_native_1.View style={styles.footer}>
        <react_native_1.View style={styles.totalContainer}>
          <react_native_1.Text style={styles.totalLabel}>Total</react_native_1.Text>
          <react_native_1.Text style={styles.totalAmount}>{cart.total.toFixed(2)} LYD</react_native_1.Text>
        </react_native_1.View>

        <react_native_1.TouchableOpacity style={[styles.checkoutButton, loading && styles.checkoutButtonDisabled]} onPress={handleCheckout} disabled={loading}>
          <react_native_1.Text style={styles.checkoutButtonText}>
            {loading ? 'Processing...' : 'Proceed to Checkout'}
          </react_native_1.Text>
        </react_native_1.TouchableOpacity>
      </react_native_1.View>
    </react_native_1.SafeAreaView>);
}
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#212529',
    },
    itemCount: {
        fontSize: 16,
        color: '#6c757d',
    },
    list: {
        flex: 1,
    },
    listContent: {
        padding: 20,
    },
    footer: {
        backgroundColor: 'white',
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#e9ecef',
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    totalLabel: {
        fontSize: 18,
        fontWeight: '600',
        color: '#212529',
    },
    totalAmount: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#28a745',
    },
    checkoutButton: {
        backgroundColor: '#007bff',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    checkoutButtonDisabled: {
        backgroundColor: '#6c757d',
    },
    checkoutButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '600',
    },
});
//# sourceMappingURL=CartScreen.js.map