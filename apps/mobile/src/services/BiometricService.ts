import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';
import { Alert } from 'react-native';

export interface BiometricConfig {
  enabled: boolean;
  type: 'fingerprint' | 'facial' | 'iris' | null;
  fallbackEnabled: boolean;
  requireDeviceCredentials: boolean;
}

export class BiometricService {
  private static instance: BiometricService;
  private config: BiometricConfig | null = null;

  static getInstance(): BiometricService {
    if (!BiometricService.instance) {
      BiometricService.instance = new BiometricService();
    }
    return BiometricService.instance;
  }

  async initialize(): Promise<void> {
    // Check if biometric authentication is available
    const isAvailable = await this.isBiometricAvailable();
    if (!isAvailable) {
      console.log('Biometric authentication not available');
      return;
    }

    // Load configuration
    await this.loadConfiguration();
  }

  async isBiometricAvailable(): Promise<boolean> {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    return hasHardware && isEnrolled;
  }

  async getAvailableBiometricTypes(): Promise<string[]> {
    const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
    return types.map(type => {
      switch (type) {
        case LocalAuthentication.AuthenticationType.FINGERPRINT:
          return 'fingerprint';
        case LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION:
          return 'facial';
        case LocalAuthentication.AuthenticationType.IRIS:
          return 'iris';
        default:
          return 'unknown';
      }
    });
  }

  async enableBiometric(): Promise<boolean> {
    try {
      const isAvailable = await this.isBiometricAvailable();
      if (!isAvailable) {
        Alert.alert(
          'Biometric Authentication Unavailable',
          'Biometric authentication is not available on this device. Please enable it in your device settings.'
        );
        return false;
      }

      // Prompt user to authenticate
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Enable biometric authentication for LY Discounts',
        fallbackLabel: 'Use Passcode',
        disableDeviceFallback: false,
      });

      if (result.success) {
        await this.saveConfiguration({
          enabled: true,
          type: (await this.getAvailableBiometricTypes())[0] as any,
          fallbackEnabled: true,
          requireDeviceCredentials: true,
        });
        return true;
      }

      return false;
    } catch (error) {
      console.error('Failed to enable biometric authentication:', error);
      return false;
    }
  }

  async authenticateWithBiometric(): Promise<boolean> {
    try {
      if (!this.config?.enabled) {
        return false;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to access LY Discounts',
        fallbackLabel: 'Use Passcode',
        disableDeviceFallback: !this.config.fallbackEnabled,
        requireDeviceCredentials: this.config.requireDeviceCredentials,
      });

      if (result.success) {
        // Generate secure session token
        await this.generateSecureSession();
        return true;
      }

      return false;
    } catch (error) {
      console.error('Biometric authentication failed:', error);
      return false;
    }
  }

  async disableBiometric(): Promise<void> {
    await this.saveConfiguration({
      enabled: false,
      type: null,
      fallbackEnabled: false,
      requireDeviceCredentials: false,
    });
  }

  async isSecureSessionValid(): Promise<boolean> {
    try {
      const expirationTime = await SecureStore.getItemAsync('session_expiration');
      if (!expirationTime) return false;
      
      const expiration = new Date(expirationTime);
      const now = new Date();
      
      return now < expiration;
    } catch (error) {
      return false;
    }
  }

  private async loadConfiguration(): Promise<void> {
    try {
      const configStr = await SecureStore.getItemAsync('biometric_config');
      if (configStr) {
        this.config = JSON.parse(configStr);
      }
    } catch (error) {
      console.error('Failed to load biometric configuration:', error);
    }
  }

  private async saveConfiguration(config: BiometricConfig): Promise<void> {
    try {
      await SecureStore.setItemAsync('biometric_config', JSON.stringify(config));
      this.config = config;
    } catch (error) {
      console.error('Failed to save biometric configuration:', error);
    }
  }

  private async generateSecureSession(): Promise<void> {
    // Generate a secure session token
    const sessionToken = this.generateRandomToken();
    await SecureStore.setItemAsync('secure_session', sessionToken);
    
    // Set expiration time (1 hour)
    const expirationTime = new Date(Date.now() + 60 * 60 * 1000).toISOString();
    await SecureStore.setItemAsync('session_expiration', expirationTime);
  }

  private generateRandomToken(): string {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }
}




