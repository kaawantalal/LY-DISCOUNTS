import React from 'react';
import { View, StyleSheet } from 'react-native';

// Components
import { CartScreen } from '../src/components/Cart/CartScreen';

// Theme
import { colors } from '../src/theme/tokens';

export default function CartModal() {
  return (
    <View style={styles.container}>
      <CartScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
});
