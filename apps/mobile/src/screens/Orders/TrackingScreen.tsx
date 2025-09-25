import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useAppStore } from '../../state/appStore';

interface TrackingScreenProps {
  route: {
    params: {
      orderId: string;
    };
  };
  navigation: any;
}

export function TrackingScreen({ route, navigation }: TrackingScreenProps) {
  const { orderId } = route.params;
  const { orders, actions } = useAppStore();
  const [trackingData, setTrackingData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const order = orders.currentOrder;

  useEffect(() => {
    if (!order || order.id !== orderId) {
      actions.fetchOrder(orderId);
    }
  }, [orderId]);

  useEffect(() => {
    if (order && order.fulfillments && order.fulfillments.length > 0) {
      fetchTrackingData();
    }
  }, [order]);

  const fetchTrackingData = async () => {
    if (!order) return;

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
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch tracking information.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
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

  const getStatusText = (status: string) => {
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

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007bff" />
          <Text style={styles.loadingText}>Loading order...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007bff" />
          <Text style={styles.loadingText}>Loading tracking information...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Track Your Order</Text>
          <Text style={styles.orderId}>#{order.id.slice(-8)}</Text>
        </View>

        {trackingData && (
          <>
            <View style={styles.statusCard}>
              <View style={styles.statusHeader}>
                <Text style={styles.statusLabel}>Current Status</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(trackingData.status) }]}>
                  <Text style={styles.statusText}>{getStatusText(trackingData.status)}</Text>
                </View>
              </View>
              
              {trackingData.trackingId && (
                <Text style={styles.trackingId}>
                  Tracking ID: {trackingData.trackingId}
                </Text>
              )}
              
              {trackingData.eta && (
                <Text style={styles.eta}>
                  Estimated delivery: {formatDate(trackingData.eta)} at {formatTime(trackingData.eta)}
                </Text>
              )}
            </View>

            {trackingData.currentLocation && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Current Location</Text>
                <Text style={styles.locationText}>
                  {trackingData.currentLocation.address}
                </Text>
              </View>
            )}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Delivery Progress</Text>
              
              {trackingData.updates && trackingData.updates.map((update: any, index: number) => (
                <View key={update.id} style={styles.updateItem}>
                  <View style={styles.updateIndicator}>
                    <View style={[styles.updateDot, { backgroundColor: getStatusColor(update.status) }]} />
                    {index < trackingData.updates.length - 1 && <View style={styles.updateLine} />}
                  </View>
                  
                  <View style={styles.updateContent}>
                    <Text style={styles.updateMessage}>{update.message}</Text>
                    <Text style={styles.updateLocation}>{update.location}</Text>
                    <Text style={styles.updateTime}>
                      {formatDate(update.timestamp)} at {formatTime(update.timestamp)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}

        {!trackingData && (
          <View style={styles.noTrackingContainer}>
            <Text style={styles.noTrackingText}>
              Tracking information is not available yet.
            </Text>
            <TouchableOpacity
              style={styles.refreshButton}
              onPress={fetchTrackingData}
            >
              <Text style={styles.refreshButtonText}>Refresh</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Back to Order</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
