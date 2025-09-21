"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryChip = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const tokens_1 = require("../theme/tokens");
const CategoryChip = ({ category, selected = false, onPress, style, }) => {
    return (<react_native_1.TouchableOpacity style={[
            styles.container,
            selected && styles.selectedContainer,
            style,
        ]} onPress={onPress} activeOpacity={0.7}>
      <MaterialCommunityIcons_1.default name={category.icon} size={16} color={selected ? tokens_1.colors.white : tokens_1.colors.textMuted} style={styles.icon}/>
      <react_native_1.Text style={[
            styles.text,
            selected && styles.selectedText,
        ]}>
        {category.name}
      </react_native_1.Text>
    </react_native_1.TouchableOpacity>);
};
exports.CategoryChip = CategoryChip;
const styles = react_native_1.StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.bgLight,
        paddingHorizontal: tokens_1.spacing.md,
        paddingVertical: tokens_1.spacing.sm,
        borderRadius: tokens_1.radius,
        marginRight: tokens_1.spacing.sm,
        borderWidth: 1,
        borderColor: tokens_1.colors.border,
    },
    selectedContainer: {
        backgroundColor: tokens_1.colors.primary,
        borderColor: tokens_1.colors.primary,
    },
    icon: {
        marginRight: tokens_1.spacing.xs,
    },
    text: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
        fontWeight: '500',
    },
    selectedText: {
        color: tokens_1.colors.white,
    },
});
//# sourceMappingURL=CategoryChip.js.map