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
exports.RedeemSheet = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const lottie_react_native_1 = __importDefault(require("lottie-react-native"));
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
const tokens_1 = require("../theme/tokens");
const appStore_1 = require("../state/appStore");
const track_1 = require("../analytics/track");
const { height } = react_native_1.Dimensions.get('window');
const RedeemSheet = ({ visible, onClose, }) => {
    const redeem = (0, appStore_1.useRedeem)();
    const { confirmRedeem, cancelRedeem } = (0, appStore_1.useAppActions)();
    const [countdown, setCountdown] = (0, react_1.useState)(60);
    const [showSuccess, setShowSuccess] = (0, react_1.useState)(false);
    const [scaleAnim] = (0, react_1.useState)(new react_native_1.Animated.Value(0));
    (0, react_1.useEffect)(() => {
        if (visible) {
            react_native_1.Animated.spring(scaleAnim, {
                toValue: 1,
                useNativeDriver: true,
                tension: 100,
                friction: 8,
            }).start();
        }
        else {
            scaleAnim.setValue(0);
        }
    }, [visible, scaleAnim]);
    (0, react_1.useEffect)(() => {
        if (redeem.status === 'pending' && countdown > 0) {
            const timer = setTimeout(() => {
                setCountdown(countdown - 1);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [redeem.status, countdown]);
    const handleGenerateQR = () => {
        (0, track_1.track)(track_1.EVENTS.OFFER_REDEEM_START, { offerId: redeem.activeOfferId });
        // The actual redeem start is handled by the parent component
    };
    const handleConfirm = () => {
        (0, track_1.track)(track_1.EVENTS.OFFER_REDEEM_CONFIRM, { offerId: redeem.activeOfferId });
        setShowSuccess(true);
        confirmRedeem();
        // Auto close after success animation
        setTimeout(() => {
            onClose();
            setShowSuccess(false);
            setCountdown(60);
        }, 3000);
    };
    const handleCancel = () => {
        (0, track_1.track)(track_1.EVENTS.OFFER_REDEEM_CANCEL, { offerId: redeem.activeOfferId });
        cancelRedeem();
        onClose();
        setCountdown(60);
    };
    const renderContent = () => {
        if (showSuccess) {
            return (<react_native_1.View style={styles.successContainer}>
          <lottie_react_native_1.default source={require('../assets/lottie/redeem_success.json')} autoPlay loop={false} style={styles.successAnimation}/>
          <react_native_1.Text style={styles.successTitle}>Redeemed!</react_native_1.Text>
          <react_native_1.Text style={styles.successSubtitle}>
            Your discount has been applied
          </react_native_1.Text>
        </react_native_1.View>);
        }
        switch (redeem.status) {
            case 'idle':
                return (<react_native_1.View style={styles.content}>
            <react_native_1.View style={styles.header}>
              <MaterialCommunityIcons_1.default name="qrcode" size={48} color={tokens_1.colors.primary}/>
              <react_native_1.Text style={styles.title}>Generate QR Code</react_native_1.Text>
              <react_native_1.Text style={styles.subtitle}>
                Show this QR code to the merchant to redeem your discount
              </react_native_1.Text>
            </react_native_1.View>
            
            <react_native_1.View style={styles.qrPlaceholder}>
              <MaterialCommunityIcons_1.default name="qrcode" size={120} color={tokens_1.colors.border}/>
              <react_native_1.Text style={styles.qrText}>QR Code will appear here</react_native_1.Text>
            </react_native_1.View>
            
            <react_native_1.TouchableOpacity style={styles.generateButton} onPress={handleGenerateQR} activeOpacity={0.8}>
              <react_native_1.Text style={styles.generateButtonText}>Generate QR</react_native_1.Text>
            </react_native_1.TouchableOpacity>
          </react_native_1.View>);
            case 'pending':
                return (<react_native_1.View style={styles.content}>
            <react_native_1.View style={styles.header}>
              <react_native_1.View style={styles.spinnerContainer}>
                <MaterialCommunityIcons_1.default name="loading" size={48} color={tokens_1.colors.primary}/>
              </react_native_1.View>
              <react_native_1.Text style={styles.title}>QR Code Generated</react_native_1.Text>
              <react_native_1.Text style={styles.subtitle}>
                Show this to the merchant. Code expires in:
              </react_native_1.Text>
            </react_native_1.View>
            
            <react_native_1.View style={styles.qrContainer}>
              <react_native_1.View style={styles.qrCode}>
                <MaterialCommunityIcons_1.default name="qrcode" size={120} color={tokens_1.colors.primary}/>
              </react_native_1.View>
              <react_native_1.Text style={styles.tokenText}>
                Code: {redeem.tokenId}
              </react_native_1.Text>
            </react_native_1.View>
            
            <react_native_1.View style={styles.countdownContainer}>
              <react_native_1.Text style={styles.countdownText}>
                {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')}
              </react_native_1.Text>
            </react_native_1.View>
            
            <react_native_1.View style={styles.buttonRow}>
              <react_native_1.TouchableOpacity style={styles.cancelButton} onPress={handleCancel} activeOpacity={0.8}>
                <react_native_1.Text style={styles.cancelButtonText}>Cancel</react_native_1.Text>
              </react_native_1.TouchableOpacity>
              <react_native_1.TouchableOpacity style={styles.confirmButton} onPress={handleConfirm} activeOpacity={0.8}>
                <react_native_1.Text style={styles.confirmButtonText}>Confirm Use</react_native_1.Text>
              </react_native_1.TouchableOpacity>
            </react_native_1.View>
          </react_native_1.View>);
            default:
                return null;
        }
    };
    return (<react_native_1.Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <react_native_1.View style={styles.overlay}>
        <react_native_1.Animated.View style={[
            styles.sheet,
            {
                transform: [{ scale: scaleAnim }],
            },
        ]}>
          {renderContent()}
        </react_native_1.Animated.View>
      </react_native_1.View>
    </react_native_1.Modal>);
};
exports.RedeemSheet = RedeemSheet;
const styles = react_native_1.StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: tokens_1.colors.white,
        borderTopLeftRadius: tokens_1.radius * 2,
        borderTopRightRadius: tokens_1.radius * 2,
        maxHeight: height * 0.8,
        paddingBottom: tokens_1.spacing.xl,
    },
    content: {
        padding: tokens_1.spacing.lg,
    },
    header: {
        alignItems: 'center',
        marginBottom: tokens_1.spacing.lg,
    },
    title: {
        ...tokens_1.typography.h2,
        color: tokens_1.colors.text,
        marginTop: tokens_1.spacing.md,
        marginBottom: tokens_1.spacing.sm,
    },
    subtitle: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
        textAlign: 'center',
        lineHeight: 24,
    },
    qrPlaceholder: {
        alignItems: 'center',
        padding: tokens_1.spacing.xl,
        backgroundColor: tokens_1.colors.bgLight,
        borderRadius: tokens_1.radius,
        marginBottom: tokens_1.spacing.lg,
    },
    qrText: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
        marginTop: tokens_1.spacing.sm,
    },
    qrContainer: {
        alignItems: 'center',
        marginBottom: tokens_1.spacing.lg,
    },
    qrCode: {
        padding: tokens_1.spacing.lg,
        backgroundColor: tokens_1.colors.bgLight,
        borderRadius: tokens_1.radius,
        marginBottom: tokens_1.spacing.md,
    },
    tokenText: {
        ...tokens_1.typography.caption,
        color: tokens_1.colors.textMuted,
        fontFamily: 'monospace',
    },
    countdownContainer: {
        alignItems: 'center',
        marginBottom: tokens_1.spacing.lg,
    },
    countdownText: {
        ...tokens_1.typography.h1,
        color: tokens_1.colors.discount,
        fontFamily: 'monospace',
    },
    generateButton: {
        backgroundColor: tokens_1.colors.primary,
        paddingVertical: tokens_1.spacing.md,
        borderRadius: tokens_1.radius,
        alignItems: 'center',
    },
    generateButtonText: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.white,
        fontWeight: 'bold',
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cancelButton: {
        flex: 1,
        backgroundColor: tokens_1.colors.bgLight,
        paddingVertical: tokens_1.spacing.md,
        borderRadius: tokens_1.radius,
        alignItems: 'center',
        marginRight: tokens_1.spacing.sm,
    },
    cancelButtonText: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.textMuted,
        fontWeight: '600',
    },
    confirmButton: {
        flex: 1,
        backgroundColor: tokens_1.colors.success,
        paddingVertical: tokens_1.spacing.md,
        borderRadius: tokens_1.radius,
        alignItems: 'center',
        marginLeft: tokens_1.spacing.sm,
    },
    confirmButtonText: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.white,
        fontWeight: 'bold',
    },
    spinnerContainer: {
        transform: [{ rotate: '0deg' }],
    },
    successContainer: {
        alignItems: 'center',
        padding: tokens_1.spacing.xl,
    },
    successAnimation: {
        width: 200,
        height: 200,
    },
    successTitle: {
        ...tokens_1.typography.h1,
        color: tokens_1.colors.success,
        marginTop: tokens_1.spacing.lg,
        marginBottom: tokens_1.spacing.sm,
    },
    successSubtitle: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
        textAlign: 'center',
    },
});
//# sourceMappingURL=RedeemSheet.js.map