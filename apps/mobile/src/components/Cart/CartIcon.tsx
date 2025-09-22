import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

// State
import { useCart } from '../../state/appStore';
import { colors, spacing, typography } from '../../theme/tokens';
import { useRTL } from '../../utils/rtl';

interface CartIconProps {
  onPress?: () => void;
  style?: any;
}

export const CartIcon: React.FC<CartIconProps> = ({ onPress, style }) => {
  const navigation = useNavigation();
  const { isRTL, rtlStyle } = useRTL();
  const cart = useCart();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      // Navigate to cart screen
      navigation.navigate('Cart' as any);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, rtlStyle(styles.container), style]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Icon name="cart" size={24} color={colors.text} />
      {cart.itemCount > 0 && (
        <View style={[styles.badge, rtlStyle(styles.badge)]}>
          <Text style={styles.badgeText}>
            {cart.itemCount > 99 ? '99+' : cart.itemCount}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    padding: spacing.xs,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.discount,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    ...typography.small,
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 10,
  },
});
