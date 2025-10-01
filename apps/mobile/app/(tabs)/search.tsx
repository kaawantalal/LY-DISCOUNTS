import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

// Components
import { SearchScreen } from '../../src/screens/Search/SearchScreen';

// State
import { useUser } from '../../src/state/appStore';

// Theme
import { colors } from '../../src/theme/tokens';

export default function SearchTab() {
  const router = useRouter();
  const user = useUser();

  useEffect(() => {
    // Redirect to auth if user is not logged in
    if (!user.id) {
      router.replace('/auth');
    }
  }, [user.id, router]);

  if (!user.id) {
    return null;
  }

  return (
    <View style={styles.container}>
      <SearchScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
});
