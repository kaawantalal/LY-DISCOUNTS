import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useAppStore } from '../../state/appStore';

interface PaymentScreenProps {
  route: {
    params: {
      orderId: string;
    };
  };
  navigation: any;
}

export function PaymentScreen({ route, navigation }: PaymentScreenProps) {
  const { orderId } = route.params;
  const { orders, actions } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [paymentData, setPaymentData] = useState<any>(null);

  const order = orders.currentOrder;

  useEffect(() => {
    if (!order || order.id !== orderId) {
      actions.fetchOrder(orderId);
    }
  }, [orderId]);

  const handleStartPayment = async () => {
    if (!order) return;

    setLoading(true);
    try {
      const paymentIntent = await actions.startPayment(order.id);
      setPaymentData(paymentIntent);
      
      // In a real app, you would integrate with Stripe SDK here
      // For now, we'll simulate a successful payment
      Alert.alert(
        'Payment',
        'Payment integration would be implemented here with Stripe SDK',
        [
          {
            text: 'Simulate Success',
            onPress: () => simulatePaymentSuccess(),
          },
          {
            text: 'Cancel',
            style: 'cancel',
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to initialize payment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const simulatePaymentSuccess = () => {
    // Simulate successful payment
    Alert.alert(
      'Payment Successful!',
      'Your order has been confirmed and payment processed.',
      [
        {
          text: 'View Order',
          onPress: () => navigation.navigate('OrderDetail', { orderId: order.id }),
        },
      ]
    );
  };

  const handleCancelOrder = async () => {
    Alert.alert(
      'Cancel Order',
      'Are you sure you want to cancel this order?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            try {
              await actions.cancelOrder(order.id, 'User cancelled');
              navigation.goBack();
            } catch (error) {
              Alert.alert('Error', 'Failed to cancel order. Please try again.');
            }
          },
        },
      ]
    );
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Payment</Text>
        <Text style={styles.orderId}>Order #{order.id.slice(-8)}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.orderSummary}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>{order.subtotal.toFixed(2)} LYD</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax</Text>
            <Text style={styles.summaryValue}>{order.tax.toFixed(2)} LYD</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total</Text>
            <Text style={[styles.summaryValue, styles.totalValue]}>{order.total.toFixed(2)} LYD</Text>
          </View>
        </View>

        <View style={styles.fulfillmentInfo}>
          <Text style={styles.sectionTitle}>Delivery Information</Text>
          <Text style={styles.fulfillmentText}>
            Mode: {order.fulfillment.mode === 'delivery' ? 'Delivery' : 
                   order.fulfillment.mode === 'pickup' ? 'Pickup' : 'In-Store'}
          </Text>
          {order.fulfillment.address && (
            <Text style={styles.fulfillmentText}>
              Address: {order.fulfillment.address.street}, {order.fulfillment.address.city}
            </Text>
          )}
        </View>

        {paymentData && (
          <View style={styles.paymentInfo}>
            <Text style={styles.sectionTitle}>Payment Details</Text>
            <Text style={styles.paymentText}>Payment ID: {paymentData.paymentId}</Text>
            <Text style={styles.paymentText}>Amount: {paymentData.amount} {paymentData.currency}</Text>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.payButton, loading && styles.payButtonDisabled]}
          onPress={handleStartPayment}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.payButtonText}>Pay {order.total.toFixed(2)} LYD</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={handleCancelOrder}
        >
          <Text style={styles.cancelButtonText}>Cancel Order</Text>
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
