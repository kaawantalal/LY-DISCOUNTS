import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Components
import { OfferCard } from '../../components/OfferCard';
import { FilterChip } from '../../components/FilterChip';
import { Empty } from '../../components/Empty';

// State and Utils
import { useOffers } from '../../state/appStore';
import { colors, spacing, typography } from '../../theme/tokens';
import { useRTL } from '../../utils/rtl';
import { track, EVENTS } from '../../analytics/track';
import { mockOffers } from '../../api/client';

const { width, height } = Dimensions.get('window');

export const MapScreen: React.FC = () => {
  const { isRTL, rtlStyle } = useRTL();
  const offers = useOffers();
  
  const [selectedOffer, setSelectedOffer] = useState(mockOffers[0]);
  const [mapRegion, setMapRegion] = useState({
    latitude: 32.8872,
    longitude: 13.1913,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  useEffect(() => {
    track(EVENTS.SCREEN_VIEW, { screen: 'Map' });
  }, []);

  const handleMarkerPress = (offer: any) => {
    setSelectedOffer(offer);
    track(EVENTS.MAP_PIN_TAP, { offerId: offer.id });
  };

  const handleOfferPress = (offer: any) => {
    // Navigate to offer detail
    track(EVENTS.OFFER_VIEW, { offerId: offer.id });
  };

  const renderMap = () => (
    <View style={styles.mapContainer}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        region={mapRegion}
        onRegionChangeComplete={setMapRegion}
      >
        {mockOffers.map((offer) => (
          <Marker
            key={offer.id}
            coordinate={{
              latitude: 32.8872 + (Math.random() - 0.5) * 0.1,
              longitude: 13.1913 + (Math.random() - 0.5) * 0.1,
            }}
            onPress={() => handleMarkerPress(offer)}
          >
            <View style={styles.markerContainer}>
              <View style={styles.marker}>
                <Text style={styles.markerText}>{offer.discountPercent}%</Text>
              </View>
            </View>
          </Marker>
        ))}
      </MapView>
    </View>
  );

  const renderOfferCarousel = () => (
    <View style={styles.carouselContainer}>
      <View style={styles.carouselHeader}>
        <Text style={styles.carouselTitle}>Nearby Offers</Text>
        <Text style={styles.carouselSubtitle}>
          {mockOffers.length} offers found
        </Text>
      </View>
      
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carouselContent}
      >
        {mockOffers.map((offer) => (
          <View key={offer.id} style={styles.carouselItem}>
            <OfferCard
              offer={offer}
              onPress={handleOfferPress}
              style={styles.carouselOfferCard}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const renderSelectedOffer = () => {
    if (!selectedOffer) return null;

    return (
      <View style={styles.selectedOfferContainer}>
        <View style={styles.selectedOfferHeader}>
          <Text style={styles.selectedOfferTitle}>{selectedOffer.title}</Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSelectedOffer(null as any)}
          >
            <Icon name="close" size={24} color={colors.textMuted} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.selectedOfferContent}>
          <Text style={styles.selectedOfferMerchant}>
            {selectedOffer.merchant?.name || 'Demo Merchant'}
          </Text>
          <Text style={styles.selectedOfferDiscount}>
            {selectedOffer.discountPercent}% off
          </Text>
          <Text style={styles.selectedOfferDistance}>
            {selectedOffer.distanceKm.toFixed(1)}km away
          </Text>
        </View>
      </View>
    );
  };

  if (offers.loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading map...</Text>
      </View>
    );
  }

  if (offers.error) {
    return (
      <Empty
        title="Map unavailable"
        subtitle="Unable to load the map. Please check your connection."
        icon="map-outline"
      />
    );
  }

  return (
    <View style={styles.container}>
      <FilterChip style={styles.filterChip} />
      {renderMap()}
      {renderOfferCarousel()}
      {selectedOffer && renderSelectedOffer()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
  },
  filterChip: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    right: spacing.md,
    zIndex: 1000,
  },
  mapContainer: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  markerContainer: {
    alignItems: 'center',
  },
  marker: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 16,
    minWidth: 40,
    alignItems: 'center',
  },
  markerText: {
    ...typography.small,
    color: colors.white,
    fontWeight: 'bold',
  },
  carouselContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: spacing.md,
    maxHeight: height * 0.4,
  },
  carouselHeader: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  carouselTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  carouselSubtitle: {
    ...typography.caption,
    color: colors.textMuted,
  },
  carouselContent: {
    paddingHorizontal: spacing.lg,
  },
  carouselItem: {
    marginRight: spacing.md,
  },
  carouselOfferCard: {
    width: width * 0.7,
  },
  selectedOfferContainer: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing.md,
    ...colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  selectedOfferHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  selectedOfferTitle: {
    ...typography.h3,
    color: colors.text,
    flex: 1,
    marginRight: spacing.sm,
  },
  closeButton: {
    padding: spacing.xs,
  },
  selectedOfferContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedOfferMerchant: {
    ...typography.caption,
    color: colors.textMuted,
    flex: 1,
  },
  selectedOfferDiscount: {
    ...typography.caption,
    color: colors.discount,
    fontWeight: 'bold',
    marginHorizontal: spacing.sm,
  },
  selectedOfferDistance: {
    ...typography.caption,
    color: colors.textMuted,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...typography.body,
    color: colors.textMuted,
  },
});
