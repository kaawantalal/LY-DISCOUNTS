"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateQRData = exports.generateQRData = exports.verifyPassword = exports.hashPassword = exports.generateSecureToken = exports.decrypt = exports.encrypt = exports.verifyHMAC = exports.generateHMAC = exports.generateDeviceHash = exports.hashString = exports.generateRedemptionCode = exports.generateRandomString = void 0;
const crypto_js_1 = __importDefault(require("crypto-js"));
// Generate random strings
const generateRandomString = (length) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};
exports.generateRandomString = generateRandomString;
// Generate redemption codes
const generateRedemptionCode = (length = 8) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};
exports.generateRedemptionCode = generateRedemptionCode;
// Hash functions
const hashString = (input, salt) => {
    const dataToHash = salt ? `${input}:${salt}` : input;
    return crypto_js_1.default.SHA256(dataToHash).toString();
};
exports.hashString = hashString;
// Device hash generation
const generateDeviceHash = (deviceInfo) => {
    const deviceString = [
        deviceInfo.userAgent || '',
        deviceInfo.screenResolution || '',
        deviceInfo.timezone || '',
        deviceInfo.language || '',
    ].join('|');
    return (0, exports.hashString)(deviceString, 'device-salt');
};
exports.generateDeviceHash = generateDeviceHash;
// HMAC for webhook verification
const generateHMAC = (data, secret) => {
    return crypto_js_1.default.HmacSHA256(data, secret).toString();
};
exports.generateHMAC = generateHMAC;
const verifyHMAC = (data, signature, secret) => {
    const expectedSignature = (0, exports.generateHMAC)(data, secret);
    return signature === expectedSignature;
};
exports.verifyHMAC = verifyHMAC;
// Simple encryption/decryption for sensitive data
const encrypt = (text, key) => {
    return crypto_js_1.default.AES.encrypt(text, key).toString();
};
exports.encrypt = encrypt;
const decrypt = (ciphertext, key) => {
    const bytes = crypto_js_1.default.AES.decrypt(ciphertext, key);
    return bytes.toString(crypto_js_1.default.enc.Utf8);
};
exports.decrypt = decrypt;
// Generate secure tokens
const generateSecureToken = (length = 32) => {
    const array = new Uint8Array(length);
    if (typeof window !== 'undefined' && window.crypto) {
        window.crypto.getRandomValues(array);
    }
    else {
        // Fallback for Node.js
        for (let i = 0; i < length; i++) {
            array[i] = Math.floor(Math.random() * 256);
        }
    }
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};
exports.generateSecureToken = generateSecureToken;
// Password hashing (for admin users if needed)
const hashPassword = (password) => {
    const salt = (0, exports.generateRandomString)(16);
    const hashedPassword = crypto_js_1.default.PBKDF2(password, salt, {
        keySize: 256 / 32,
        iterations: 1000
    }).toString();
    return `${salt}:${hashedPassword}`;
};
exports.hashPassword = hashPassword;
const verifyPassword = (password, hashedPassword) => {
    const [salt, hash] = hashedPassword.split(':');
    if (!salt || !hash)
        return false;
    const hashedInput = crypto_js_1.default.PBKDF2(password, salt, {
        keySize: 256 / 32,
        iterations: 1000
    }).toString();
    return hashedInput === hash;
};
exports.verifyPassword = verifyPassword;
// Generate QR code data
const generateQRData = (redemptionCode, offerId) => {
    const qrData = {
        code: redemptionCode,
        offerId,
        timestamp: Date.now(),
    };
    return JSON.stringify(qrData);
};
exports.generateQRData = generateQRData;
// Validate QR code data
const validateQRData = (qrData) => {
    try {
        const parsed = JSON.parse(qrData);
        if (parsed.code && parsed.offerId && parsed.timestamp) {
            return parsed;
        }
    }
    catch {
        // Invalid JSON
    }
    return null;
};
exports.validateQRData = validateQRData;
//# sourceMappingURL=crypto.js.map