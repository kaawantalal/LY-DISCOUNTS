import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { useAppStore } from '../state/appStore';

export const OfflineBanner: React.FC = () => {
  const networkState = useAppStore(state => state.net);

  if (networkState.online) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        متصل بلا إنترنت - سيتم المزامنة عند عودة الاتصال
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFA500',
    padding: 12,
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
});




