export declare const generateRandomString: (length: number) => string;
export declare const generateRedemptionCode: (length?: number) => string;
export declare const hashString: (input: string, salt?: string) => string;
export declare const generateDeviceHash: (deviceInfo: {
    userAgent?: string;
    screenResolution?: string;
    timezone?: string;
    language?: string;
}) => string;
export declare const generateHMAC: (data: string, secret: string) => string;
export declare const verifyHMAC: (data: string, signature: string, secret: string) => boolean;
export declare const encrypt: (text: string, key: string) => string;
export declare const decrypt: (ciphertext: string, key: string) => string;
export declare const generateSecureToken: (length?: number) => string;
export declare const hashPassword: (password: string) => string;
export declare const verifyPassword: (password: string, hashedPassword: string) => boolean;
export declare const generateQRData: (redemptionCode: string, offerId: string) => string;
export declare const validateQRData: (qrData: string) => {
    code: string;
    offerId: string;
    timestamp: number;
} | null;
//# sourceMappingURL=crypto.d.ts.map