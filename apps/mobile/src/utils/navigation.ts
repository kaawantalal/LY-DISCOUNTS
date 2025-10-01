import { router } from 'expo-router';

export const navigation = {
  // Tab navigation
  goToHome: () => router.push('/(tabs)'),
  goToSearch: () => router.push('/(tabs)/search'),
  goToMap: () => router.push('/(tabs)/map'),
  goToSaved: () => router.push('/(tabs)/saved'),
  goToProfile: () => router.push('/(tabs)/profile'),
  
  // Modal navigation
  goToAuth: () => router.push('/auth'),
  goToCart: () => router.push('/cart'),
  goToOffer: (offerId: string) => router.push(`/offer/${offerId}`),
  
  // Navigation helpers
  goBack: () => router.back(),
  replace: (path: string) => router.replace(path),
  dismiss: () => router.dismiss(),
  
  // Auth flow
  goToAuthAndReplace: () => router.replace('/auth'),
  goToMainApp: () => router.replace('/(tabs)'),
};
