import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, UpdateUserDto } from './dto/users.dto';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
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
    findAll(page?: number, limit?: number): Promise<{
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
    findOne(id: string): Promise<{
        id: string;
        phoneE164: string;
        email: string | null;
        locale: string;
        role: import("@ly-discounts/schema").$Enums.UserRole;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findByPhone(phoneE164: string): Promise<{
        id: string;
        phoneE164: string;
        email: string | null;
        locale: string;
        role: import("@ly-discounts/schema").$Enums.UserRole;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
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
    getUserStats(userId: string): Promise<{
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
    promoteToMerchant(userId: string): Promise<{
        id: string;
        phoneE164: string;
        email: string | null;
        locale: string;
        role: import("@ly-discounts/schema").$Enums.UserRole;
        updatedAt: Date;
    }>;
}
//# sourceMappingURL=users.service.d.ts.map