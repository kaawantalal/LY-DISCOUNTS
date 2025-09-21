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
exports.AuthGate = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const lottie_react_native_1 = __importDefault(require("lottie-react-native"));
const MaterialCommunityIcons_1 = __importDefault(require("react-native-vector-icons/MaterialCommunityIcons"));
// State and Utils
const appStore_1 = require("../../state/appStore");
const tokens_1 = require("../../theme/tokens");
const rtl_1 = require("../../utils/rtl");
const track_1 = require("../../analytics/track");
const AuthGate = () => {
    const { isRTL, rtlStyle } = (0, rtl_1.useRTL)();
    const user = (0, appStore_1.useUser)();
    const { updateUser } = (0, appStore_1.useAppActions)();
    const [isLogin, setIsLogin] = (0, react_1.useState)(true);
    const [email, setEmail] = (0, react_1.useState)('');
    const [password, setPassword] = (0, react_1.useState)('');
    const [name, setName] = (0, react_1.useState)('');
    const [loading, setLoading] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        (0, track_1.track)(track_1.EVENTS.SCREEN_VIEW, { screen: 'Auth' });
    }, []);
    const handleAuth = async () => {
        if (!email || !password || (!isLogin && !name)) {
            react_native_1.Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        setLoading(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            // Update user state
            updateUser({
                id: 'demo-user',
                name: isLogin ? user.name || 'Demo User' : name,
                email: email,
                locale: user.locale,
                tier: 'premium',
                savedIds: [],
            });
            (0, track_1.track)(track_1.EVENTS.APP_OPEN, { method: isLogin ? 'login' : 'register' });
        }
        catch (error) {
            react_native_1.Alert.alert('Error', 'Authentication failed. Please try again.');
        }
        finally {
            setLoading(false);
        }
    };
    const handleSkip = () => {
        updateUser({
            id: 'demo-user',
            name: 'Demo User',
            email: 'demo@lydiscounts.com',
            locale: user.locale,
            tier: 'premium',
            savedIds: [],
        });
        (0, track_1.track)(track_1.EVENTS.APP_OPEN, { method: 'skip' });
    };
    const renderLogo = () => (<react_native_1.View style={styles.logoContainer}>
      <lottie_react_native_1.default source={require('../../assets/lottie/splash_tag.json')} autoPlay loop={false} style={styles.logoAnimation}/>
      <react_native_1.Text style={styles.logoText}>LY Discounts</react_native_1.Text>
      <react_native_1.Text style={styles.logoSubtext}>Find the best deals in Libya</react_native_1.Text>
    </react_native_1.View>);
    const renderForm = () => (<react_native_1.View style={styles.formContainer}>
      <react_native_1.View style={styles.formHeader}>
        <react_native_1.Text style={styles.formTitle}>
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </react_native_1.Text>
        <react_native_1.Text style={styles.formSubtitle}>
          {isLogin
            ? 'Sign in to continue'
            : 'Join thousands of users saving money'}
        </react_native_1.Text>
      </react_native_1.View>

      {!isLogin && (<react_native_1.View style={styles.inputContainer}>
          <MaterialCommunityIcons_1.default name="account" size={20} color={tokens_1.colors.textMuted}/>
          <react_native_1.TextInput style={styles.input} placeholder="Full Name" placeholderTextColor={tokens_1.colors.textMuted} value={name} onChangeText={setName} autoCapitalize="words"/>
        </react_native_1.View>)}

      <react_native_1.View style={styles.inputContainer}>
        <MaterialCommunityIcons_1.default name="email" size={20} color={tokens_1.colors.textMuted}/>
        <react_native_1.TextInput style={styles.input} placeholder="Email" placeholderTextColor={tokens_1.colors.textMuted} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none"/>
      </react_native_1.View>

      <react_native_1.View style={styles.inputContainer}>
        <MaterialCommunityIcons_1.default name="lock" size={20} color={tokens_1.colors.textMuted}/>
        <react_native_1.TextInput style={styles.input} placeholder="Password" placeholderTextColor={tokens_1.colors.textMuted} value={password} onChangeText={setPassword} secureTextEntry/>
      </react_native_1.View>

      <react_native_1.TouchableOpacity style={[styles.authButton, loading && styles.authButtonDisabled]} onPress={handleAuth} disabled={loading} activeOpacity={0.8}>
        <react_native_1.Text style={styles.authButtonText}>
          {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
        </react_native_1.Text>
      </react_native_1.TouchableOpacity>

      <react_native_1.TouchableOpacity style={styles.switchButton} onPress={() => setIsLogin(!isLogin)} activeOpacity={0.7}>
        <react_native_1.Text style={styles.switchButtonText}>
          {isLogin
            ? "Don't have an account? Sign up"
            : 'Already have an account? Sign in'}
        </react_native_1.Text>
      </react_native_1.TouchableOpacity>
    </react_native_1.View>);
    const renderSkipButton = () => (<react_native_1.TouchableOpacity style={styles.skipButton} onPress={handleSkip} activeOpacity={0.7}>
      <react_native_1.Text style={styles.skipButtonText}>Continue as Guest</react_native_1.Text>
    </react_native_1.TouchableOpacity>);
    return (<react_native_1.View style={styles.container}>
      <react_native_1.View style={styles.content}>
        {renderLogo()}
        {renderForm()}
      </react_native_1.View>
      {renderSkipButton()}
    </react_native_1.View>);
};
exports.AuthGate = AuthGate;
const styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: tokens_1.colors.white,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: tokens_1.spacing.xl,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: tokens_1.spacing.xxl,
    },
    logoAnimation: {
        width: 120,
        height: 120,
        marginBottom: tokens_1.spacing.lg,
    },
    logoText: {
        ...tokens_1.typography.h1,
        color: tokens_1.colors.primary,
        marginBottom: tokens_1.spacing.sm,
    },
    logoSubtext: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
        textAlign: 'center',
    },
    formContainer: {
        marginBottom: tokens_1.spacing.xl,
    },
    formHeader: {
        alignItems: 'center',
        marginBottom: tokens_1.spacing.xl,
    },
    formTitle: {
        ...tokens_1.typography.h1,
        color: tokens_1.colors.text,
        marginBottom: tokens_1.spacing.sm,
    },
    formSubtitle: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
        textAlign: 'center',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: tokens_1.colors.bgLight,
        borderRadius: tokens_1.radius,
        paddingHorizontal: tokens_1.spacing.md,
        paddingVertical: tokens_1.spacing.md,
        marginBottom: tokens_1.spacing.md,
    },
    input: {
        flex: 1,
        ...tokens_1.typography.body,
        color: tokens_1.colors.text,
        marginLeft: tokens_1.spacing.sm,
    },
    authButton: {
        backgroundColor: tokens_1.colors.primary,
        paddingVertical: tokens_1.spacing.md,
        borderRadius: tokens_1.radius,
        alignItems: 'center',
        marginBottom: tokens_1.spacing.md,
    },
    authButtonDisabled: {
        opacity: 0.6,
    },
    authButtonText: {
        ...tokens_1.typography.h3,
        color: tokens_1.colors.white,
        fontWeight: 'bold',
    },
    switchButton: {
        alignItems: 'center',
        paddingVertical: tokens_1.spacing.sm,
    },
    switchButtonText: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.primary,
    },
    skipButton: {
        alignItems: 'center',
        paddingVertical: tokens_1.spacing.lg,
        paddingHorizontal: tokens_1.spacing.xl,
    },
    skipButtonText: {
        ...tokens_1.typography.body,
        color: tokens_1.colors.textMuted,
    },
});
//# sourceMappingURL=AuthGate.js.map