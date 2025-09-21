"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorView = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const tokens_1 = require("../theme/tokens");
const ErrorView = ({ title = "Something went wrong", message = "We couldn't load the data. Please check your connection and try again.", onRetry, style, }) => {
    return (<react_native_1.View style={[styles.container, style]}>
      <react_native_1.View style={styles.iconContainer}>
        <MaterialCommunityIcons_1.default name="alert-circle-outline" size={64} color={tokens_1.colors.discount}/>
      </react_native_1.View>
      <react_native_1.Text style={styles.title}>{title}</react_native_1.Text>
      <react_native_1.Text style={styles.message}>{message}</react_native_1.Text>
      {onRetry && (<react_native_1.TouchableOpacity style={styles.retryButton} onPress={onRetry} activeOpacity={0.8}>
          <MaterialCommunityIcons_1.default name="refresh" size={20} color={tokens_1.colors.white}/>
          <react_native_1.Text style={styles.retryButtonText}>Retry</react_native_1.Text>
        </react_native_1.TouchableOpacity>)}
    </react_native_1.View>);
};
exports.ErrorView = ErrorView;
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
    message: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: tokens_1.spacing.lg,
    },
    retryButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.primary,
        paddingHorizontal: tokens_1.spacing.lg,
        paddingVertical: tokens_1.spacing.md,
        borderRadius: tokens_1.radius,
    },
    retryButtonText: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.white,
        fontWeight: '600',
        marginLeft: tokens_1.spacing.sm,
    },
});
//# sourceMappingURL=ErrorView.js.map