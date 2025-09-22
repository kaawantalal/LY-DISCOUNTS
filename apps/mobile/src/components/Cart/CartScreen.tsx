import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

// Components
import { CartItem } from './CartItem';
import { Empty } from '../Empty';
import { ListSkeleton } from '../Skeletons';

// State
import { useCart, useAppActions } from '../../state/appStore';
import { colors, spacing, typography } from '../../theme/tokens';
import { useRTL } from '../../utils/rtl';
import { track, EVENTS } from '../../analytics/track';

export const CartScreen: React.FC = () => {
  const navigation = useNavigation();
  const { isRTL, rtlStyle } = useRTL();
  const cart = useCart();
  const { fetchCart, updateCartItem, removeFromCart, clearCart, createOrder, initiatePayment } = useAppActions();

  const [isCheckingOut, setIsCheckingOut] = useState(false);

  useEffect(() => {
    fetchCart();
    track(EVENTS.SCREEN_VIEW, { screen: 'Cart' });
  }, [fetchCart]);

  const handleQuantityChange = async (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(itemId);
    } else {
      await updateCartItem(itemId, quantity);
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => removeFromCart(itemId) },
      ]
    );
  };

  const handleClearCart = () => {
    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all items from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: clearCart },
      ]
    );
  };

  const handleCheckout = async () => {
    if (cart.items.length === 0) return;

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
      track(EVENTS.ORDER_CREATE, { orderId, total: cart.total });

      // Initiate payment
      const paymentUrl = await initiatePayment(orderId);
      track(EVENTS.PAYMENT_INITIATE, { orderId, paymentUrl });

      // Open payment URL
      const supported = await Linking.canOpenURL(paymentUrl);
      if (supported) {
        await Linking.openURL(paymentUrl);
      } else {
        Alert.alert('Error', 'Cannot open payment link');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to process checkout. Please try again.');
      console.warn('Checkout error:', error);
    } finally {
      setIsCheckingOut(false);
    }
  };

  const renderHeader = () => (
    <View style={[styles.header, rtlStyle(styles.header)]}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
        activeOpacity={0.7}
      >
        <Icon name={isRTL ? 'arrow-right' : 'arrow-left'} size={24} color={colors.text} />
      </TouchableOpacity>
      
      <Text style={styles.headerTitle}>Shopping Cart</Text>
      
      {cart.items.length > 0 && (
        <TouchableOpacity
          style={styles.clearButton}
          onPress={handleClearCart}
          activeOpacity={0.7}
        >
          <Text style={styles.clearButtonText}>Clear</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderCartItems = () => {
    if (cart.loading) {
      return <ListSkeleton count={3} />;
    }

    if (cart.items.length === 0) {
      return (
        <Empty
          title="Your cart is empty"
          subtitle="Add some items to get started"
          icon="cart-outline"
        />
      );
    }

    return (
      <ScrollView style={styles.itemsContainer} showsVerticalScrollIndicator={false}>
        {cart.items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onQuantityChange={handleQuantityChange}
            onRemove={handleRemoveItem}
          />
        ))}
      </ScrollView>
    );
  };

  const renderFooter = () => {
    if (cart.items.length === 0) return null;

    return (
      <View style={[styles.footer, rtlStyle(styles.footer)]}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>${cart.total.toFixed(2)}</Text>
        </View>
        
        <TouchableOpacity
          style={[styles.checkoutButton, isCheckingOut && styles.checkoutButtonDisabled]}
          onPress={handleCheckout}
          disabled={isCheckingOut}
          activeOpacity={0.7}
        >
          <Text style={styles.checkoutButtonText}>
            {isCheckingOut ? 'Processing...' : 'Checkout'}
          </Text>
          <Icon name="arrow-right" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {renderHeader()}
      {renderCartItems()}
      {renderFooter()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: spacing.xs,
    marginRight: spacing.sm,
  },
  headerTitle: {
    ...typography.h2,
    color: colors.text,
    flex: 1,
  },
  clearButton: {
    padding: spacing.xs,
  },
  clearButtonText: {
    ...typography.caption,
    color: colors.discount,
    fontWeight: '600',
  },
  itemsContainer: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  footer: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  totalLabel: {
    ...typography.h3,
    color: colors.text,
  },
  totalAmount: {
    ...typography.h2,
    color: colors.primary,
    fontWeight: 'bold',
  },
  checkoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: 8,
  },
  checkoutButtonDisabled: {
    backgroundColor: colors.textMuted,
  },
  checkoutButtonText: {
    ...typography.button,
    color: colors.white,
    marginRight: spacing.sm,
  },
});
