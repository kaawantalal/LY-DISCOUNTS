import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// Simple demo of the LY Discounts app
const App = () => {
  const mockOffers = [
    {
      id: '1',
      title: '20% off Pizza',
      merchant: 'Demo Pizza Place',
      discount: 20,
      image: 'https://picsum.photos/seed/pizza/400/300',
      rating: 4.6,
      distance: '1.2km',
      timeLeft: '2h 30m'
    },
    {
      id: '2', 
      title: '30% off Coffee',
      merchant: 'Coffee Corner',
      discount: 30,
      image: 'https://picsum.photos/seed/coffee/400/300',
      rating: 4.8,
      distance: '0.8km',
      timeLeft: '1h 15m'
    },
    {
      id: '3',
      title: '50% off Movie Tickets',
      merchant: 'Cinema Plus',
      discount: 50,
      image: 'https://picsum.photos/seed/movie/400/300',
      rating: 4.5,
      distance: '2.1km',
      timeLeft: '4h 20m'
    }
  ];

  const OfferCard = ({ offer }) => (
    <TouchableOpacity style={styles.offerCard}>
      <Image source={{ uri: offer.image }} style={styles.offerImage} />
      <View style={styles.offerContent}>
        <View style={styles.offerHeader}>
          <Text style={styles.offerTitle}>{offer.title}</Text>
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{offer.discount}%</Text>
          </View>
        </View>
        <Text style={styles.merchantName}>{offer.merchant}</Text>
        <View style={styles.offerMeta}>
          <Text style={styles.rating}>⭐ {offer.rating}</Text>
          <Text style={styles.distance}>📍 {offer.distance}</Text>
          <Text style={styles.timeLeft}>⏰ {offer.timeLeft}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>LY Discounts</Text>
          <Text style={styles.headerSubtitle}>Find the best deals in Libya</Text>
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
          {['Food', 'Beverage', 'Shopping', 'Entertainment'].map((category, index) => (
            <TouchableOpacity key={index} style={styles.categoryChip}>
              <Text style={styles.categoryText}>{category}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Offers */}
        <ScrollView style={styles.offersContainer}>
          <Text style={styles.sectionTitle}>Near You</Text>
          {mockOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
          
          <Text style={styles.sectionTitle}>Trending</Text>
          {mockOffers.slice(0, 2).map((offer) => (
            <OfferCard key={`trending-${offer.id}`} offer={offer} />
          ))}
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          {['Home', 'Search', 'Map', 'Saved', 'Profile'].map((tab, index) => (
            <TouchableOpacity key={index} style={styles.navItem}>
              <Text style={[styles.navText, index === 0 && styles.navTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#1A73E8',
    padding: 20,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  categories: {
    backgroundColor: 'white',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  categoryChip: {
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  categoryText: {
    fontSize: 14,
    color: '#757575',
    fontWeight: '500',
  },
  offersContainer: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 16,
    marginTop: 8,
  },
  offerCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  offerImage: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  offerContent: {
    padding: 16,
  },
  offerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  offerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212121',
    flex: 1,
  },
  discountBadge: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  discountText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  merchantName: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 12,
  },
  offerMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rating: {
    fontSize: 12,
    color: '#757575',
  },
  distance: {
    fontSize: 12,
    color: '#757575',
  },
  timeLeft: {
    fontSize: 12,
    color: '#F9A825',
    fontWeight: '600',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingVertical: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  navText: {
    fontSize: 12,
    color: '#757575',
    fontWeight: '500',
  },
  navTextActive: {
    color: '#1A73E8',
  },
});

export default App;
