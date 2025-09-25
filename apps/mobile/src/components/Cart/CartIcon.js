"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartIcon = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const native_1 = require("@react-navigation/native");
// State
const appStore_1 = require("../../state/appStore");
const tokens_1 = require("../../theme/tokens");
const rtl_1 = require("../../utils/rtl");
const CartIcon = ({ onPress, style }) => {
    const navigation = (0, native_1.useNavigation)();
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const cart = (0, appStore_1.useCart)();
    const handlePress = () => {
        if (onPress) {
            onPress();
        }
        else {
            // Navigate to cart screen
            navigation.navigate('Cart');
        }
    };
    return (<react_native_1.TouchableOpacity style={[styles.container, rtlStyle(styles.container), style]} onPress={handlePress} activeOpacity={0.7}>
      <MaterialCommunityIcons_1.default name="cart" size={24} color={tokens_1.colors.text}/>
      {cart.itemCount > 0 && (<react_native_1.View style={[styles.badge, rtlStyle(styles.badge)]}>
          <react_native_1.Text style={styles.badgeText}>
            {cart.itemCount > 99 ? '99+' : cart.itemCount}
          </react_native_1.Text>
        </react_native_1.View>)}
    </react_native_1.TouchableOpacity>);
};
exports.CartIcon = CartIcon;
const styles = react_native_1.StyleSheet.create({
    container: {
        position: 'relative',
        padding: tokens_1.spacing.xs,
    },
    badge: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: tokens_1.colors.discount,
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        ...tokens_1.typography.small,
        color: tokens_1.colors.white,
        fontWeight: 'bold',
        fontSize: 10,
    },
});
//# sourceMappingURL=CartIcon.js.map