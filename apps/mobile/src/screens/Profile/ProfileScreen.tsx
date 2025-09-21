import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// State and Utils
import { useUser, useAppActions } from '../../state/appStore';
import { colors, spacing, typography, radius } from '../../theme/tokens';
import { useRTL } from '../../utils/rtl';
import { track, EVENTS } from '../../analytics/track';

export const ProfileScreen: React.FC = () => {
  const { isRTL, rtlStyle } = useRTL();
  const user = useUser();
  const { setLocale, updateUser } = useAppActions();
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleLanguageChange = () => {
    const newLocale = user.locale === 'en' ? 'ar' : 'en';
    setLocale(newLocale);
    track(EVENTS.LANGUAGE_CHANGE, { locale: newLocale });
    
    Alert.alert(
      'Language Changed',
      'Please restart the app for the language change to take effect.',
      [{ text: 'OK' }]
    );
  };

  const handleNotificationToggle = (value: boolean) => {
    setNotificationsEnabled(value);
    track(EVENTS.NOTIFICATION_TOGGLE, { enabled: value });
  };

  const handleEditProfile = () => {
    track(EVENTS.PROFILE_EDIT, { action: 'edit' });
    // Navigate to edit profile screen
  };

  const renderUserCard = () => (
    <View style={styles.userCard}>
      <View style={styles.avatarContainer}>
        <Icon name="account-circle" size={80} color={colors.primary} />
      </View>
      
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{user.name || 'Demo User'}</Text>
        <Text style={styles.userEmail}>{user.email || 'demo@lydiscounts.com'}</Text>
        <Text style={styles.userTier}>{user.tier || 'Premium'} Member</Text>
      </View>
      
      <TouchableOpacity
        style={styles.editButton}
        onPress={handleEditProfile}
        activeOpacity={0.7}
      >
        <Icon name="pencil" size={20} color={colors.primary} />
      </TouchableOpacity>
    </View>
  );

  const renderStats = () => (
    <View style={styles.statsContainer}>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>₺1,250</Text>
        <Text style={styles.statLabel}>Total Saved</Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statItem}>
        <Text style={styles.statValue}>47</Text>
        <Text style={styles.statLabel}>Offers Used</Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statItem}>
        <Text style={styles.statValue}>23</Text>
        <Text style={styles.statLabel}>Saved Offers</Text>
      </View>
    </View>
  );

  const renderMenuSection = (title: string, items: any[]) => (
    <View style={styles.menuSection}>
      <Text style={styles.menuSectionTitle}>{title}</Text>
      {items.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.menuItem,
            index === items.length - 1 && styles.lastMenuItem,
          ]}
          onPress={item.onPress}
          activeOpacity={0.7}
        >
          <View style={styles.menuItemLeft}>
            <Icon name={item.icon} size={24} color={colors.textMuted} />
            <Text style={styles.menuItemText}>{item.title}</Text>
          </View>
          {item.rightComponent || (
            <Icon name="chevron-right" size={24} color={colors.textMuted} />
          )}
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderSettings = () => {
    const accountItems = [
      {
        icon: 'account-edit',
        title: 'Edit Profile',
        onPress: handleEditProfile,
      },
      {
        icon: 'credit-card',
        title: 'Payment Methods',
        onPress: () => track(EVENTS.PROFILE_EDIT, { action: 'payment' }),
      },
      {
        icon: 'map-marker',
        title: 'Addresses',
        onPress: () => track(EVENTS.PROFILE_EDIT, { action: 'addresses' }),
      },
    ];

    const preferencesItems = [
      {
        icon: 'translate',
        title: 'Language',
        rightComponent: (
          <View style={styles.languageContainer}>
            <Text style={styles.languageText}>
              {user.locale === 'en' ? 'English' : 'العربية'}
            </Text>
            <TouchableOpacity onPress={handleLanguageChange}>
              <Icon name="swap-horizontal" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        ),
      },
      {
        icon: 'bell',
        title: 'Notifications',
        rightComponent: (
          <Switch
            value={notificationsEnabled}
            onValueChange={handleNotificationToggle}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.white}
          />
        ),
      },
      {
        icon: 'theme-light-dark',
        title: 'Dark Mode',
        rightComponent: (
          <Switch
            value={false}
            onValueChange={() => {}}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.white}
          />
        ),
      },
    ];

    const supportItems = [
      {
        icon: 'help-circle',
        title: 'Help & Support',
        onPress: () => track(EVENTS.PROFILE_EDIT, { action: 'help' }),
      },
      {
        icon: 'information',
        title: 'About',
        onPress: () => track(EVENTS.PROFILE_EDIT, { action: 'about' }),
      },
      {
        icon: 'logout',
        title: 'Sign Out',
        onPress: () => track(EVENTS.PROFILE_EDIT, { action: 'logout' }),
      },
    ];

    return (
      <View style={styles.settingsContainer}>
        {renderMenuSection('Account', accountItems)}
        {renderMenuSection('Preferences', preferencesItems)}
        {renderMenuSection('Support', supportItems)}
      </View>
    );
  };

  const renderHistory = () => (
    <View style={styles.historyContainer}>
      <View style={styles.historyHeader}>
        <Text style={styles.historyTitle}>Recent Activity</Text>
        <TouchableOpacity activeOpacity={0.7}>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.historyList}>
        {[
          { title: '20% off Pizza', date: '2 hours ago', amount: '₺15' },
          { title: '30% off Coffee', date: '1 day ago', amount: '₺8' },
          { title: '50% off Movie', date: '3 days ago', amount: '₺25' },
        ].map((item, index) => (
          <View key={index} style={styles.historyItem}>
            <View style={styles.historyItemLeft}>
              <Icon name="check-circle" size={20} color={colors.success} />
              <View style={styles.historyItemInfo}>
                <Text style={styles.historyItemTitle}>{item.title}</Text>
                <Text style={styles.historyItemDate}>{item.date}</Text>
              </View>
            </View>
            <Text style={styles.historyItemAmount}>-{item.amount}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {renderUserCard()}
      {renderStats()}
      {renderHistory()}
      {renderSettings()}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgLight,
  },
  userCard: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    marginRight: spacing.md,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  userEmail: {
    ...typography.body,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  userTier: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  editButton: {
    padding: spacing.sm,
  },
  statsContainer: {
    backgroundColor: colors.white,
    flexDirection: 'row',
    paddingVertical: spacing.lg,
    marginBottom: spacing.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    ...typography.h2,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  historyContainer: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  historyTitle: {
    ...typography.h3,
    color: colors.text,
  },
  viewAllText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  historyList: {
    gap: spacing.md,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  historyItemInfo: {
    marginLeft: spacing.sm,
    flex: 1,
  },
  historyItemTitle: {
    ...typography.body,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  historyItemDate: {
    ...typography.small,
    color: colors.textMuted,
  },
  historyItemAmount: {
    ...typography.body,
    color: colors.success,
    fontWeight: 'bold',
  },
  settingsContainer: {
    backgroundColor: colors.white,
    marginBottom: spacing.lg,
  },
  menuSection: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuSectionTitle: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: '600',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  lastMenuItem: {
    borderBottomWidth: 0,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemText: {
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.md,
  },
  languageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  languageText: {
    ...typography.body,
    color: colors.textMuted,
    marginRight: spacing.sm,
  },
});
