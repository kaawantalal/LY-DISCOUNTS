import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors, radius, spacing, typography } from '../theme/tokens';

interface CategoryChipProps {
  category: {
    id: string;
    name: string;
    icon: string;
  };
  selected?: boolean;
  onPress?: () => void;
  style?: any;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({
  category,
  selected = false,
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        selected && styles.selectedContainer,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Icon
        name={category.icon}
        size={16}
        color={selected ? colors.white : colors.textMuted}
        style={styles.icon}
      />
      <Text
        style={[
          styles.text,
          selected && styles.selectedText,
        ]}
      >
        {category.name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectedContainer: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  icon: {
    marginRight: spacing.xs,
  },
  text: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: '500',
  },
  selectedText: {
    color: colors.white,
  },
});
