"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartItem = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const tokens_1 = require("../../theme/tokens");
const rtl_1 = require("../../utils/rtl");
const CartItem = ({ item, onQuantityChange, onRemove, }) => {
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const handleIncrease = () => {
        onQuantityChange(item.id, item.quantity + 1);
    };
    const handleDecrease = () => {
        onQuantityChange(item.id, item.quantity - 1);
    };
    const handleRemove = () => {
        onRemove(item.id);
    };
    return (<react_native_1.View style={[styles.container, rtlStyle(styles.container)]}>
      <react_native_1.Image source={{ uri: item.image }} style={styles.image}/>
      
      <react_native_1.View style={styles.content}>
        <react_native_1.View style={styles.header}>
          <react_native_1.Text style={styles.title} numberOfLines={2}>
            {item.title}
          </react_native_1.Text>
          <react_native_1.TouchableOpacity style={styles.removeButton} onPress={handleRemove} activeOpacity={0.7}>
            <MaterialCommunityIcons_1.default name="close" size={16} color={tokens_1.colors.textMuted}/>
          </react_native_1.TouchableOpacity>
        </react_native_1.View>
        
        <react_native_1.Text style={styles.merchant} numberOfLines={1}>
          {item.merchant.name}
        </react_native_1.Text>
        
        <react_native_1.View style={[styles.footer, rtlStyle(styles.footer)]}>
          <react_native_1.View style={styles.quantityContainer}>
            <react_native_1.TouchableOpacity style={styles.quantityButton} onPress={handleDecrease} activeOpacity={0.7}>
              <MaterialCommunityIcons_1.default name="minus" size={16} color={tokens_1.colors.primary}/>
            </react_native_1.TouchableOpacity>
            
            <react_native_1.Text style={styles.quantity}>{item.quantity}</react_native_1.Text>
            
            <react_native_1.TouchableOpacity style={styles.quantityButton} onPress={handleIncrease} activeOpacity={0.7}>
              <MaterialCommunityIcons_1.default name="plus" size={16} color={tokens_1.colors.primary}/>
            </react_native_1.TouchableOpacity>
          </react_native_1.View>
          
          <react_native_1.Text style={styles.price}>
            ${(item.price * item.quantity).toFixed(2)}
          </react_native_1.Text>
        </react_native_1.View>
      </react_native_1.View>
    </react_native_1.View>);
};
exports.CartItem = CartItem;
const styles = react_native_1.StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: tokens_1.colors.white,
        borderRadius: 8,
        padding: tokens_1.spacing.md,
        marginBottom: tokens_1.spacing.sm,
        shadowColor: tokens_1.colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 8,
        marginRight: tokens_1.spacing.md,
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: tokens_1.spacing.xs,
    },
    title: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.text,
        fontWeight: '600',
        flex: 1,
        marginRight: tokens_1.spacing.sm,
    },
    removeButton: {
        padding: tokens_1.spacing.xs,
    },
    merchant: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
        marginBottom: tokens_1.spacing.sm,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.bgLight,
        borderRadius: 6,
        padding: 2,
    },
    quantityButton: {
        width: 28,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.white,
        borderRadius: 4,
    },
    quantity: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.text,
        fontWeight: '600',
        marginHorizontal: tokens_1.spacing.sm,
        minWidth: 20,
        textAlign: 'center',
    },
    price: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.primary,
        fontWeight: 'bold',
    },
});
//# sourceMappingURL=CartItem.js.map