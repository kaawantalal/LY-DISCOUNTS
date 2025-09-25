export interface BiometricConfig {
    enabled: boolean;
    type: 'fingerprint' | 'facial' | 'iris' | null;
    fallbackEnabled: boolean;
    requireDeviceCredentials: boolean;
}
export declare class BiometricService {
    private static instance;
    private config;
    static getInstance(): BiometricService;
    initialize(): Promise<void>;
    isBiometricAvailable(): Promise<boolean>;
    getAvailableBiometricTypes(): Promise<string[]>;
    enableBiometric(): Promise<boolean>;
    authenticateWithBiometric(): Promise<boolean>;
    disableBiometric(): Promise<void>;
    isSecureSessionValid(): Promise<boolean>;
    private loadConfiguration;
    private saveConfiguration;
    private generateSecureSession;
    private generateRandomToken;
}
//# sourceMappingURL=BiometricService.d.ts.map