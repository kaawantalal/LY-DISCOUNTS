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
exports.OrderDetailScreen = OrderDetailScreen;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const appStore_1 = require("../../state/appStore");
function OrderDetailScreen({ route, navigation }) {
    const { orderId } = route.params;
    const { orders, actions } = (0, appStore_1.useAppStore)();
    const [loading, setLoading] = (0, react_1.useState)(false);
    const order = orders.currentOrder;
    (0, react_1.useEffect)(() => {
        if (!order || order.id !== orderId) {
            actions.fetchOrder(orderId);
        }
    }, [orderId]);
    const handleCancelOrder = async () => {
        if (!order)
            return;
        if (order.status !== 'PENDING') {
            react_native_1.Alert.alert('Cannot Cancel', 'This order cannot be cancelled.');
            return;
        }
        react_native_1.Alert.alert('Cancel Order', 'Are you sure you want to cancel this order?', [
            { text: 'No', style: 'cancel' },
            {
                text: 'Yes, Cancel',
                style: 'destructive',
                onPress: async () => {
                    setLoading(true);
                    try {
                        await actions.cancelOrder(order.id, 'User cancelled');
                        react_native_1.Alert.alert('Order Cancelled', 'Your order has been cancelled successfully.');
                    }
                    catch (error) {
                        react_native_1.Alert.alert('Error', 'Failed to cancel order. Please try again.');
                    }
                    finally {
                        setLoading(false);
                    }
                },
            },
        ]);
    };
    const handleTrackOrder = () => {
        if (!order)
            return;
        navigation.navigate('Tracking', { orderId: order.id });
    };
    const getStatusColor = (status) => {
        switch (status) {
            case 'PENDING': return '#ffc107';
            case 'PAID': return '#17a2b8';
            case 'PREPARING': return '#fd7e14';
            case 'OUT_FOR_DELIVERY': return '#007bff';
            case 'DELIVERED': return '#28a745';
            case 'CANCELLED': return '#dc3545';
            case 'REFUNDED': return '#6c757d';
            default: return '#6c757d';
        }
    };
    const getStatusText = (status) => {
        switch (status) {
            case 'PENDING': return 'Pending Payment';
            case 'PAID': return 'Paid';
            case 'PREPARING': return 'Preparing';
            case 'OUT_FOR_DELIVERY': return 'Out for Delivery';
            case 'DELIVERED': return 'Delivered';
            case 'CANCELLED': return 'Cancelled';
            case 'REFUNDED': return 'Refunded';
            default: return status;
        }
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
      <react_native_1.ScrollView style={styles.scrollView}>
        <react_native_1.View style={styles.header}>
          <react_native_1.Text style={styles.title}>Order Details</react_native_1.Text>
          <react_native_1.Text style={styles.orderId}>#{order.id.slice(-8)}</react_native_1.Text>
        </react_native_1.View>

        <react_native_1.View style={styles.statusCard}>
          <react_native_1.View style={styles.statusHeader}>
            <react_native_1.Text style={styles.statusLabel}>Status</react_native_1.Text>
            <react_native_1.View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) }]}>
              <react_native_1.Text style={styles.statusText}>{getStatusText(order.status)}</react_native_1.Text>
            </react_native_1.View>
          </react_native_1.View>
          
          <react_native_1.Text style={styles.orderDate}>
            Ordered on {new Date(order.createdAt).toLocaleDateString()}
          </react_native_1.Text>
          
          {order.paidAt && (<react_native_1.Text style={styles.orderDate}>
              Paid on {new Date(order.paidAt).toLocaleDateString()}
            </react_native_1.Text>)}
        </react_native_1.View>

        <react_native_1.View style={styles.section}>
          <react_native_1.Text style={styles.sectionTitle}>Items</react_native_1.Text>
          {order.items.map((item, index) => (<react_native_1.View key={index} style={styles.itemRow}>
              <react_native_1.View style={styles.itemInfo}>
                <react_native_1.Text style={styles.itemName}>{item.offer?.title || 'Item'}</react_native_1.Text>
                <react_native_1.Text style={styles.itemDetails}>
                  Qty: {item.qty} × {item.price.toFixed(2)} LYD
                </react_native_1.Text>
              </react_native_1.View>
              <react_native_1.Text style={styles.itemTotal}>{item.total.toFixed(2)} LYD</react_native_1.Text>
            </react_native_1.View>))}
        </react_native_1.View>

        <react_native_1.View style={styles.section}>
          <react_native_1.Text style={styles.sectionTitle}>Order Summary</react_native_1.Text>
          
          <react_native_1.View style={styles.summaryRow}>
            <react_native_1.Text style={styles.summaryLabel}>Subtotal</react_native_1.Text>
            <react_native_1.Text style={styles.summaryValue}>{order.subtotal.toFixed(2)} LYD</react_native_1.Text>
          </react_native_1.View>
          
          <react_native_1.View style={styles.summaryRow}>
            <react_native_1.Text style={styles.summaryLabel}>Tax</react_native_1.Text>
            <react_native_1.Text style={styles.summaryValue}>{order.tax.toFixed(2)} LYD</react_native_1.Text>
          </react_native_1.View>
          
          <react_native_1.View style={[styles.summaryRow, styles.totalRow]}>
            <react_native_1.Text style={styles.totalLabel}>Total</react_native_1.Text>
            <react_native_1.Text style={styles.totalValue}>{order.total.toFixed(2)} LYD</react_native_1.Text>
          </react_native_1.View>
        </react_native_1.View>

        <react_native_1.View style={styles.section}>
          <react_native_1.Text style={styles.sectionTitle}>Delivery Information</react_native_1.Text>
          <react_native_1.Text style={styles.deliveryText}>
            Mode: {order.fulfillment.mode === 'delivery' ? 'Delivery' :
            order.fulfillment.mode === 'pickup' ? 'Pickup' : 'In-Store'}
          </react_native_1.Text>
          {order.fulfillment.address && (<react_native_1.Text style={styles.deliveryText}>
              Address: {order.fulfillment.address.street}, {order.fulfillment.address.city}
            </react_native_1.Text>)}
        </react_native_1.View>

        {order.payments && order.payments.length > 0 && (<react_native_1.View style={styles.section}>
            <react_native_1.Text style={styles.sectionTitle}>Payment Information</react_native_1.Text>
            {order.payments.map((payment, index) => (<react_native_1.View key={index} style={styles.paymentRow}>
                <react_native_1.Text style={styles.paymentText}>
                  {payment.provider} - {payment.status}
                </react_native_1.Text>
                <react_native_1.Text style={styles.paymentText}>
                  {payment.amount} {payment.currency}
                </react_native_1.Text>
              </react_native_1.View>))}
          </react_native_1.View>)}
      </react_native_1.ScrollView>

      <react_native_1.View style={styles.footer}>
        {order.status === 'PENDING' && (<react_native_1.TouchableOpacity style={[styles.cancelButton, loading && styles.cancelButtonDisabled]} onPress={handleCancelOrder} disabled={loading}>
            {loading ? (<react_native_1.ActivityIndicator color="#dc3545"/>) : (<react_native_1.Text style={styles.cancelButtonText}>Cancel Order</react_native_1.Text>)}
          </react_native_1.TouchableOpacity>)}

        {(order.status === 'OUT_FOR_DELIVERY' || order.status === 'PREPARING') && (<react_native_1.TouchableOpacity style={styles.trackButton} onPress={handleTrackOrder}>
            <react_native_1.Text style={styles.trackButtonText}>Track Order</react_native_1.Text>
          </react_native_1.TouchableOpacity>)}
      </react_native_1.View>
    </react_native_1.SafeAreaView>);
}
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    scrollView: {
        flex: 1,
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
    statusCard: {
        backgroundColor: 'white',
        margin: 16,
        padding: 16,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#007bff',
    },
    statusHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    statusLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#212529',
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
    },
    orderDate: {
        fontSize: 14,
        color: '#6c757d',
        marginBottom: 4,
    },
    section: {
        backgroundColor: 'white',
        marginHorizontal: 16,
        marginBottom: 16,
        padding: 16,
        borderRadius: 8,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#212529',
        marginBottom: 12,
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f8f9fa',
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '500',
        color: '#212529',
    },
    itemDetails: {
        fontSize: 14,
        color: '#6c757d',
        marginTop: 2,
    },
    itemTotal: {
        fontSize: 16,
        fontWeight: '600',
        color: '#212529',
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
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
    totalRow: {
        borderTopWidth: 1,
        borderTopColor: '#e9ecef',
        marginTop: 8,
        paddingTop: 16,
    },
    totalLabel: {
        fontSize: 18,
        fontWeight: '600',
        color: '#212529',
    },
    totalValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#28a745',
    },
    deliveryText: {
        fontSize: 14,
        color: '#6c757d',
        marginBottom: 4,
    },
    paymentRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    paymentText: {
        fontSize: 14,
        color: '#6c757d',
    },
    footer: {
        backgroundColor: 'white',
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#e9ecef',
    },
    cancelButton: {
        backgroundColor: 'transparent',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#dc3545',
    },
    cancelButtonDisabled: {
        opacity: 0.6,
    },
    cancelButtonText: {
        color: '#dc3545',
        fontSize: 16,
        fontWeight: '500',
    },
    trackButton: {
        backgroundColor: '#007bff',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    trackButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
    },
});
//# sourceMappingURL=OrderDetailScreen.js.map