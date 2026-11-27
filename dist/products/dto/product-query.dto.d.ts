import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
export declare class ProductQueryDto extends PaginationQueryDto {
    categoryId?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    isActive?: boolean;
}
