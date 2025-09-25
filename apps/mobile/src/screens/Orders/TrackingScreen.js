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
exports.TrackingScreen = TrackingScreen;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const appStore_1 = require("../../state/appStore");
function TrackingScreen({ route, navigation }) {
    const { orderId } = route.params;
    const { orders, actions } = (0, appStore_1.useAppStore)();
    const [trackingData, setTrackingData] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(false);
    const order = orders.currentOrder;
    (0, react_1.useEffect)(() => {
        if (!order || order.id !== orderId) {
            actions.fetchOrder(orderId);
        }
    }, [orderId]);
    (0, react_1.useEffect)(() => {
        if (order && order.fulfillments && order.fulfillments.length > 0) {
            fetchTrackingData();
        }
    }, [order]);
    const fetchTrackingData = async () => {
        if (!order)
            return;
        setLoading(true);
        try {
            // In a real app, this would call the fulfillment API
            // For now, we'll simulate tracking data
            const mockTrackingData = {
                orderId: order.id,
                trackingId: 'TRK123456789',
                status: order.fulfillments?.[0]?.status || 'OUT_FOR_DELIVERY',
                eta: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
                currentLocation: {
                    address: 'Distribution Center, Tripoli',
                    coordinates: { lat: 32.8872, lng: 13.1913 },
                },
                estimatedDelivery: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
                updates: [
                    {
                        id: '1',
                        status: 'ACCEPTED',
                        message: 'Order accepted by merchant',
                        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
                        location: 'Merchant Location',
                    },
                    {
                        id: '2',
                        status: 'PREPARING',
                        message: 'Order is being prepared',
                        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
                        location: 'Merchant Location',
                    },
                    {
                        id: '3',
                        status: 'OUT_FOR_DELIVERY',
                        message: 'Order is out for delivery',
                        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
                        location: 'Distribution Center',
                    },
                ],
            };
            setTrackingData(mockTrackingData);
        }
        catch (error) {
            react_native_1.Alert.alert('Error', 'Failed to fetch tracking information.');
        }
        finally {
            setLoading(false);
        }
    };
    const getStatusColor = (status) => {
        switch (status) {
            case 'PENDING': return '#ffc107';
            case 'ACCEPTED': return '#17a2b8';
            case 'PREPARING': return '#fd7e14';
            case 'OUT_FOR_DELIVERY': return '#007bff';
            case 'DELIVERED': return '#28a745';
            case 'FAILED': return '#dc3545';
            case 'CANCELLED': return '#6c757d';
            default: return '#6c757d';
        }
    };
    const getStatusText = (status) => {
        switch (status) {
            case 'PENDING': return 'Pending';
            case 'ACCEPTED': return 'Accepted';
            case 'PREPARING': return 'Preparing';
            case 'OUT_FOR_DELIVERY': return 'Out for Delivery';
            case 'DELIVERED': return 'Delivered';
            case 'FAILED': return 'Failed';
            case 'CANCELLED': return 'Cancelled';
            default: return status;
        }
    };
    const formatTime = (timestamp) => {
        return new Date(timestamp).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };
    const formatDate = (timestamp) => {
        return new Date(timestamp).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
        });
    };
    if (!order) {
        return (<react_native_1.SafeAreaView style={styles.container}>
        <react_native_1.View style={styles.loadingContainer}>
          <react_native_1.ActivityIndicator size="large" color="#007bff"/>
          <react_native_1.Text style={styles.loadingText}>Loading order...</react_native_1.Text>
        </react_native_1.View>
      </react_native_1.SafeAreaView>);
    }
    if (loading) {
        return (<react_native_1.SafeAreaView style={styles.container}>
        <react_native_1.View style={styles.loadingContainer}>
          <react_native_1.ActivityIndicator size="large" color="#007bff"/>
          <react_native_1.Text style={styles.loadingText}>Loading tracking information...</react_native_1.Text>
        </react_native_1.View>
      </react_native_1.SafeAreaView>);
    }
    return (<react_native_1.SafeAreaView style={styles.container}>
      <react_native_1.ScrollView style={styles.scrollView}>
        <react_native_1.View style={styles.header}>
          <react_native_1.Text style={styles.title}>Track Your Order</react_native_1.Text>
          <react_native_1.Text style={styles.orderId}>#{order.id.slice(-8)}</react_native_1.Text>
        </react_native_1.View>

        {trackingData && (<>
            <react_native_1.View style={styles.statusCard}>
              <react_native_1.View style={styles.statusHeader}>
                <react_native_1.Text style={styles.statusLabel}>Current Status</react_native_1.Text>
                <react_native_1.View style={[styles.statusBadge, { backgroundColor: getStatusColor(trackingData.status) }]}>
                  <react_native_1.Text style={styles.statusText}>{getStatusText(trackingData.status)}</react_native_1.Text>
                </react_native_1.View>
              </react_native_1.View>
              
              {trackingData.trackingId && (<react_native_1.Text style={styles.trackingId}>
                  Tracking ID: {trackingData.trackingId}
                </react_native_1.Text>)}
              
              {trackingData.eta && (<react_native_1.Text style={styles.eta}>
                  Estimated delivery: {formatDate(trackingData.eta)} at {formatTime(trackingData.eta)}
                </react_native_1.Text>)}
            </react_native_1.View>

            {trackingData.currentLocation && (<react_native_1.View style={styles.section}>
                <react_native_1.Text style={styles.sectionTitle}>Current Location</react_native_1.Text>
                <react_native_1.Text style={styles.locationText}>
                  {trackingData.currentLocation.address}
                </react_native_1.Text>
              </react_native_1.View>)}

            <react_native_1.View style={styles.section}>
              <react_native_1.Text style={styles.sectionTitle}>Delivery Progress</react_native_1.Text>
              
              {trackingData.updates && trackingData.updates.map((update, index) => (<react_native_1.View key={update.id} style={styles.updateItem}>
                  <react_native_1.View style={styles.updateIndicator}>
                    <react_native_1.View style={[styles.updateDot, { backgroundColor: getStatusColor(update.status) }]}/>
                    {index < trackingData.updates.length - 1 && <react_native_1.View style={styles.updateLine}/>}
                  </react_native_1.View>
                  
                  <react_native_1.View style={styles.updateContent}>
                    <react_native_1.Text style={styles.updateMessage}>{update.message}</react_native_1.Text>
                    <react_native_1.Text style={styles.updateLocation}>{update.location}</react_native_1.Text>
                    <react_native_1.Text style={styles.updateTime}>
                      {formatDate(update.timestamp)} at {formatTime(update.timestamp)}
                    </react_native_1.Text>
                  </react_native_1.View>
                </react_native_1.View>))}
            </react_native_1.View>
          </>)}

        {!trackingData && (<react_native_1.View style={styles.noTrackingContainer}>
            <react_native_1.Text style={styles.noTrackingText}>
              Tracking information is not available yet.
            </react_native_1.Text>
            <react_native_1.TouchableOpacity style={styles.refreshButton} onPress={fetchTrackingData}>
              <react_native_1.Text style={styles.refreshButtonText}>Refresh</react_native_1.Text>
            </react_native_1.TouchableOpacity>
          </react_native_1.View>)}
      </react_native_1.ScrollView>

      <react_native_1.View style={styles.footer}>
        <react_native_1.TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <react_native_1.Text style={styles.backButtonText}>Back to Order</react_native_1.Text>
        </react_native_1.TouchableOpacity>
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
    trackingId: {
        fontSize: 14,
        color: '#6c757d',
        marginBottom: 4,
    },
    eta: {
        fontSize: 14,
        color: '#28a745',
        fontWeight: '500',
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
        marginBottom: 16,
    },
    locationText: {
        fontSize: 16,
        color: '#6c757d',
    },
    updateItem: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    updateIndicator: {
        alignItems: 'center',
        marginRight: 16,
    },
    updateDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    updateLine: {
        width: 2,
        height: 40,
        backgroundColor: '#e9ecef',
        marginTop: 4,
    },
    updateContent: {
        flex: 1,
    },
    updateMessage: {
        fontSize: 16,
        fontWeight: '500',
        color: '#212529',
        marginBottom: 4,
    },
    updateLocation: {
        fontSize: 14,
        color: '#6c757d',
        marginBottom: 2,
    },
    updateTime: {
        fontSize: 12,
        color: '#6c757d',
    },
    noTrackingContainer: {
        backgroundColor: 'white',
        margin: 16,
        padding: 32,
        borderRadius: 8,
        alignItems: 'center',
    },
    noTrackingText: {
        fontSize: 16,
        color: '#6c757d',
        textAlign: 'center',
        marginBottom: 16,
    },
    refreshButton: {
        backgroundColor: '#007bff',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
    },
    refreshButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
    },
    footer: {
        backgroundColor: 'white',
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#e9ecef',
    },
    backButton: {
        backgroundColor: '#6c757d',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    backButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
    },
});
//# sourceMappingURL=TrackingScreen.js.map