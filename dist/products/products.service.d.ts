import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateProductDto } from './dto/create-product.dto.js';
import type { ProductQueryDto } from './dto/product-query.dto.js';
import type { UpdateProductDto } from './dto/update-product.dto.js';
export declare class ProductsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateProductDto): Promise<{
        category: {
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            slug: string;
        };
    } & {
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        slug: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        stock: number;
        sku: string;
        imageUrl: string | null;
        isActive: boolean;
        categoryId: string;
    }>;
    findAll(query: ProductQueryDto): Promise<{
        items: ({
            category: {
                description: string | null;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                slug: string;
            };
        } & {
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            slug: string;
            price: import("@prisma/client-runtime-utils").Decimal;
            stock: number;
            sku: string;
            imageUrl: string | null;
            isActive: boolean;
            categoryId: string;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: string): Promise<{
        category: {
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            slug: string;
        };
    } & {
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        slug: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        stock: number;
        sku: string;
        imageUrl: string | null;
        isActive: boolean;
        categoryId: string;
    }>;
    update(id: string, dto: UpdateProductDto): Promise<{
        category: {
            description: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            slug: string;
        };
    } & {
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        slug: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        stock: number;
        sku: string;
        imageUrl: string | null;
        isActive: boolean;
        categoryId: string;
    }>;
    remove(id: string): Promise<{
        description: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        slug: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        stock: number;
        sku: string;
        imageUrl: string | null;
        isActive: boolean;
        categoryId: string;
    }>;
}
