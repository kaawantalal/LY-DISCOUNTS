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
exports.PaymentScreen = PaymentScreen;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const appStore_1 = require("../../state/appStore");
function PaymentScreen({ route, navigation }) {
    const { orderId } = route.params;
    const { orders, actions } = (0, appStore_1.useAppStore)();
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [paymentData, setPaymentData] = (0, react_1.useState)(null);
    const order = orders.currentOrder;
    (0, react_1.useEffect)(() => {
        if (!order || order.id !== orderId) {
            actions.fetchOrder(orderId);
        }
    }, [orderId]);
    const handleStartPayment = async () => {
        if (!order)
            return;
        setLoading(true);
        try {
            const paymentIntent = await actions.startPayment(order.id);
            setPaymentData(paymentIntent);
            // In a real app, you would integrate with Stripe SDK here
            // For now, we'll simulate a successful payment
            react_native_1.Alert.alert('Payment', 'Payment integration would be implemented here with Stripe SDK', [
                {
                    text: 'Simulate Success',
                    onPress: () => simulatePaymentSuccess(),
                },
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
            ]);
        }
        catch (error) {
            react_native_1.Alert.alert('Error', 'Failed to initialize payment. Please try again.');
        }
        finally {
            setLoading(false);
        }
    };
    const simulatePaymentSuccess = () => {
        // Simulate successful payment
        react_native_1.Alert.alert('Payment Successful!', 'Your order has been confirmed and payment processed.', [
            {
                text: 'View Order',
                onPress: () => navigation.navigate('OrderDetail', { orderId: order.id }),
            },
        ]);
    };
    const handleCancelOrder = async () => {
        react_native_1.Alert.alert('Cancel Order', 'Are you sure you want to cancel this order?', [
            { text: 'No', style: 'cancel' },
            {
                text: 'Yes, Cancel',
                style: 'destructive',
                onPress: async () => {
                    try {
                        await actions.cancelOrder(order.id, 'User cancelled');
                        navigation.goBack();
                    }
                    catch (error) {
                        react_native_1.Alert.alert('Error', 'Failed to cancel order. Please try again.');
                    }
                },
            },
        ]);
    };
    if (!order) {
        return (<react_native_1.SafeAreaView style={styles.container}>
        <react_native_1.View style={styles.loadingContainer}>
          <react_native_1.ActivityIndicator size="large" color="#007bff"/>
          <react_native_1.Text style={styles.loadingText}>Loading order...</react_native_1.Text>
        </react_native_1.View>
      </react_native_1.SafeAreaView>);
    }
    return (<react_native_1.SafeAreaView style={styles.container}>
      <react_native_1.View style={styles.header}>
        <react_native_1.Text style={styles.title}>Payment</react_native_1.Text>
        <react_native_1.Text style={styles.orderId}>Order #{order.id.slice(-8)}</react_native_1.Text>
      </react_native_1.View>

      <react_native_1.View style={styles.content}>
        <react_native_1.View style={styles.orderSummary}>
          <react_native_1.Text style={styles.sectionTitle}>Order Summary</react_native_1.Text>
          
          <react_native_1.View style={styles.summaryRow}>
            <react_native_1.Text style={styles.summaryLabel}>Subtotal</react_native_1.Text>
            <react_native_1.Text style={styles.summaryValue}>{order.subtotal.toFixed(2)} LYD</react_native_1.Text>
          </react_native_1.View>
          
          <react_native_1.View style={styles.summaryRow}>
            <react_native_1.Text style={styles.summaryLabel}>Tax</react_native_1.Text>
            <react_native_1.Text style={styles.summaryValue}>{order.tax.toFixed(2)} LYD</react_native_1.Text>
          </react_native_1.View>
          
          <react_native_1.View style={styles.summaryRow}>
            <react_native_1.Text style={styles.summaryLabel}>Total</react_native_1.Text>
            <react_native_1.Text style={[styles.summaryValue, styles.totalValue]}>{order.total.toFixed(2)} LYD</react_native_1.Text>
          </react_native_1.View>
        </react_native_1.View>

        <react_native_1.View style={styles.fulfillmentInfo}>
          <react_native_1.Text style={styles.sectionTitle}>Delivery Information</react_native_1.Text>
          <react_native_1.Text style={styles.fulfillmentText}>
            Mode: {order.fulfillment.mode === 'delivery' ? 'Delivery' :
            order.fulfillment.mode === 'pickup' ? 'Pickup' : 'In-Store'}
          </react_native_1.Text>
          {order.fulfillment.address && (<react_native_1.Text style={styles.fulfillmentText}>
              Address: {order.fulfillment.address.street}, {order.fulfillment.address.city}
            </react_native_1.Text>)}
        </react_native_1.View>

        {paymentData && (<react_native_1.View style={styles.paymentInfo}>
            <react_native_1.Text style={styles.sectionTitle}>Payment Details</react_native_1.Text>
            <react_native_1.Text style={styles.paymentText}>Payment ID: {paymentData.paymentId}</react_native_1.Text>
            <react_native_1.Text style={styles.paymentText}>Amount: {paymentData.amount} {paymentData.currency}</react_native_1.Text>
          </react_native_1.View>)}
      </react_native_1.View>

      <react_native_1.View style={styles.footer}>
        <react_native_1.TouchableOpacity style={[styles.payButton, loading && styles.payButtonDisabled]} onPress={handleStartPayment} disabled={loading}>
          {loading ? (<react_native_1.ActivityIndicator color="white"/>) : (<react_native_1.Text style={styles.payButtonText}>Pay {order.total.toFixed(2)} LYD</react_native_1.Text>)}
        </react_native_1.TouchableOpacity>

        <react_native_1.TouchableOpacity style={styles.cancelButton} onPress={handleCancelOrder}>
          <react_native_1.Text style={styles.cancelButtonText}>Cancel Order</react_native_1.Text>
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
        backgroundColor: 'white',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#212529',
    },
    orderId: {
        fontSize: 14,
        color: '#6c757d',
        marginTop: 4,
    },
    content: {
        flex: 1,
        padding: 20,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: '#6c757d',
    },
    orderSummary: {
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#212529',
        marginBottom: 12,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    summaryLabel: {
        fontSize: 16,
        color: '#6c757d',
    },
    summaryValue: {
        fontSize: 16,
        fontWeight: '500',
        color: '#212529',
    },
    totalValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#28a745',
    },
    fulfillmentInfo: {
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
    },
    fulfillmentText: {
        fontSize: 14,
        color: '#6c757d',
        marginBottom: 4,
    },
    paymentInfo: {
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
    },
    paymentText: {
        fontSize: 14,
        color: '#6c757d',
        marginBottom: 4,
    },
    footer: {
        backgroundColor: 'white',
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#e9ecef',
    },
    payButton: {
        backgroundColor: '#28a745',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 12,
    },
    payButtonDisabled: {
        backgroundColor: '#6c757d',
    },
    payButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '600',
    },
    cancelButton: {
        backgroundColor: 'transparent',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#dc3545',
    },
    cancelButtonText: {
        color: '#dc3545',
        fontSize: 16,
        fontWeight: '500',
    },
});
//# sourceMappingURL=PaymentScreen.js.map