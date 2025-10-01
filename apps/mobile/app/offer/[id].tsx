import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

// Components
import { OfferDetailScreen } from '../../src/screens/Offer/OfferDetailScreen';

// Theme
import { colors } from '../../src/theme/tokens';

export default function OfferDetailModal() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.container}>
      <OfferDetailScreen offerId={id} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
});
