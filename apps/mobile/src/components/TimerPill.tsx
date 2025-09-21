import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../theme/tokens';
import { formatTimeRemaining, isExpiringSoon, getTimeColor } from '../utils/time';

interface TimerPillProps {
  endTime: string | Date;
  style?: any;
}

export const TimerPill: React.FC<TimerPillProps> = ({
  endTime,
  style,
}) => {
  const [timeRemaining, setTimeRemaining] = useState(formatTimeRemaining(endTime));
  const [isExpiring, setIsExpiring] = useState(isExpiringSoon(endTime));

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = formatTimeRemaining(endTime);
      const expiring = isExpiringSoon(endTime);
      
      setTimeRemaining(remaining);
      setIsExpiring(expiring);
      
      // Clear interval if expired
      if (remaining === '00:00') {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  const backgroundColor = isExpiring ? colors.discount : colors.accent;
  const textColor = colors.white;

  return (
    <View style={[styles.container, { backgroundColor }, style]}>
      <Text style={[styles.text, { color: textColor }]}>
        {timeRemaining}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius / 2,
    minWidth: 60,
    alignItems: 'center',
  },
  text: {
    ...typography.small,
    fontWeight: 'bold',
  },
});
