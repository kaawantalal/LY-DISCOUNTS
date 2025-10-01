import React from 'react';
import { View, StyleSheet } from 'react-native';

// Components
import { AuthGate } from '../src/screens/Auth/AuthGate';

// Theme
import { colors } from '../src/theme/tokens';

export default function AuthScreen() {
  return (
    <View style={styles.container}>
      <AuthGate />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
});
