import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Components
import { OfferCard } from '../../components/OfferCard';
import { Empty } from '../../components/Empty';

// State and Utils
import { useUser, useAppActions } from '../../state/appStore';
import { colors, spacing, typography } from '../../theme/tokens';
import { useRTL } from '../../utils/rtl';
import { track, EVENTS } from '../../analytics/track';
import { mockOffers } from '../../api/client';

export const SavedScreen: React.FC = () => {
  const { isRTL, rtlStyle } = useRTL();
  const user = useUser();
  const { toggleSaved } = useAppActions();
  
  const [savedOffers, setSavedOffers] = useState(mockOffers.filter(offer => 
    user.savedIds.includes(offer.id)
  ));

  useEffect(() => {
    track(EVENTS.SCREEN_VIEW, { screen: 'Saved' });
  }, []);

  useEffect(() => {
    // Update saved offers when user savedIds change
    setSavedOffers(mockOffers.filter(offer => 
      user.savedIds.includes(offer.id)
    ));
  }, [user.savedIds]);

  const handleOfferPress = (offer: any) => {
    track(EVENTS.OFFER_VIEW, { offerId: offer.id });
    // Navigate to offer detail
  };

  const handleOfferSave = (offer: any) => {
    toggleSaved(offer.id);
    track(EVENTS.OFFER_UNSAVE, { offerId: offer.id });
  };

  const handleOfferShare = (offer: any) => {
    track(EVENTS.OFFER_SHARE, { offerId: offer.id });
  };

  const handleRemoveAll = () => {
    user.savedIds.forEach(id => toggleSaved(id));
    track(EVENTS.OFFER_UNSAVE, { action: 'remove_all' });
  };

  const renderHeader = () => (
    <View style={[styles.header, rtlStyle(styles.header)]}>
      <View style={styles.headerContent}>
        <Text style={styles.title}>Saved Offers</Text>
        <Text style={styles.subtitle}>
          {savedOffers.length} saved offer{savedOffers.length !== 1 ? 's' : ''}
        </Text>
      </View>
      
      {savedOffers.length > 0 && (
        <TouchableOpacity
          style={styles.clearButton}
          onPress={handleRemoveAll}
          activeOpacity={0.7}
        >
          <Icon name="delete-outline" size={24} color={colors.discount} />
        </TouchableOpacity>
      )}
    </View>
  );

  const renderEmpty = () => (
    <Empty
      title="No saved offers"
      subtitle="Save offers you like to find them easily later"
      icon="heart-outline"
    />
  );

  const renderOffer = ({ item: offer }: { item: any }) => (
    <OfferCard
      offer={offer}
      onPress={handleOfferPress}
      onSave={handleOfferSave}
      onShare={handleOfferShare}
      style={styles.offerCard}
    />
  );

  const renderContent = () => {
    if (savedOffers.length === 0) {
      return renderEmpty();
    }

    return (
      <FlatList
        data={savedOffers}
        renderItem={renderOffer}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <View style={styles.container}>
      {renderHeader()}
      {renderContent()}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerContent: {
    flex: 1,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
  },
  clearButton: {
    padding: spacing.sm,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  offerCard: {
    marginBottom: spacing.lg,
  },
});
