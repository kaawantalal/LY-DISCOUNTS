import { PrismaService } from '../prisma/prisma.service';
import { CreateMerchantDto, UpdateMerchantDto } from './dto/merchants.dto';
import { MerchantStatus } from '@ly-discounts/schema';
export declare class MerchantsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createMerchantDto: CreateMerchantDto, userId: string): Promise<any>;
    findAll(page?: number, limit?: number, status?: MerchantStatus): Promise<{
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
    findBySlug(slug: string): Promise<any>;
    update(id: string, updateMerchantDto: UpdateMerchantDto, userId: string): Promise<any>;
    updateStatus(id: string, status: MerchantStatus): Promise<any>;
    remove(id: string, userId: string): Promise<{
        message: string;
    }>;
    getUserMerchants(userId: string): Promise<any>;
}
//# sourceMappingURL=merchants.service.d.ts.map