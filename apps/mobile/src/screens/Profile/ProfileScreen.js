"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileScreen = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
// State and Utils
const appStore_1 = require("../../state/appStore");
const tokens_1 = require("../../theme/tokens");
const rtl_1 = require("../../utils/rtl");
const track_1 = require("../../analytics/track");
const ProfileScreen = () => {
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const user = (0, appStore_1.useUser)();
    const { setLocale, updateUser } = (0, appStore_1.useAppActions)();
    const [notificationsEnabled, setNotificationsEnabled] = (0, react_1.useState)(true);
    const handleLanguageChange = () => {
        const newLocale = user.locale === 'en' ? 'ar' : 'en';
        setLocale(newLocale);
        (0, track_1.track)(track_1.EVENTS.LANGUAGE_CHANGE, { locale: newLocale });
        react_native_1.Alert.alert('Language Changed', 'Please restart the app for the language change to take effect.', [{ text: 'OK' }]);
    };
    const handleNotificationToggle = (value) => {
        setNotificationsEnabled(value);
        (0, track_1.track)(track_1.EVENTS.NOTIFICATION_TOGGLE, { enabled: value });
    };
    const handleEditProfile = () => {
        (0, track_1.track)(track_1.EVENTS.PROFILE_EDIT, { action: 'edit' });
        // Navigate to edit profile screen
    };
    const renderUserCard = () => (<react_native_1.View style={styles.userCard}>
      <react_native_1.View style={styles.avatarContainer}>
        <MaterialCommunityIcons_1.default name="account-circle" size={80} color={tokens_1.colors.primary}/>
      </react_native_1.View>
      
      <react_native_1.View style={styles.userInfo}>
        <react_native_1.Text style={styles.userName}>{user.name || 'Demo User'}</react_native_1.Text>
        <react_native_1.Text style={styles.userEmail}>{user.email || 'demo@lydiscounts.com'}</react_native_1.Text>
        <react_native_1.Text style={styles.userTier}>{user.tier || 'Premium'} Member</react_native_1.Text>
      </react_native_1.View>
      
      <react_native_1.TouchableOpacity style={styles.editButton} onPress={handleEditProfile} activeOpacity={0.7}>
        <MaterialCommunityIcons_1.default name="pencil" size={20} color={tokens_1.colors.primary}/>
      </react_native_1.TouchableOpacity>
    </react_native_1.View>);
    const renderStats = () => (<react_native_1.View style={styles.statsContainer}>
      <react_native_1.View style={styles.statItem}>
        <react_native_1.Text style={styles.statValue}>₺1,250</react_native_1.Text>
        <react_native_1.Text style={styles.statLabel}>Total Saved</react_native_1.Text>
      </react_native_1.View>
      <react_native_1.View style={styles.statDivider}/>
      <react_native_1.View style={styles.statItem}>
        <react_native_1.Text style={styles.statValue}>47</react_native_1.Text>
        <react_native_1.Text style={styles.statLabel}>Offers Used</react_native_1.Text>
      </react_native_1.View>
      <react_native_1.View style={styles.statDivider}/>
      <react_native_1.View style={styles.statItem}>
        <react_native_1.Text style={styles.statValue}>23</react_native_1.Text>
        <react_native_1.Text style={styles.statLabel}>Saved Offers</react_native_1.Text>
      </react_native_1.View>
    </react_native_1.View>);
    const renderMenuSection = (title, items) => (<react_native_1.View style={styles.menuSection}>
      <react_native_1.Text style={styles.menuSectionTitle}>{title}</react_native_1.Text>
      {items.map((item, index) => (<react_native_1.TouchableOpacity key={index} style={[
                styles.menuItem,
                index === items.length - 1 && styles.lastMenuItem,
            ]} onPress={item.onPress} activeOpacity={0.7}>
          <react_native_1.View style={styles.menuItemLeft}>
            <MaterialCommunityIcons_1.default name={item.icon} size={24} color={tokens_1.colors.textMuted}/>
            <react_native_1.Text style={styles.menuItemText}>{item.title}</react_native_1.Text>
          </react_native_1.View>
          {item.rightComponent || (<MaterialCommunityIcons_1.default name="chevron-right" size={24} color={tokens_1.colors.textMuted}/>)}
        </react_native_1.TouchableOpacity>))}
    </react_native_1.View>);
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
                onPress: () => (0, track_1.track)(track_1.EVENTS.PROFILE_EDIT, { action: 'payment' }),
            },
            {
                icon: 'map-marker',
                title: 'Addresses',
                onPress: () => (0, track_1.track)(track_1.EVENTS.PROFILE_EDIT, { action: 'addresses' }),
            },
        ];
        const preferencesItems = [
            {
                icon: 'translate',
                title: 'Language',
                rightComponent: (<react_native_1.View style={styles.languageContainer}>
            <react_native_1.Text style={styles.languageText}>
              {user.locale === 'en' ? 'English' : 'العربية'}
            </react_native_1.Text>
            <react_native_1.TouchableOpacity onPress={handleLanguageChange}>
              <MaterialCommunityIcons_1.default name="swap-horizontal" size={20} color={tokens_1.colors.primary}/>
            </react_native_1.TouchableOpacity>
          </react_native_1.View>),
            },
            {
                icon: 'bell',
                title: 'Notifications',
                rightComponent: (<react_native_1.Switch value={notificationsEnabled} onValueChange={handleNotificationToggle} trackColor={{ false: tokens_1.colors.border, true: tokens_1.colors.primary }} thumbColor={tokens_1.colors.white}/>),
            },
            {
                icon: 'theme-light-dark',
                title: 'Dark Mode',
                rightComponent: (<react_native_1.Switch value={false} onValueChange={() => { }} trackColor={{ false: tokens_1.colors.border, true: tokens_1.colors.primary }} thumbColor={tokens_1.colors.white}/>),
            },
        ];
        const supportItems = [
            {
                icon: 'help-circle',
                title: 'Help & Support',
                onPress: () => (0, track_1.track)(track_1.EVENTS.PROFILE_EDIT, { action: 'help' }),
            },
            {
                icon: 'information',
                title: 'About',
                onPress: () => (0, track_1.track)(track_1.EVENTS.PROFILE_EDIT, { action: 'about' }),
            },
            {
                icon: 'logout',
                title: 'Sign Out',
                onPress: () => (0, track_1.track)(track_1.EVENTS.PROFILE_EDIT, { action: 'logout' }),
            },
        ];
        return (<react_native_1.View style={styles.settingsContainer}>
        {renderMenuSection('Account', accountItems)}
        {renderMenuSection('Preferences', preferencesItems)}
        {renderMenuSection('Support', supportItems)}
      </react_native_1.View>);
    };
    const renderHistory = () => (<react_native_1.View style={styles.historyContainer}>
      <react_native_1.View style={styles.historyHeader}>
        <react_native_1.Text style={styles.historyTitle}>Recent Activity</react_native_1.Text>
        <react_native_1.TouchableOpacity activeOpacity={0.7}>
          <react_native_1.Text style={styles.viewAllText}>View All</react_native_1.Text>
        </react_native_1.TouchableOpacity>
      </react_native_1.View>
      
      <react_native_1.View style={styles.historyList}>
        {[
            { title: '20% off Pizza', date: '2 hours ago', amount: '₺15' },
            { title: '30% off Coffee', date: '1 day ago', amount: '₺8' },
            { title: '50% off Movie', date: '3 days ago', amount: '₺25' },
        ].map((item, index) => (<react_native_1.View key={index} style={styles.historyItem}>
            <react_native_1.View style={styles.historyItemLeft}>
              <MaterialCommunityIcons_1.default name="check-circle" size={20} color={tokens_1.colors.success}/>
              <react_native_1.View style={styles.historyItemInfo}>
                <react_native_1.Text style={styles.historyItemTitle}>{item.title}</react_native_1.Text>
                <react_native_1.Text style={styles.historyItemDate}>{item.date}</react_native_1.Text>
              </react_native_1.View>
            </react_native_1.View>
            <react_native_1.Text style={styles.historyItemAmount}>-{item.amount}</react_native_1.Text>
          </react_native_1.View>))}
      </react_native_1.View>
    </react_native_1.View>);
    return (<react_native_1.ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {renderUserCard()}
      {renderStats()}
      {renderHistory()}
      {renderSettings()}
    </react_native_1.ScrollView>);
};
exports.ProfileScreen = ProfileScreen;
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: tokens_1.colors.bgLight,
    },
    userCard: {
        backgroundColor: tokens_1.colors.white,
        padding: tokens_1.spacing.lg,
        marginBottom: tokens_1.spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarContainer: {
        marginRight: tokens_1.spacing.md,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        ...tokens_1.typography.h2,
        color: tokens_1.colors.text,
        marginBottom: tokens_1.spacing.xs,
    },
    userEmail: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
        marginBottom: tokens_1.spacing.xs,
    },
    userTier: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.primary,
        fontWeight: '600',
    },
    editButton: {
        padding: tokens_1.spacing.sm,
    },
    statsContainer: {
        backgroundColor: tokens_1.colors.white,
        flexDirection: 'row',
        paddingVertical: tokens_1.spacing.lg,
        marginBottom: tokens_1.spacing.md,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        ...tokens_1.typography.h2,
        color: tokens_1.colors.primary,
        marginBottom: tokens_1.spacing.xs,
    },
    statLabel: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
    },
    statDivider: {
        width: 1,
        backgroundColor: tokens_1.colors.border,
        marginVertical: tokens_1.spacing.sm,
    },
    historyContainer: {
        backgroundColor: tokens_1.colors.white,
        padding: tokens_1.spacing.lg,
        marginBottom: tokens_1.spacing.md,
    },
    historyHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: tokens_1.spacing.md,
    },
    historyTitle: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.text,
    },
    viewAllText: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.primary,
        fontWeight: '600',
    },
    historyList: {
        gap: tokens_1.spacing.md,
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
        marginLeft: tokens_1.spacing.sm,
        flex: 1,
    },
    historyItemTitle: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.text,
        marginBottom: tokens_1.spacing.xs,
    },
    historyItemDate: {
        ...tokens_1.typography.small,
        color: tokens_1.colors.textMuted,
    },
    historyItemAmount: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.success,
        fontWeight: 'bold',
    },
    settingsContainer: {
        backgroundColor: tokens_1.colors.white,
        marginBottom: tokens_1.spacing.lg,
    },
    menuSection: {
        borderBottomWidth: 1,
        borderBottomColor: tokens_1.colors.border,
    },
    menuSectionTitle: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
        fontWeight: '600',
        paddingHorizontal: tokens_1.spacing.lg,
        paddingTop: tokens_1.spacing.lg,
        paddingBottom: tokens_1.spacing.sm,
        textTransform: 'uppercase',
    },
    menuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: tokens_1.spacing.lg,
        paddingVertical: tokens_1.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: tokens_1.colors.border,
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
        ...tokens_1.typography.body,
        color: tokens_1.colors.text,
        marginLeft: tokens_1.spacing.md,
    },
    languageContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    languageText: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
        marginRight: tokens_1.spacing.sm,
    },
});
//# sourceMappingURL=ProfileScreen.js.map