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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BiometricService = void 0;
const LocalAuthentication = __importStar(require("expo-local-authentication"));
const SecureStore = __importStar(require("expo-secure-store"));
const react_native_1 = require("react-native");
class BiometricService {
    static instance;
    config = null;
    static getInstance() {
        if (!BiometricService.instance) {
            BiometricService.instance = new BiometricService();
        }
        return BiometricService.instance;
    }
    async initialize() {
        // Check if biometric authentication is available
        const isAvailable = await this.isBiometricAvailable();
        if (!isAvailable) {
            console.log('Biometric authentication not available');
            return;
        }
        // Load configuration
        await this.loadConfiguration();
    }
    async isBiometricAvailable() {
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();
        return hasHardware && isEnrolled;
    }
    async getAvailableBiometricTypes() {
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
    async enableBiometric() {
        try {
            const isAvailable = await this.isBiometricAvailable();
            if (!isAvailable) {
                react_native_1.Alert.alert('Biometric Authentication Unavailable', 'Biometric authentication is not available on this device. Please enable it in your device settings.');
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
                    type: (await this.getAvailableBiometricTypes())[0],
                    fallbackEnabled: true,
                    requireDeviceCredentials: true,
                });
                return true;
            }
            return false;
        }
        catch (error) {
            console.error('Failed to enable biometric authentication:', error);
            return false;
        }
    }
    async authenticateWithBiometric() {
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
        }
        catch (error) {
            console.error('Biometric authentication failed:', error);
            return false;
        }
    }
    async disableBiometric() {
        await this.saveConfiguration({
            enabled: false,
            type: null,
            fallbackEnabled: false,
            requireDeviceCredentials: false,
        });
    }
    async isSecureSessionValid() {
        try {
            const expirationTime = await SecureStore.getItemAsync('session_expiration');
            if (!expirationTime)
                return false;
            const expiration = new Date(expirationTime);
            const now = new Date();
            return now < expiration;
        }
        catch (error) {
            return false;
        }
    }
    async loadConfiguration() {
        try {
            const configStr = await SecureStore.getItemAsync('biometric_config');
            if (configStr) {
                this.config = JSON.parse(configStr);
            }
        }
        catch (error) {
            console.error('Failed to load biometric configuration:', error);
        }
    }
    async saveConfiguration(config) {
        try {
            await SecureStore.setItemAsync('biometric_config', JSON.stringify(config));
            this.config = config;
        }
        catch (error) {
            console.error('Failed to save biometric configuration:', error);
        }
    }
    async generateSecureSession() {
        // Generate a secure session token
        const sessionToken = this.generateRandomToken();
        await SecureStore.setItemAsync('secure_session', sessionToken);
        // Set expiration time (1 hour)
        const expirationTime = new Date(Date.now() + 60 * 60 * 1000).toISOString();
        await SecureStore.setItemAsync('session_expiration', expirationTime);
    }
    generateRandomToken() {
        const array = new Uint8Array(32);
        crypto.getRandomValues(array);
        return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
    }
}
exports.BiometricService = BiometricService;
//# sourceMappingURL=BiometricService.js.map