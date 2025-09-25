"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SideMenu = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const drawer_1 = require("@react-navigation/drawer");
// Components
const CategoryTree_1 = require("./CategoryTree");
// State and Utils
const appStore_1 = require("../../state/appStore");
const tokens_1 = require("../../theme/tokens");
const rtl_1 = require("../../utils/rtl");
const track_1 = require("../../analytics/track");
const SideMenu = ({ navigation }) => {
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const taxonomy = (0, appStore_1.useTaxonomy)();
    const roots = (0, appStore_1.useRoots)();
    const selection = (0, appStore_1.useSelection)();
    const { setRoot, setKind, selectCategory, clearSelection } = (0, appStore_1.useAppActions)();
    const handleRootChange = (root) => {
        setRoot(root);
        (0, track_1.track)(track_1.EVENTS.CATEGORY_ROOT_CHANGE, { root });
    };
    const handleKindChange = (kind) => {
        setKind(kind);
        (0, track_1.track)(track_1.EVENTS.CATEGORY_KIND_CHANGE, { kind });
    };
    const handleCategorySelect = (id, title, level) => {
        selectCategory(id);
        (0, track_1.track)(track_1.EVENTS.CATEGORY_SELECT, { id, title, level });
        navigation.closeDrawer();
    };
    const handleClearFilters = () => {
        clearSelection();
        (0, track_1.track)(track_1.EVENTS.CATEGORY_CLEAR, {});
        navigation.closeDrawer();
    };
    const handleSettings = () => {
        navigation.navigate('Profile');
        navigation.closeDrawer();
    };
    const handleLanguage = () => {
        // This would open language selection
        (0, track_1.track)(track_1.EVENTS.LANGUAGE_CHANGE, {});
    };
    const currentRootGroups = roots[selection.root];
    return (<react_native_1.SafeAreaView style={[styles.container, rtlStyle(styles.container)]}>
      {/* Header */}
      <react_native_1.View style={[styles.header, rtlStyle(styles.header)]}>
        <react_native_1.View style={styles.logoContainer}>
          <MaterialCommunityIcons_1.default name="tag" size={32} color={tokens_1.colors.primary}/>
          <react_native_1.Text style={styles.logoText}>LY Discounts</react_native_1.Text>
        </react_native_1.View>
        
        {/* B2C/B2B Toggle */}
        <react_native_1.View style={[styles.toggleContainer, rtlStyle(styles.toggleContainer)]}>
          <react_native_1.TouchableOpacity style={[
            styles.toggleButton,
            selection.root === 'B2C' && styles.toggleButtonActive,
            rtlStyle(styles.toggleButton)
        ]} onPress={() => handleRootChange('B2C')} activeOpacity={0.7}>
            <react_native_1.Text style={[
            styles.toggleText,
            selection.root === 'B2C' && styles.toggleTextActive
        ]}>
              B2C
            </react_native_1.Text>
          </react_native_1.TouchableOpacity>
          
          <react_native_1.TouchableOpacity style={[
            styles.toggleButton,
            selection.root === 'B2B' && styles.toggleButtonActive,
            rtlStyle(styles.toggleButton)
        ]} onPress={() => handleRootChange('B2B')} activeOpacity={0.7}>
            <react_native_1.Text style={[
            styles.toggleText,
            selection.root === 'B2B' && styles.toggleTextActive
        ]}>
              B2B
            </react_native_1.Text>
          </react_native_1.TouchableOpacity>
        </react_native_1.View>
      </react_native_1.View>

      {/* Content */}
      <drawer_1.DrawerContentScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Products Section */}
        <CategoryTree_1.CategoryTree title="Products" kind="products" nodeIds={currentRootGroups} taxonomy={taxonomy} selection={selection} onKindChange={handleKindChange} onCategorySelect={handleCategorySelect}/>

        {/* Services Section */}
        <CategoryTree_1.CategoryTree title="Services" kind="services" nodeIds={currentRootGroups} taxonomy={taxonomy} selection={selection} onKindChange={handleKindChange} onCategorySelect={handleCategorySelect}/>
      </drawer_1.DrawerContentScrollView>

      {/* Footer */}
      <react_native_1.View style={[styles.footer, rtlStyle(styles.footer)]}>
        <react_native_1.TouchableOpacity style={[styles.footerButton, rtlStyle(styles.footerButton)]} onPress={handleClearFilters} activeOpacity={0.7}>
          <MaterialCommunityIcons_1.default name="filter-remove" size={20} color={tokens_1.colors.textMuted}/>
          <react_native_1.Text style={styles.footerButtonText}>Clear filters</react_native_1.Text>
        </react_native_1.TouchableOpacity>
        
        <react_native_1.TouchableOpacity style={[styles.footerButton, rtlStyle(styles.footerButton)]} onPress={handleSettings} activeOpacity={0.7}>
          <MaterialCommunityIcons_1.default name="cog" size={20} color={tokens_1.colors.textMuted}/>
          <react_native_1.Text style={styles.footerButtonText}>Settings</react_native_1.Text>
        </react_native_1.TouchableOpacity>
        
        <react_native_1.TouchableOpacity style={[styles.footerButton, rtlStyle(styles.footerButton)]} onPress={handleLanguage} activeOpacity={0.7}>
          <MaterialCommunityIcons_1.default name="translate" size={20} color={tokens_1.colors.textMuted}/>
          <react_native_1.Text style={styles.footerButtonText}>Language</react_native_1.Text>
        </react_native_1.TouchableOpacity>
      </react_native_1.View>
    </react_native_1.SafeAreaView>);
};
exports.SideMenu = SideMenu;
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: tokens_1.colors.white,
    },
    header: {
        paddingHorizontal: tokens_1.spacing.lg,
        paddingVertical: tokens_1.spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: tokens_1.colors.border,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: tokens_1.spacing.md,
    },
    logoText: {
        ...tokens_1.typography.h2,
        color: tokens_1.colors.text,
        marginLeft: tokens_1.spacing.sm,
        fontWeight: 'bold',
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: tokens_1.colors.bgLight,
        borderRadius: 8,
        padding: 4,
    },
    toggleButton: {
        flex: 1,
        paddingVertical: tokens_1.spacing.sm,
        paddingHorizontal: tokens_1.spacing.md,
        borderRadius: 6,
        alignItems: 'center',
    },
    toggleButtonActive: {
        backgroundColor: tokens_1.colors.primary,
    },
    toggleText: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
        fontWeight: '600',
    },
    toggleTextActive: {
        color: tokens_1.colors.white,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingBottom: tokens_1.spacing.lg,
    },
    footer: {
        paddingHorizontal: tokens_1.spacing.lg,
        paddingVertical: tokens_1.spacing.md,
        borderTopWidth: 1,
        borderTopColor: tokens_1.colors.border,
    },
    footerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: tokens_1.spacing.sm,
        marginBottom: tokens_1.spacing.xs,
    },
    footerButtonText: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
        marginLeft: tokens_1.spacing.sm,
    },
});
//# sourceMappingURL=SideMenu.js.map