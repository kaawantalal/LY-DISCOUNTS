import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { DrawerContentScrollView, DrawerContentComponentProps } from '@react-navigation/drawer';

// Components
import { CategoryTree } from './CategoryTree';

// State and Utils
import { useTaxonomy, useRoots, useSelection, useAppActions } from '../../state/appStore';
import { colors, spacing, typography } from '../../theme/tokens';
import { useRTL } from '../../utils/rtl';
import { track, EVENTS } from '../../analytics/track';

interface SideMenuProps extends DrawerContentComponentProps {}

export const SideMenu: React.FC<SideMenuProps> = ({ navigation }) => {
  const { isRTL, rtlStyle } = useRTL();
  
  const taxonomy = useTaxonomy();
  const roots = useRoots();
  const selection = useSelection();
  const { setRoot, setKind, selectCategory, clearSelection } = useAppActions();

  const handleRootChange = (root: 'B2C' | 'B2B') => {
    setRoot(root);
    track(EVENTS.CATEGORY_ROOT_CHANGE, { root });
  };

  const handleKindChange = (kind: 'products' | 'services') => {
    setKind(kind);
    track(EVENTS.CATEGORY_KIND_CHANGE, { kind });
  };

  const handleCategorySelect = (id: string, title: string, level: 'category' | 'subcategory') => {
    selectCategory(id);
    track(EVENTS.CATEGORY_SELECT, { id, title, level });
    navigation.closeDrawer();
  };

  const handleClearFilters = () => {
    clearSelection();
    track(EVENTS.CATEGORY_CLEAR, {});
    navigation.closeDrawer();
  };

  const handleSettings = () => {
    navigation.navigate('Profile' as any);
    navigation.closeDrawer();
  };

  const handleLanguage = () => {
    // This would open language selection
    track(EVENTS.LANGUAGE_CHANGE, {});
  };

  const currentRootGroups = roots[selection.root];

  return (
    <SafeAreaView style={[styles.container, rtlStyle(styles.container)]}>
      {/* Header */}
      <View style={[styles.header, rtlStyle(styles.header)]}>
        <View style={styles.logoContainer}>
          <Icon name="tag" size={32} color={colors.primary} />
          <Text style={styles.logoText}>LY Discounts</Text>
        </View>
        
        {/* B2C/B2B Toggle */}
        <View style={[styles.toggleContainer, rtlStyle(styles.toggleContainer)]}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              selection.root === 'B2C' && styles.toggleButtonActive,
              rtlStyle(styles.toggleButton)
            ]}
            onPress={() => handleRootChange('B2C')}
            activeOpacity={0.7}
          >
            <Text style={[
              styles.toggleText,
              selection.root === 'B2C' && styles.toggleTextActive
            ]}>
              B2C
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.toggleButton,
              selection.root === 'B2B' && styles.toggleButtonActive,
              rtlStyle(styles.toggleButton)
            ]}
            onPress={() => handleRootChange('B2B')}
            activeOpacity={0.7}
          >
            <Text style={[
              styles.toggleText,
              selection.root === 'B2B' && styles.toggleTextActive
            ]}>
              B2B
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <DrawerContentScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Products Section */}
        <CategoryTree
          title="Products"
          kind="products"
          nodeIds={currentRootGroups}
          taxonomy={taxonomy}
          selection={selection}
          onKindChange={handleKindChange}
          onCategorySelect={handleCategorySelect}
        />

        {/* Services Section */}
        <CategoryTree
          title="Services"
          kind="services"
          nodeIds={currentRootGroups}
          taxonomy={taxonomy}
          selection={selection}
          onKindChange={handleKindChange}
          onCategorySelect={handleCategorySelect}
        />
      </DrawerContentScrollView>

      {/* Footer */}
      <View style={[styles.footer, rtlStyle(styles.footer)]}>
        <TouchableOpacity
          style={[styles.footerButton, rtlStyle(styles.footerButton)]}
          onPress={handleClearFilters}
          activeOpacity={0.7}
        >
          <Icon name="filter-remove" size={20} color={colors.textMuted} />
          <Text style={styles.footerButtonText}>Clear filters</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.footerButton, rtlStyle(styles.footerButton)]}
          onPress={handleSettings}
          activeOpacity={0.7}
        >
          <Icon name="cog" size={20} color={colors.textMuted} />
          <Text style={styles.footerButtonText}>Settings</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.footerButton, rtlStyle(styles.footerButton)]}
          onPress={handleLanguage}
          activeOpacity={0.7}
        >
          <Icon name="translate" size={20} color={colors.textMuted} />
          <Text style={styles.footerButtonText}>Language</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  logoText: {
    ...typography.h2,
    color: colors.text,
    marginLeft: spacing.sm,
    fontWeight: 'bold',
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: colors.bgLight,
    borderRadius: 8,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 6,
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: colors.primary,
  },
  toggleText: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: '600',
  },
  toggleTextActive: {
    color: colors.white,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: spacing.lg,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    marginBottom: spacing.xs,
  },
  footerButtonText: {
    ...typography.caption,
    color: colors.textMuted,
    marginLeft: spacing.sm,
  },
});
