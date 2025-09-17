import CryptoJS from 'crypto-js';

// Generate random strings
export const generateRandomString = (length: number): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Generate redemption codes
export const generateRedemptionCode = (length = 8): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Hash functions
export const hashString = (input: string, salt?: string): string => {
  const dataToHash = salt ? `${input}:${salt}` : input;
  return CryptoJS.SHA256(dataToHash).toString();
};

// Device hash generation
export const generateDeviceHash = (deviceInfo: {
  userAgent?: string;
  screenResolution?: string;
  timezone?: string;
  language?: string;
}): string => {
  const deviceString = [
    deviceInfo.userAgent || '',
    deviceInfo.screenResolution || '',
    deviceInfo.timezone || '',
    deviceInfo.language || '',
  ].join('|');
  
  return hashString(deviceString, 'device-salt');
};

// HMAC for webhook verification
export const generateHMAC = (data: string, secret: string): string => {
  return CryptoJS.HmacSHA256(data, secret).toString();
};

export const verifyHMAC = (
  data: string,
  signature: string,
  secret: string
): boolean => {
  const expectedSignature = generateHMAC(data, secret);
  return signature === expectedSignature;
};

// Simple encryption/decryption for sensitive data
export const encrypt = (text: string, key: string): string => {
  return CryptoJS.AES.encrypt(text, key).toString();
};

export const decrypt = (ciphertext: string, key: string): string => {
  const bytes = CryptoJS.AES.decrypt(ciphertext, key);
  return bytes.toString(CryptoJS.enc.Utf8);
};

// Generate secure tokens
export const generateSecureToken = (length = 32): string => {
  const array = new Uint8Array(length);
  if (typeof window !== 'undefined' && window.crypto) {
    window.crypto.getRandomValues(array);
  } else {
    // Fallback for Node.js
    for (let i = 0; i < length; i++) {
      array[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

// Password hashing (for admin users if needed)
export const hashPassword = (password: string): string => {
  const salt = generateRandomString(16);
  const hashedPassword = CryptoJS.PBKDF2(password, salt, {
    keySize: 256/32,
    iterations: 1000
  }).toString();
  return `${salt}:${hashedPassword}`;
};

export const verifyPassword = (password: string, hashedPassword: string): boolean => {
  const [salt, hash] = hashedPassword.split(':');
  if (!salt || !hash) return false;
  
  const hashedInput = CryptoJS.PBKDF2(password, salt, {
    keySize: 256/32,
    iterations: 1000
  }).toString();
  
  return hashedInput === hash;
};

// Generate QR code data
export const generateQRData = (redemptionCode: string, offerId: string): string => {
  const qrData = {
    code: redemptionCode,
    offerId,
    timestamp: Date.now(),
  };
  return JSON.stringify(qrData);
};

// Validate QR code data
export const validateQRData = (qrData: string): {
  code: string;
  offerId: string;
  timestamp: number;
} | null => {
  try {
    const parsed = JSON.parse(qrData);
    if (parsed.code && parsed.offerId && parsed.timestamp) {
      return parsed;
    }
  } catch {
    // Invalid JSON
  }
  return null;
};
