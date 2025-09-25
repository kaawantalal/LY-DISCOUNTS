import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from 'react-native';
import { useAppStore } from '../../state/appStore';
import { CartItem } from '../../components/Cart/CartItem';
import { Empty } from '../../components/Empty';
import { ErrorView } from '../../components/ErrorView';

export function CartScreen({ navigation }: any) {
  const { cart, actions } = useAppStore();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (cart.items.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart before checkout.');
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
        mode: 'delivery' as const,
        address: {
          street: '123 Main St',
          city: 'Tripoli',
          country: 'Libya',
        },
      };

      const order = await actions.createOrder(items, fulfillment);
      
      // Navigate to payment screen
      navigation.navigate('Payment', { orderId: order.id });
    } catch (error) {
      Alert.alert('Error', 'Failed to create order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      await actions.removeFromCart(itemId);
    } else {
      await actions.updateCartItem(itemId, quantity);
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => actions.removeFromCart(itemId) },
      ]
    );
  };

  const renderCartItem = ({ item }: { item: any }) => (
    <CartItem
      item={item}
      onUpdateQuantity={(quantity) => handleUpdateQuantity(item.id, quantity)}
      onRemove={() => handleRemoveItem(item.id)}
    />
  );

  if (cart.error) {
    return (
      <SafeAreaView style={styles.container}>
        <ErrorView
          message={cart.error}
          onRetry={() => actions.fetchCart()}
        />
      </SafeAreaView>
    );
  }

  if (cart.items.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <Empty
          icon="🛒"
          title="Your cart is empty"
          message="Add some offers to get started"
          actionText="Browse Offers"
          onAction={() => navigation.navigate('Home')}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Shopping Cart</Text>
        <Text style={styles.itemCount}>{cart.itemCount} items</Text>
      </View>

      <FlatList
        data={cart.items}
        renderItem={renderCartItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>{cart.total.toFixed(2)} LYD</Text>
        </View>

        <TouchableOpacity
          style={[styles.checkoutButton, loading && styles.checkoutButtonDisabled]}
          onPress={handleCheckout}
          disabled={loading}
        >
          <Text style={styles.checkoutButtonText}>
            {loading ? 'Processing...' : 'Proceed to Checkout'}
          </Text>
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
