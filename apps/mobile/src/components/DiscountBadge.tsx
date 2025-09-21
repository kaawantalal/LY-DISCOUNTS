import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors, radius, spacing, typography } from '../theme/tokens';

interface DiscountBadgeProps {
  discount: number;
  size?: 'small' | 'medium' | 'large';
  style?: any;
}

export const DiscountBadge: React.FC<DiscountBadgeProps> = ({
  discount,
  size = 'medium',
  style,
}) => {
  const sizeStyles = {
    small: {
      container: styles.smallContainer,
      text: styles.smallText,
      icon: 12,
    },
    medium: {
      container: styles.mediumContainer,
      text: styles.mediumText,
      icon: 16,
    },
    large: {
      container: styles.largeContainer,
      text: styles.largeText,
      icon: 20,
    },
  };

  const currentSize = sizeStyles[size];

  return (
    <View style={[currentSize.container, style]}>
      <Icon
        name="percent"
        size={currentSize.icon}
        color={colors.white}
        style={styles.icon}
      />
      <Text style={[currentSize.text, styles.text]}>
        {discount}%
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  smallContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.discount,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: radius / 2,
    minWidth: 40,
  },
  mediumContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.discount,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius / 2,
    minWidth: 50,
  },
  largeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.discount,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius / 2,
    minWidth: 60,
  },
  icon: {
    marginRight: 2,
  },
  text: {
    color: colors.white,
    fontWeight: 'bold',
  },
  smallText: {
    ...typography.small,
    fontWeight: 'bold',
  },
  mediumText: {
    ...typography.caption,
    fontWeight: 'bold',
  },
  largeText: {
    ...typography.body,
    fontWeight: 'bold',
  },
});
