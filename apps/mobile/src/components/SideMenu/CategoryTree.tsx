import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Types
import { CategoryNode, CategorySelection } from '../../state/appStore';
import { colors, spacing, typography } from '../../theme/tokens';
import { useRTL } from '../../utils/rtl';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface CategoryTreeProps {
  title: string;
  kind: 'products' | 'services';
  nodeIds: string[];
  taxonomy: Record<string, CategoryNode>;
  selection: CategorySelection;
  onKindChange: (kind: 'products' | 'services') => void;
  onCategorySelect: (id: string, title: string, level: 'category' | 'subcategory') => void;
}

interface CategoryItemProps {
  node: CategoryNode;
  taxonomy: Record<string, CategoryNode>;
  selection: CategorySelection;
  level: number;
  onCategorySelect: (id: string, title: string, level: 'category' | 'subcategory') => void;
}

const CategoryItem: React.FC<CategoryItemProps> = ({
  node,
  taxonomy,
  selection,
  level,
  onCategorySelect,
}) => {
  const { isRTL, rtlStyle } = useRTL();
  const [isExpanded, setIsExpanded] = useState(false);
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const hasChildren = node.children && node.children.length > 0;
  const isSelected = selection.categoryId === node.id;
  const isCategory = node.type === 'category';
  const isSubcategory = node.type === 'subcategory';

  const handlePress = () => {
    if (hasChildren) {
      // Toggle expansion
      const newExpanded = !isExpanded;
      setIsExpanded(newExpanded);
      
      // Animate chevron rotation
      Animated.timing(rotateAnim, {
        toValue: newExpanded ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
      
      // Animate layout
      LayoutAnimation.configureNext({
        duration: 200,
        create: { type: 'easeInEaseOut', property: 'opacity' },
        update: { type: 'easeInEaseOut' },
        delete: { type: 'easeInEaseOut', property: 'opacity' },
      });
    } else {
      // Select category/subcategory
      const level = isSubcategory ? 'subcategory' : 'category';
      onCategorySelect(node.id, node.title, level);
    }
  };

  const chevronRotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '90deg'],
  });

  const getItemStyle = () => {
    const baseStyle = [
      styles.categoryItem,
      { paddingLeft: spacing.md + (level * spacing.md) },
      rtlStyle({ paddingLeft: spacing.md + (level * spacing.md) }),
    ];

    if (isSelected) {
      baseStyle.push(styles.categoryItemSelected);
    }

    return baseStyle;
  };

  const getTextStyle = () => {
    const baseStyle = [
      styles.categoryText,
      isSubcategory && styles.subcategoryText,
    ];

    if (isSelected) {
      baseStyle.push(styles.categoryTextSelected);
    }

    return baseStyle;
  };

  return (
    <View>
      <TouchableOpacity
        style={getItemStyle()}
        onPress={handlePress}
        activeOpacity={0.7}
      >
        <View style={styles.categoryItemContent}>
          {hasChildren && (
            <Animated.View style={{ transform: [{ rotate: chevronRotation }] }}>
              <Icon
                name={isRTL ? 'chevron-left' : 'chevron-right'}
                size={16}
                color={colors.textMuted}
              />
            </Animated.View>
          )}
          
          <Text style={getTextStyle()}>{node.title}</Text>
          
          {isSelected && (
            <Icon
              name="check"
              size={16}
              color={colors.primary}
            />
          )}
        </View>
      </TouchableOpacity>

      {hasChildren && isExpanded && (
        <View>
          {node.children!.map((childId) => {
            const childNode = taxonomy[childId];
            if (!childNode) return null;
            
            return (
              <CategoryItem
                key={childId}
                node={childNode}
                taxonomy={taxonomy}
                selection={selection}
                level={level + 1}
                onCategorySelect={onCategorySelect}
              />
            );
          })}
        </View>
      )}
    </View>
  );
};

export const CategoryTree: React.FC<CategoryTreeProps> = ({
  title,
  kind,
  nodeIds,
  taxonomy,
  selection,
  onKindChange,
  onCategorySelect,
}) => {
  const { isRTL, rtlStyle } = useRTL();
  const [isExpanded, setIsExpanded] = useState(false);
  const rotateAnim = useRef(new Animated.Value(0)).current;

  // Find the group node for this kind
  const groupNode = nodeIds.find(id => {
    const node = taxonomy[id];
    return node && node.kind === kind;
  });

  if (!groupNode) return null;

  const node = taxonomy[groupNode];
  const hasChildren = node.children && node.children.length > 0;
  const isKindSelected = selection.kind === kind;

  const handleHeaderPress = () => {
    if (hasChildren) {
      const newExpanded = !isExpanded;
      setIsExpanded(newExpanded);
      
      // Animate chevron rotation
      Animated.timing(rotateAnim, {
        toValue: newExpanded ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
      
      // Animate layout
      LayoutAnimation.configureNext({
        duration: 200,
        create: { type: 'easeInEaseOut', property: 'opacity' },
        update: { type: 'easeInEaseOut' },
        delete: { type: 'easeInEaseOut', property: 'opacity' },
      });
    } else {
      // Select the kind directly
      onKindChange(kind);
    }
  };

  const chevronRotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '90deg'],
  });

  return (
    <View style={styles.treeContainer}>
      <TouchableOpacity
        style={[
          styles.treeHeader,
          isKindSelected && styles.treeHeaderSelected,
          rtlStyle(styles.treeHeader)
        ]}
        onPress={handleHeaderPress}
        activeOpacity={0.7}
      >
        <View style={styles.treeHeaderContent}>
          {hasChildren && (
            <Animated.View style={{ transform: [{ rotate: chevronRotation }] }}>
              <Icon
                name={isRTL ? 'chevron-left' : 'chevron-right'}
                size={20}
                color={isKindSelected ? colors.primary : colors.textMuted}
              />
            </Animated.View>
          )}
          
          <Text style={[
            styles.treeTitle,
            isKindSelected && styles.treeTitleSelected
          ]}>
            {title}
          </Text>
          
          {isKindSelected && (
            <Icon
              name="check"
              size={20}
              color={colors.primary}
            />
          )}
        </View>
      </TouchableOpacity>

      {hasChildren && isExpanded && (
        <View style={styles.treeContent}>
          {node.children!.map((childId) => {
            const childNode = taxonomy[childId];
            if (!childNode) return null;
            
            return (
              <CategoryItem
                key={childId}
                node={childNode}
                taxonomy={taxonomy}
                selection={selection}
                level={0}
                onCategorySelect={onCategorySelect}
              />
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  treeContainer: {
    marginBottom: spacing.md,
  },
  treeHeader: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.bgLight,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  treeHeaderSelected: {
    backgroundColor: colors.primaryLight,
    borderBottomColor: colors.primary,
  },
  treeHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  treeTitle: {
    ...typography.h3,
    color: colors.text,
    marginLeft: spacing.sm,
    flex: 1,
    fontWeight: '600',
  },
  treeTitleSelected: {
    color: colors.primary,
  },
  treeContent: {
    backgroundColor: colors.white,
  },
  categoryItem: {
    paddingVertical: spacing.sm,
    paddingRight: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  categoryItemSelected: {
    backgroundColor: colors.primaryLight,
    borderBottomColor: colors.primary,
  },
  categoryItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryText: {
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.sm,
    flex: 1,
  },
  subcategoryText: {
    ...typography.caption,
    color: colors.textMuted,
  },
  categoryTextSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
});
