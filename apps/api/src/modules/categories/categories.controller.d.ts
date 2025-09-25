import { CategoriesService } from './categories.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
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
    getTaxonomy(): Promise<{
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
}
//# sourceMappingURL=categories.controller.d.ts.map