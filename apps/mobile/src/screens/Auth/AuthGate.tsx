import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import LottieView from 'lottie-react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Components
import { LYDiscountsLogo } from '../../components/LYDiscountsLogo';

// State and Utils
import { useUser, useAppActions } from '../../state/appStore';
import { colors, spacing, typography, radius } from '../../theme/tokens';
import { useRTL } from '../../utils/rtl';
import { track, EVENTS } from '../../analytics/track';
import { navigation } from '../../utils/navigation';

export const AuthGate: React.FC = () => {
  const { isRTL, rtlStyle } = useRTL();
  const user = useUser();
  const { updateUser } = useAppActions();
  
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    track(EVENTS.SCREEN_VIEW, { screen: 'Auth' });
  }, []);

  const handleAuth = async () => {
    if (!email || !password || (!isLogin && !name)) {
      Alert.alert('Error', 'Please fill in all fields');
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
      
      track(EVENTS.APP_OPEN, { method: isLogin ? 'login' : 'register' });
      
      // Navigate to main app
      navigation.goToMainApp();
    } catch (error) {
      Alert.alert('Error', 'Authentication failed. Please try again.');
    } finally {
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
    track(EVENTS.APP_OPEN, { method: 'skip' });
    navigation.goToMainApp();
  };

  const renderLogo = () => (
    <View style={styles.logoContainer}>
      <LYDiscountsLogo size="large" showText={true} />
      <Text style={styles.logoSubtext}>Find the best deals in Libya</Text>
    </View>
  );

  const renderForm = () => (
    <View style={styles.formContainer}>
      <View style={styles.formHeader}>
        <Text style={styles.formTitle}>
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </Text>
        <Text style={styles.formSubtitle}>
          {isLogin 
            ? 'Sign in to continue' 
            : 'Join thousands of users saving money'
          }
        </Text>
      </View>

      {!isLogin && (
        <View style={styles.inputContainer}>
          <Icon name="account" size={20} color={colors.textMuted} />
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor={colors.textMuted}
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />
        </View>
      )}

      <View style={styles.inputContainer}>
        <Icon name="email" size={20} color={colors.textMuted} />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor={colors.textMuted}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputContainer}>
        <Icon name="lock" size={20} color={colors.textMuted} />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor={colors.textMuted}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
      </View>

      <TouchableOpacity
        style={[styles.authButton, loading && styles.authButtonDisabled]}
        onPress={handleAuth}
        disabled={loading}
        activeOpacity={0.8}
      >
        <Text style={styles.authButtonText}>
          {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.switchButton}
        onPress={() => setIsLogin(!isLogin)}
        activeOpacity={0.7}
      >
        <Text style={styles.switchButtonText}>
          {isLogin 
            ? "Don't have an account? Sign up" 
            : 'Already have an account? Sign in'
          }
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderSkipButton = () => (
    <TouchableOpacity
      style={styles.skipButton}
      onPress={handleSkip}
      activeOpacity={0.7}
    >
      <Text style={styles.skipButtonText}>Continue as Guest</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {renderLogo()}
        {renderForm()}
      </View>
      {renderSkipButton()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  logoAnimation: {
    width: 120,
    height: 120,
    marginBottom: spacing.lg,
  },
  logoText: {
    ...typography.h1,
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  logoSubtext: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  formContainer: {
    marginBottom: spacing.xl,
  },
  formHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  formTitle: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  formSubtitle: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgLight,
    borderRadius: radius,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.sm,
  },
  authButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radius,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  authButtonDisabled: {
    opacity: 0.6,
  },
  authButtonText: {
    ...typography.h3,
    color: colors.white,
    fontWeight: 'bold',
  },
  switchButton: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  switchButtonText: {
    ...typography.body,
    color: colors.primary,
  },
  skipButton: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  skipButtonText: {
    ...typography.body,
    color: colors.textMuted,
  },
});
