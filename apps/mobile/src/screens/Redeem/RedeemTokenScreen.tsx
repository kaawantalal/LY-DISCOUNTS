import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ActivityIndicator,
  Animated,
  Dimensions,
} from 'react-native';
import { useAppStore } from '../../state/appStore';
import QRCode from 'react-native-qrcode-svg';

interface RedeemTokenScreenProps {
  route: {
    params: {
      offerId: string;
      storeId?: string;
    };
  };
  navigation: any;
}

const { width } = Dimensions.get('window');

export function RedeemTokenScreen({ route, navigation }: RedeemTokenScreenProps) {
  const { offerId, storeId } = route.params;
  const { redemption, actions } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    if (redemption.status === 'confirmed') {
      setShowSuccess(true);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [redemption.status]);

  useEffect(() => {
    if (redemption.expiresAt) {
      const interval = setInterval(() => {
        const now = Date.now();
        const remaining = Math.max(0, redemption.expiresAt - now);
        setTimeLeft(Math.ceil(remaining / 1000));

        if (remaining <= 0) {
          clearInterval(interval);
          actions.clearRedemption();
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [redemption.expiresAt]);

  const handleCreateRedemption = async () => {
    setLoading(true);
    try {
      await actions.createRedemption(offerId, storeId);
    } catch (error) {
      Alert.alert('Error', 'Failed to create redemption token. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    actions.clearRedemption();
    navigation.goBack();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusColor = () => {
    if (timeLeft <= 10) return '#dc3545';
    if (timeLeft <= 30) return '#ffc107';
    return '#28a745';
  };

  if (showSuccess) {
    return (
      <SafeAreaView style={styles.container}>
        <Animated.View style={[styles.successContainer, { opacity: fadeAnim }]}>
          <Text style={styles.successIcon}>✅</Text>
          <Text style={styles.successTitle}>Redeemed Successfully!</Text>
          <Text style={styles.successMessage}>
            Your offer has been redeemed. Thank you for using LY Discounts!
          </Text>
          <TouchableOpacity
            style={styles.successButton}
            onPress={handleClose}
          >
            <Text style={styles.successButtonText}>Done</Text>
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>
    );
  }

  if (redemption.status === 'idle') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Get Your Code</Text>
          <Text style={styles.subtitle}>
            Generate a QR code to redeem your offer in-store
          </Text>
        </View>

        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>📱</Text>
          </View>

          <Text style={styles.description}>
            Tap the button below to generate your redemption code. You'll have 60 seconds to show it to the merchant.
          </Text>

          <TouchableOpacity
            style={[styles.generateButton, loading && styles.generateButtonDisabled]}
            onPress={handleCreateRedemption}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.generateButtonText}>Generate Code</Text>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.closeButton}
          onPress={handleClose}
        >
          <Text style={styles.closeButtonText}>Cancel</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (redemption.status === 'pending') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Show This Code</Text>
          <Text style={styles.subtitle}>
            Present this QR code to the merchant to redeem your offer
          </Text>
        </View>

        <View style={styles.content}>
          <View style={styles.qrContainer}>
            <QRCode
              value={redemption.token || ''}
              size={width * 0.6}
              color="#000000"
              backgroundColor="#FFFFFF"
            />
          </View>

          <View style={styles.codeContainer}>
            <Text style={styles.codeLabel}>Or use this code:</Text>
            <Text style={styles.codeText}>
              {redemption.token?.slice(-6) || 'N/A'}
            </Text>
          </View>

          <View style={styles.timerContainer}>
            <Text style={styles.timerLabel}>Time remaining:</Text>
            <Text style={[styles.timerText, { color: getStatusColor() }]}>
              {formatTime(timeLeft)}
            </Text>
          </View>

          <Text style={styles.instructions}>
            Show this QR code or the 6-digit code to the merchant. The code will expire automatically.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.closeButton}
          onPress={handleClose}
        >
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (redemption.status === 'expired') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Code Expired</Text>
          <Text style={styles.subtitle}>
            Your redemption code has expired
          </Text>
        </View>

        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>⏰</Text>
          </View>

          <Text style={styles.description}>
            The redemption code has expired. You can generate a new one if needed.
          </Text>

          <TouchableOpacity
            style={styles.generateButton}
            onPress={handleCreateRedemption}
          >
            <Text style={styles.generateButtonText}>Generate New Code</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.closeButton}
          onPress={handleClose}
        >
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  icon: {
    fontSize: 64,
  },
  description: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  generateButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 200,
  },
  generateButtonDisabled: {
    backgroundColor: '#6c757d',
  },
  generateButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  qrContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  codeContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  codeLabel: {
    fontSize: 16,
    color: '#6c757d',
    marginBottom: 8,
  },
  codeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#212529',
    letterSpacing: 4,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  timerLabel: {
    fontSize: 16,
    color: '#6c757d',
    marginBottom: 4,
  },
  timerText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  instructions: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 20,
  },
  closeButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  closeButtonText: {
    color: '#6c757d',
    fontSize: 16,
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6c757d',
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  successIcon: {
    fontSize: 80,
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#28a745',
    marginBottom: 16,
    textAlign: 'center',
  },
  successMessage: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  successButton: {
    backgroundColor: '#28a745',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
  },
  successButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
