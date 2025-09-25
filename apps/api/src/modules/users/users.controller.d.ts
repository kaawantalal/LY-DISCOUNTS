import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './dto/users.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<{
        id: string;
        phoneE164: string;
        email: string | null;
        locale: string;
        role: import("@ly-discounts/schema").$Enums.UserRole;
        deviceHash: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(page?: string, limit?: string): Promise<{
        data: {
            id: string;
            phoneE164: string;
            email: string | null;
            locale: string;
            role: import("@ly-discounts/schema").$Enums.UserRole;
            createdAt: Date;
            updatedAt: Date;
        }[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
            hasNext: boolean;
            hasPrev: boolean;
        };
    }>;
    getProfile(req: any): Promise<{
        id: string;
        phoneE164: string;
        email: string | null;
        locale: string;
        role: import("@ly-discounts/schema").$Enums.UserRole;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getStats(req: any): Promise<{
        user: {
            id: string;
            phoneE164: string;
            email: string | null;
            locale: string;
            role: import("@ly-discounts/schema").$Enums.UserRole;
            createdAt: Date;
            updatedAt: Date;
        };
        stats: {
            totalRedemptions: number;
            totalFavorites: number;
            totalFollows: number;
        };
    }>;
    findOne(id: string): Promise<{
        id: string;
        phoneE164: string;
        email: string | null;
        locale: string;
        role: import("@ly-discounts/schema").$Enums.UserRole;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateProfile(req: any, updateUserDto: UpdateUserDto): Promise<{
        id: string;
        phoneE164: string;
        email: string | null;
        locale: string;
        role: import("@ly-discounts/schema").$Enums.UserRole;
        updatedAt: Date;
    }>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
        id: string;
        phoneE164: string;
        email: string | null;
        locale: string;
        role: import("@ly-discounts/schema").$Enums.UserRole;
        updatedAt: Date;
    }>;
    promoteToMerchant(id: string): Promise<{
        id: string;
        phoneE164: string;
        email: string | null;
        locale: string;
        role: import("@ly-discounts/schema").$Enums.UserRole;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=users.controller.d.ts.map