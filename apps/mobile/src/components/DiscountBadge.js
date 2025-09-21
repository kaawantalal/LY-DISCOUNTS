"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiscountBadge = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const tokens_1 = require("../theme/tokens");
const DiscountBadge = ({ discount, size = 'medium', style, }) => {
    const sizeStyles = {
        small: {
            container: styles.smallContainer,
            text: styles.smallText,
            icon: 12,
        },
        medium: {
            container: styles.mediumContainer,
            text: styles.mediumText,
            icon: 16,
        },
        large: {
            container: styles.largeContainer,
            text: styles.largeText,
            icon: 20,
        },
    };
    const currentSize = sizeStyles[size];
    return (<react_native_1.View style={[currentSize.container, style]}>
      <MaterialCommunityIcons_1.default name="percent" size={currentSize.icon} color={tokens_1.colors.white} style={styles.icon}/>
      <react_native_1.Text style={[currentSize.text, styles.text]}>
        {discount}%
      </react_native_1.Text>
    </react_native_1.View>);
};
exports.DiscountBadge = DiscountBadge;
const styles = react_native_1.StyleSheet.create({
    smallContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.discount,
        paddingHorizontal: tokens_1.spacing.xs,
        paddingVertical: 2,
        borderRadius: tokens_1.radius / 2,
        minWidth: 40,
    },
    mediumContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.discount,
        paddingHorizontal: tokens_1.spacing.sm,
        paddingVertical: tokens_1.spacing.xs,
        borderRadius: tokens_1.radius / 2,
        minWidth: 50,
    },
    largeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.discount,
        paddingHorizontal: tokens_1.spacing.md,
        paddingVertical: tokens_1.spacing.sm,
        borderRadius: tokens_1.radius / 2,
        minWidth: 60,
    },
    icon: {
        marginRight: 2,
    },
    text: {
        color: tokens_1.colors.white,
        fontWeight: 'bold',
    },
    smallText: {
        ...tokens_1.typography.small,
        fontWeight: 'bold',
    },
    mediumText: {
        ...tokens_1.typography.caption,
        fontWeight: 'bold',
    },
    largeText: {
        ...tokens_1.typography.body,
        fontWeight: 'bold',
    },
});
//# sourceMappingURL=DiscountBadge.js.map