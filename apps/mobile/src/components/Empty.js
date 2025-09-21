"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Empty = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const tokens_1 = require("../theme/tokens");
const Empty = ({ title = "No offers found", subtitle = "Try adjusting your filters or check back later", icon = "tag-outline", style, }) => {
    return (<react_native_1.View style={[styles.container, style]}>
      <react_native_1.View style={styles.iconContainer}>
        <MaterialCommunityIcons_1.default name={icon} size={64} color={tokens_1.colors.textMuted}/>
      </react_native_1.View>
      <react_native_1.Text style={styles.title}>{title}</react_native_1.Text>
      <react_native_1.Text style={styles.subtitle}>{subtitle}</react_native_1.Text>
    </react_native_1.View>);
};
exports.Empty = Empty;
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: tokens_1.spacing.xl,
        paddingVertical: tokens_1.spacing.xxl,
    },
    iconContainer: {
        marginBottom: tokens_1.spacing.lg,
    },
    title: {
        ...tokens_1.typography.h2,
        color: tokens_1.colors.text,
        textAlign: 'center',
        marginBottom: tokens_1.spacing.sm,
    },
    subtitle: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
        textAlign: 'center',
        lineHeight: 24,
    },
});
//# sourceMappingURL=Empty.js.map