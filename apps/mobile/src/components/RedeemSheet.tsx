import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Dimensions,
  Animated,
} from 'react-native';
import LottieView from 'lottie-react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors, radius, spacing, typography, elevation } from '../theme/tokens';
import { useRedeem, useAppActions } from '../state/appStore';
import { track, EVENTS } from '../analytics/track';

const { height } = Dimensions.get('window');

interface RedeemSheetProps {
  visible: boolean;
  onClose: () => void;
}

export const RedeemSheet: React.FC<RedeemSheetProps> = ({
  visible,
  onClose,
}) => {
  const redeem = useRedeem();
  const { confirmRedeem, cancelRedeem } = useAppActions();
  const [countdown, setCountdown] = useState(60);
  const [showSuccess, setShowSuccess] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    } else {
      scaleAnim.setValue(0);
    }
  }, [visible, scaleAnim]);

  useEffect(() => {
    if (redeem.status === 'pending' && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [redeem.status, countdown]);

  const handleGenerateQR = () => {
    track(EVENTS.OFFER_REDEEM_START, { offerId: redeem.activeOfferId });
    // The actual redeem start is handled by the parent component
  };

  const handleConfirm = () => {
    track(EVENTS.OFFER_REDEEM_CONFIRM, { offerId: redeem.activeOfferId });
    setShowSuccess(true);
    confirmRedeem();
    
    // Auto close after success animation
    setTimeout(() => {
      onClose();
      setShowSuccess(false);
      setCountdown(60);
    }, 3000);
  };

  const handleCancel = () => {
    track(EVENTS.OFFER_REDEEM_CANCEL, { offerId: redeem.activeOfferId });
    cancelRedeem();
    onClose();
    setCountdown(60);
  };

  const renderContent = () => {
    if (showSuccess) {
      return (
        <View style={styles.successContainer}>
          <LottieView
            source={require('../assets/lottie/redeem_success.json')}
            autoPlay
            loop={false}
            style={styles.successAnimation}
          />
          <Text style={styles.successTitle}>Redeemed!</Text>
          <Text style={styles.successSubtitle}>
            Your discount has been applied
          </Text>
        </View>
      );
    }

    switch (redeem.status) {
      case 'idle':
        return (
          <View style={styles.content}>
            <View style={styles.header}>
              <Icon name="qrcode" size={48} color={colors.primary} />
              <Text style={styles.title}>Generate QR Code</Text>
              <Text style={styles.subtitle}>
                Show this QR code to the merchant to redeem your discount
              </Text>
            </View>
            
            <View style={styles.qrPlaceholder}>
              <Icon name="qrcode" size={120} color={colors.border} />
              <Text style={styles.qrText}>QR Code will appear here</Text>
            </View>
            
            <TouchableOpacity
              style={styles.generateButton}
              onPress={handleGenerateQR}
              activeOpacity={0.8}
            >
              <Text style={styles.generateButtonText}>Generate QR</Text>
            </TouchableOpacity>
          </View>
        );

      case 'pending':
        return (
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.spinnerContainer}>
                <Icon name="loading" size={48} color={colors.primary} />
              </View>
              <Text style={styles.title}>QR Code Generated</Text>
              <Text style={styles.subtitle}>
                Show this to the merchant. Code expires in:
              </Text>
            </View>
            
            <View style={styles.qrContainer}>
              <View style={styles.qrCode}>
                <Icon name="qrcode" size={120} color={colors.primary} />
              </View>
              <Text style={styles.tokenText}>
                Code: {redeem.tokenId}
              </Text>
            </View>
            
            <View style={styles.countdownContainer}>
              <Text style={styles.countdownText}>
                {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')}
              </Text>
            </View>
            
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={handleCancel}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleConfirm}
                activeOpacity={0.8}
              >
                <Text style={styles.confirmButtonText}>Confirm Use</Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.sheet,
            {
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {renderContent()}
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radius * 2,
    borderTopRightRadius: radius * 2,
    maxHeight: height * 0.8,
    paddingBottom: spacing.xl,
  },
  content: {
    padding: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h2,
    color: colors.text,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 24,
  },
  qrPlaceholder: {
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.bgLight,
    borderRadius: radius,
    marginBottom: spacing.lg,
  },
  qrText: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
  qrContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  qrCode: {
    padding: spacing.lg,
    backgroundColor: colors.bgLight,
    borderRadius: radius,
    marginBottom: spacing.md,
  },
  tokenText: {
    ...typography.caption,
    color: colors.textMuted,
    fontFamily: 'monospace',
  },
  countdownContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  countdownText: {
    ...typography.h1,
    color: colors.discount,
    fontFamily: 'monospace',
  },
  generateButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radius,
    alignItems: 'center',
  },
  generateButtonText: {
    ...typography.h3,
    color: colors.white,
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: colors.bgLight,
    paddingVertical: spacing.md,
    borderRadius: radius,
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  cancelButtonText: {
    ...typography.h3,
    color: colors.textMuted,
    fontWeight: '600',
  },
  confirmButton: {
    flex: 1,
    backgroundColor: colors.success,
    paddingVertical: spacing.md,
    borderRadius: radius,
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  confirmButtonText: {
    ...typography.h3,
    color: colors.white,
    fontWeight: 'bold',
  },
  spinnerContainer: {
    transform: [{ rotate: '0deg' }],
  },
  successContainer: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  successAnimation: {
    width: 200,
    height: 200,
  },
  successTitle: {
    ...typography.h1,
    color: colors.success,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  successSubtitle: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
