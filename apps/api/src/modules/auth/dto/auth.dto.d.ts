export declare class LoginDto {
    phoneE164: string;
    deviceHash: string;
}
export declare class VerifyOtpDto extends LoginDto {
    otp: string;
}
export declare class RefreshTokenDto {
    refreshToken: string;
}
export declare class AuthResponseDto {
    user: {
        id: string;
        phoneE164: string;
        email?: string;
        locale: string;
        role: string;
    };
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
}
//# sourceMappingURL=auth.dto.d.ts.map