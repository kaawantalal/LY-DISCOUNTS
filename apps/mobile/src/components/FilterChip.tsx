import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// State and Utils
import { useSelection, useTaxonomy, useAppActions } from '../state/appStore';
import { colors, spacing, typography } from '../theme/tokens';
import { useRTL } from '../utils/rtl';
import { track, EVENTS } from '../analytics/track';

interface FilterChipProps {
  onPress?: () => void;
  style?: any;
}

export const FilterChip: React.FC<FilterChipProps> = ({ onPress, style }) => {
  const { isRTL, rtlStyle } = useRTL();
  const selection = useSelection();
  const taxonomy = useTaxonomy();
  const { clearSelection } = useAppActions();

  const getFilterText = () => {
    if (!selection.categoryId && !selection.kind) {
      return null;
    }

    const parts = [selection.root];
    
    if (selection.kind) {
      parts.push(selection.kind === 'products' ? 'Products' : 'Services');
    }
    
    if (selection.categoryId) {
      const node = taxonomy[selection.categoryId];
      if (node) {
        parts.push(node.title);
      }
    }

    return parts.join(' › ');
  };

  const handlePress = () => {
    if (onPress) {
      onPress();
    }
  };

  const handleClear = () => {
    clearSelection();
    track(EVENTS.CATEGORY_CLEAR, {});
  };

  const filterText = getFilterText();
  
  if (!filterText) {
    return null;
  }

  return (
    <View style={[styles.container, rtlStyle(styles.container), style]}>
      <TouchableOpacity
        style={[styles.chip, rtlStyle(styles.chip)]}
        onPress={handlePress}
        activeOpacity={0.7}
      >
        <Icon name="filter" size={16} color={colors.primary} />
        <Text style={styles.chipText} numberOfLines={1}>
          {filterText}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.clearButton, rtlStyle(styles.clearButton)]}
        onPress={handleClear}
        activeOpacity={0.7}
      >
        <Icon name="close" size={16} color={colors.textMuted} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.primary,
    flex: 1,
    marginRight: spacing.xs,
  },
  chipText: {
    ...typography.caption,
    color: colors.primary,
    marginLeft: spacing.xs,
    fontWeight: '600',
  },
  clearButton: {
    padding: spacing.xs,
  },
});
