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
exports.RedeemTokenScreen = RedeemTokenScreen;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const appStore_1 = require("../../state/appStore");
const react_native_qrcode_svg_1 = __importDefault(require("react-native-qrcode-svg"));
const { width } = react_native_1.Dimensions.get('window');
function RedeemTokenScreen({ route, navigation }) {
    const { offerId, storeId } = route.params;
    const { redemption, actions } = (0, appStore_1.useAppStore)();
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [timeLeft, setTimeLeft] = (0, react_1.useState)(0);
    const [showSuccess, setShowSuccess] = (0, react_1.useState)(false);
    const fadeAnim = new react_native_1.Animated.Value(0);
    (0, react_1.useEffect)(() => {
        if (redemption.status === 'confirmed') {
            setShowSuccess(true);
            react_native_1.Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }).start();
        }
    }, [redemption.status]);
    (0, react_1.useEffect)(() => {
        if (redemption.expiresAt) {
            const interval = setInterval(() => {
                const now = Date.now();
                const remaining = Math.max(0, redemption.expiresAt - now);
                setTimeLeft(Math.ceil(remaining / 1000));
                if (remaining <= 0) {
                    clearInterval(interval);
                    actions.clearRedemption();
                }
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [redemption.expiresAt]);
    const handleCreateRedemption = async () => {
        setLoading(true);
        try {
            await actions.createRedemption(offerId, storeId);
        }
        catch (error) {
            react_native_1.Alert.alert('Error', 'Failed to create redemption token. Please try again.');
        }
        finally {
            setLoading(false);
        }
    };
    const handleClose = () => {
        actions.clearRedemption();
        navigation.goBack();
    };
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };
    const getStatusColor = () => {
        if (timeLeft <= 10)
            return '#dc3545';
        if (timeLeft <= 30)
            return '#ffc107';
        return '#28a745';
    };
    if (showSuccess) {
        return (<react_native_1.SafeAreaView style={styles.container}>
        <react_native_1.Animated.View style={[styles.successContainer, { opacity: fadeAnim }]}>
          <react_native_1.Text style={styles.successIcon}>✅</react_native_1.Text>
          <react_native_1.Text style={styles.successTitle}>Redeemed Successfully!</react_native_1.Text>
          <react_native_1.Text style={styles.successMessage}>
            Your offer has been redeemed. Thank you for using LY Discounts!
          </react_native_1.Text>
          <react_native_1.TouchableOpacity style={styles.successButton} onPress={handleClose}>
            <react_native_1.Text style={styles.successButtonText}>Done</react_native_1.Text>
          </react_native_1.TouchableOpacity>
        </react_native_1.Animated.View>
      </react_native_1.SafeAreaView>);
    }
    if (redemption.status === 'idle') {
        return (<react_native_1.SafeAreaView style={styles.container}>
        <react_native_1.View style={styles.header}>
          <react_native_1.Text style={styles.title}>Get Your Code</react_native_1.Text>
          <react_native_1.Text style={styles.subtitle}>
            Generate a QR code to redeem your offer in-store
          </react_native_1.Text>
        </react_native_1.View>

        <react_native_1.View style={styles.content}>
          <react_native_1.View style={styles.iconContainer}>
            <react_native_1.Text style={styles.icon}>📱</react_native_1.Text>
          </react_native_1.View>

          <react_native_1.Text style={styles.description}>
            Tap the button below to generate your redemption code. You'll have 60 seconds to show it to the merchant.
          </react_native_1.Text>

          <react_native_1.TouchableOpacity style={[styles.generateButton, loading && styles.generateButtonDisabled]} onPress={handleCreateRedemption} disabled={loading}>
            {loading ? (<react_native_1.ActivityIndicator color="white"/>) : (<react_native_1.Text style={styles.generateButtonText}>Generate Code</react_native_1.Text>)}
          </react_native_1.TouchableOpacity>
        </react_native_1.View>

        <react_native_1.TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <react_native_1.Text style={styles.closeButtonText}>Cancel</react_native_1.Text>
        </react_native_1.TouchableOpacity>
      </react_native_1.SafeAreaView>);
    }
    if (redemption.status === 'pending') {
        return (<react_native_1.SafeAreaView style={styles.container}>
        <react_native_1.View style={styles.header}>
          <react_native_1.Text style={styles.title}>Show This Code</react_native_1.Text>
          <react_native_1.Text style={styles.subtitle}>
            Present this QR code to the merchant to redeem your offer
          </react_native_1.Text>
        </react_native_1.View>

        <react_native_1.View style={styles.content}>
          <react_native_1.View style={styles.qrContainer}>
            <react_native_qrcode_svg_1.default value={redemption.token || ''} size={width * 0.6} color="#000000" backgroundColor="#FFFFFF"/>
          </react_native_1.View>

          <react_native_1.View style={styles.codeContainer}>
            <react_native_1.Text style={styles.codeLabel}>Or use this code:</react_native_1.Text>
            <react_native_1.Text style={styles.codeText}>
              {redemption.token?.slice(-6) || 'N/A'}
            </react_native_1.Text>
          </react_native_1.View>

          <react_native_1.View style={styles.timerContainer}>
            <react_native_1.Text style={styles.timerLabel}>Time remaining:</react_native_1.Text>
            <react_native_1.Text style={[styles.timerText, { color: getStatusColor() }]}>
              {formatTime(timeLeft)}
            </react_native_1.Text>
          </react_native_1.View>

          <react_native_1.Text style={styles.instructions}>
            Show this QR code or the 6-digit code to the merchant. The code will expire automatically.
          </react_native_1.Text>
        </react_native_1.View>

        <react_native_1.TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <react_native_1.Text style={styles.closeButtonText}>Close</react_native_1.Text>
        </react_native_1.TouchableOpacity>
      </react_native_1.SafeAreaView>);
    }
    if (redemption.status === 'expired') {
        return (<react_native_1.SafeAreaView style={styles.container}>
        <react_native_1.View style={styles.header}>
          <react_native_1.Text style={styles.title}>Code Expired</react_native_1.Text>
          <react_native_1.Text style={styles.subtitle}>
            Your redemption code has expired
          </react_native_1.Text>
        </react_native_1.View>

        <react_native_1.View style={styles.content}>
          <react_native_1.View style={styles.iconContainer}>
            <react_native_1.Text style={styles.icon}>⏰</react_native_1.Text>
          </react_native_1.View>

          <react_native_1.Text style={styles.description}>
            The redemption code has expired. You can generate a new one if needed.
          </react_native_1.Text>

          <react_native_1.TouchableOpacity style={styles.generateButton} onPress={handleCreateRedemption}>
            <react_native_1.Text style={styles.generateButtonText}>Generate New Code</react_native_1.Text>
          </react_native_1.TouchableOpacity>
        </react_native_1.View>

        <react_native_1.TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <react_native_1.Text style={styles.closeButtonText}>Close</react_native_1.Text>
        </react_native_1.TouchableOpacity>
      </react_native_1.SafeAreaView>);
    }
    return (<react_native_1.SafeAreaView style={styles.container}>
      <react_native_1.View style={styles.loadingContainer}>
        <react_native_1.ActivityIndicator size="large" color="#007bff"/>
        <react_native_1.Text style={styles.loadingText}>Loading...</react_native_1.Text>
      </react_native_1.View>
    </react_native_1.SafeAreaView>);
}
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        backgroundColor: 'white',
        paddingHorizontal: 20,
        paddingVertical: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#212529',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#6c757d',
        textAlign: 'center',
    },
    content: {
        flex: 1,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconContainer: {
        marginBottom: 24,
    },
    icon: {
        fontSize: 64,
    },
    description: {
        fontSize: 16,
        color: '#6c757d',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 32,
    },
    generateButton: {
        backgroundColor: '#007bff',
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
        minWidth: 200,
    },
    generateButtonDisabled: {
        backgroundColor: '#6c757d',
    },
    generateButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '600',
    },
    qrContainer: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 12,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    codeContainer: {
        alignItems: 'center',
        marginBottom: 24,
    },
    codeLabel: {
        fontSize: 16,
        color: '#6c757d',
        marginBottom: 8,
    },
    codeText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#212529',
        letterSpacing: 4,
    },
    timerContainer: {
        alignItems: 'center',
        marginBottom: 24,
    },
    timerLabel: {
        fontSize: 16,
        color: '#6c757d',
        marginBottom: 4,
    },
    timerText: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    instructions: {
        fontSize: 14,
        color: '#6c757d',
        textAlign: 'center',
        lineHeight: 20,
    },
    closeButton: {
        backgroundColor: 'transparent',
        paddingVertical: 16,
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#e9ecef',
    },
    closeButtonText: {
        color: '#6c757d',
        fontSize: 16,
        fontWeight: '500',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: '#6c757d',
    },
    successContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    successIcon: {
        fontSize: 80,
        marginBottom: 24,
    },
    successTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#28a745',
        marginBottom: 16,
        textAlign: 'center',
    },
    successMessage: {
        fontSize: 16,
        color: '#6c757d',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 32,
    },
    successButton: {
        backgroundColor: '#28a745',
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 8,
    },
    successButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '600',
    },
});
//# sourceMappingURL=RedeemTokenScreen.js.map