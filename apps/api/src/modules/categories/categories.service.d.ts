import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';
export declare class CategoriesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createCategoryDto: CreateCategoryDto): Promise<{
        id: string;
        nameEn: string;
        nameAr: string;
        slug: string;
    }>;
    findAll(): Promise<{
        id: string;
        nameEn: string;
        nameAr: string;
        slug: string;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        nameEn: string;
        nameAr: string;
        slug: string;
    }>;
    update(id: string, updateCategoryDto: UpdateCategoryDto): Promise<{
        id: string;
        nameEn: string;
        nameAr: string;
        slug: string;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
    getTaxonomy(): Promise<{
        id: string;
        nameEn: string;
        nameAr: string;
        slug: string;
    }[]>;
}
//# sourceMappingURL=categories.service.d.ts.map