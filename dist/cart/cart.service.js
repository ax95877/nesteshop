var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, NotFoundException, } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
let CartService = class CartService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getCart(userId) {
        const cart = await this.getOrCreateCart(userId);
        const items = cart.items.map((item) => {
            const unitPrice = Number(item.product.price);
            return {
                ...item,
                lineTotal: Number((unitPrice * item.quantity).toFixed(2)),
            };
        });
        const subtotal = Number(items.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2));
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
        return {
            id: cart.id,
            userId: cart.userId,
            items,
            itemCount,
            subtotal,
        };
    }
    async addItem(userId, dto) {
        const product = await this.prisma.product.findUnique({
            where: { id: dto.productId },
        });
        if (!product || !product.isActive) {
            throw new NotFoundException('Product not found or unavailable');
        }
        const cart = await this.getOrCreateCart(userId);
        const existingItem = cart.items.find((i) => i.productId === dto.productId);
        const targetQuantity = (existingItem?.quantity ?? 0) + dto.quantity;
        if (product.stock < targetQuantity) {
            throw new BadRequestException(`Insufficient stock for ${product.name}. Available: ${product.stock}`);
        }
        await this.prisma.cartItem.upsert({
            where: {
                cartId_productId: {
                    cartId: cart.id,
                    productId: dto.productId,
                },
            },
            update: { quantity: targetQuantity },
            create: {
                cartId: cart.id,
                productId: dto.productId,
                quantity: dto.quantity,
            },
        });
        return this.getCart(userId);
    }
    async updateItem(userId, productId, dto) {
        const cart = await this.getOrCreateCart(userId);
        const existingItem = cart.items.find((i) => i.productId === productId);
        if (!existingItem) {
            throw new NotFoundException('Item not found in cart');
        }
        if (existingItem.product.stock < dto.quantity) {
            throw new BadRequestException(`Insufficient stock for ${existingItem.product.name}. Available: ${existingItem.product.stock}`);
        }
        await this.prisma.cartItem.update({
            where: { id: existingItem.id },
            data: { quantity: dto.quantity },
        });
        return this.getCart(userId);
    }
    async removeItem(userId, productId) {
        const cart = await this.getOrCreateCart(userId);
        const existingItem = cart.items.find((i) => i.productId === productId);
        if (!existingItem) {
            throw new NotFoundException('Item not found in cart');
        }
        await this.prisma.cartItem.delete({ where: { id: existingItem.id } });
        return this.getCart(userId);
    }
    async clearCart(userId) {
        const cart = await this.getOrCreateCart(userId);
        await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
        return this.getCart(userId);
    }
    async getOrCreateCart(userId) {
        return this.prisma.cart.upsert({
            where: { userId },
            update: {},
            create: { userId },
            include: {
                items: {
                    include: {
                        product: {
                            select: {
                                id: true,
                                name: true,
                                slug: true,
                                price: true,
                                stock: true,
                                imageUrl: true,
                                isActive: true,
                            },
                        },
                    },
                    orderBy: { createdAt: 'asc' },
                },
            },
        });
    }
};
CartService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], CartService);
export { CartService };
//# sourceMappingURL=cart.service.js.map