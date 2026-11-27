var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
let ProductsService = class ProductsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const category = await this.prisma.category.findUnique({
            where: { id: dto.categoryId },
        });
        if (!category) {
            throw new NotFoundException(`Category ${dto.categoryId} not found`);
        }
        const slug = dto.slug.trim().toLowerCase();
        const sku = dto.sku.trim().toUpperCase();
        const existing = await this.prisma.product.findFirst({
            where: { OR: [{ slug }, { sku }] },
        });
        if (existing) {
            throw new ConflictException('Product with this slug or SKU already exists');
        }
        return this.prisma.product.create({
            data: {
                name: dto.name.trim(),
                slug,
                description: dto.description?.trim(),
                price: dto.price,
                stock: dto.stock,
                sku,
                imageUrl: dto.imageUrl,
                isActive: dto.isActive ?? true,
                categoryId: dto.categoryId,
            },
            include: { category: true },
        });
    }
    async findAll(query) {
        const { page, limit, categoryId, search, minPrice, maxPrice, isActive } = query;
        const where = {
            ...(categoryId ? { categoryId } : {}),
            ...(isActive !== undefined ? { isActive } : {}),
            ...(minPrice !== undefined || maxPrice !== undefined
                ? {
                    price: {
                        ...(minPrice !== undefined ? { gte: minPrice } : {}),
                        ...(maxPrice !== undefined ? { lte: maxPrice } : {}),
                    },
                }
                : {}),
            ...(search
                ? {
                    OR: [
                        { name: { contains: search, mode: 'insensitive' } },
                        { description: { contains: search, mode: 'insensitive' } },
                        { sku: { contains: search, mode: 'insensitive' } },
                    ],
                }
                : {}),
        };
        const [items, total] = await Promise.all([
            this.prisma.product.findMany({
                where,
                include: { category: true },
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            this.prisma.product.count({ where }),
        ]);
        return {
            items,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async findOne(id) {
        const product = await this.prisma.product.findUnique({
            where: { id },
            include: { category: true },
        });
        if (!product) {
            throw new NotFoundException(`Product ${id} not found`);
        }
        return product;
    }
    async update(id, dto) {
        await this.findOne(id);
        if (dto.categoryId) {
            const category = await this.prisma.category.findUnique({
                where: { id: dto.categoryId },
            });
            if (!category) {
                throw new NotFoundException(`Category ${dto.categoryId} not found`);
            }
        }
        return this.prisma.product.update({
            where: { id },
            data: {
                ...(dto.name !== undefined ? { name: dto.name.trim() } : {}),
                ...(dto.slug !== undefined
                    ? { slug: dto.slug.trim().toLowerCase() }
                    : {}),
                ...(dto.description !== undefined
                    ? { description: dto.description.trim() }
                    : {}),
                ...(dto.price !== undefined ? { price: dto.price } : {}),
                ...(dto.stock !== undefined ? { stock: dto.stock } : {}),
                ...(dto.sku !== undefined ? { sku: dto.sku.trim().toUpperCase() } : {}),
                ...(dto.imageUrl !== undefined ? { imageUrl: dto.imageUrl } : {}),
                ...(dto.isActive !== undefined ? { isActive: dto.isActive } : {}),
                ...(dto.categoryId !== undefined ? { categoryId: dto.categoryId } : {}),
            },
            include: { category: true },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.product.delete({ where: { id } });
    }
};
ProductsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], ProductsService);
export { ProductsService };
//# sourceMappingURL=products.service.js.map