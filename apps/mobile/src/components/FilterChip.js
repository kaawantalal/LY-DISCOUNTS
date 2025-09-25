"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilterChip = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
// State and Utils
const appStore_1 = require("../state/appStore");
const tokens_1 = require("../theme/tokens");
const rtl_1 = require("../utils/rtl");
const track_1 = require("../analytics/track");
const FilterChip = ({ onPress, style }) => {
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const selection = (0, appStore_1.useSelection)();
    const taxonomy = (0, appStore_1.useTaxonomy)();
    const { clearSelection } = (0, appStore_1.useAppActions)();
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
        (0, track_1.track)(track_1.EVENTS.CATEGORY_CLEAR, {});
    };
    const filterText = getFilterText();
    if (!filterText) {
        return null;
    }
    return (<react_native_1.View style={[styles.container, rtlStyle(styles.container), style]}>
      <react_native_1.TouchableOpacity style={[styles.chip, rtlStyle(styles.chip)]} onPress={handlePress} activeOpacity={0.7}>
        <MaterialCommunityIcons_1.default name="filter" size={16} color={tokens_1.colors.primary}/>
        <react_native_1.Text style={styles.chipText} numberOfLines={1}>
          {filterText}
        </react_native_1.Text>
      </react_native_1.TouchableOpacity>
      
      <react_native_1.TouchableOpacity style={[styles.clearButton, rtlStyle(styles.clearButton)]} onPress={handleClear} activeOpacity={0.7}>
        <MaterialCommunityIcons_1.default name="close" size={16} color={tokens_1.colors.textMuted}/>
      </react_native_1.TouchableOpacity>
    </react_native_1.View>);
};
exports.FilterChip = FilterChip;
const styles = react_native_1.StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: tokens_1.spacing.sm,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.primaryLight,
        paddingHorizontal: tokens_1.spacing.sm,
        paddingVertical: tokens_1.spacing.xs,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: tokens_1.colors.primary,
        flex: 1,
        marginRight: tokens_1.spacing.xs,
    },
    chipText: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.primary,
        marginLeft: tokens_1.spacing.xs,
        fontWeight: '600',
    },
    clearButton: {
        padding: tokens_1.spacing.xs,
    },
});
//# sourceMappingURL=FilterChip.js.map