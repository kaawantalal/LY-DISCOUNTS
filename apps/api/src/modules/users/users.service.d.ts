import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, UpdateUserDto } from './dto/users.dto';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createUserDto: CreateUserDto): Promise<any>;
    findAll(page?: number, limit?: number): Promise<{
        data: any;
        pagination: {
            page: number;
            limit: number;
            total: any;
            totalPages: number;
            hasNext: boolean;
            hasPrev: boolean;
        };
    }>;
    findOne(id: string): Promise<any>;
    findByPhone(phoneE164: string): Promise<any>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<any>;
    remove(id: string): Promise<{
        message: string;
    }>;
    getUserStats(userId: string): Promise<{
        user: any;
        stats: {
            totalRedemptions: any;
            totalFavorites: any;
            totalFollows: any;
        };
    }>;
    promoteToMerchant(userId: string): Promise<any>;
}
//# sourceMappingURL=users.service.d.ts.map