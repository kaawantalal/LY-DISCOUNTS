import { UserRole } from '@ly-discounts/schema';
export declare class CreateUserDto {
    phoneE164: string;
    email?: string;
    locale?: string;
    role?: UserRole;
    deviceHash: string;
}
declare const UpdateUserDto_base: any;
export declare class UpdateUserDto extends UpdateUserDto_base {
    email?: string;
    locale?: string;
}
export declare class UserResponseDto {
    id: string;
    phoneE164: string;
    email?: string;
    locale: string;
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
}
export declare class UserStatsDto {
    user: UserResponseDto;
    stats: {
        totalRedemptions: number;
        totalFavorites: number;
        totalFollows: number;
    };
}
export {};
//# sourceMappingURL=users.dto.d.ts.map