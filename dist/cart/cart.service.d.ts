import { PrismaService } from '../prisma/prisma.service.js';
import type { AddToCartDto } from './dto/add-to-cart.dto.js';
import type { UpdateCartItemDto } from './dto/update-cart-item.dto.js';
export declare class CartService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getCart(userId: string): Promise<{
        id: string;
        userId: string;
        items: {
            lineTotal: number;
            product: {
                id: string;
                name: string;
                slug: string;
                price: import("@prisma/client-runtime-utils").Decimal;
                stock: number;
                imageUrl: string | null;
                isActive: boolean;
            };
            id: string;
            createdAt: Date;
            updatedAt: Date;
            cartId: string;
            productId: string;
            quantity: number;
        }[];
        itemCount: number;
        subtotal: number;
    }>;
    addItem(userId: string, dto: AddToCartDto): Promise<{
        id: string;
        userId: string;
        items: {
            lineTotal: number;
            product: {
                id: string;
                name: string;
                slug: string;
                price: import("@prisma/client-runtime-utils").Decimal;
                stock: number;
                imageUrl: string | null;
                isActive: boolean;
            };
            id: string;
            createdAt: Date;
            updatedAt: Date;
            cartId: string;
            productId: string;
            quantity: number;
        }[];
        itemCount: number;
        subtotal: number;
    }>;
    updateItem(userId: string, productId: string, dto: UpdateCartItemDto): Promise<{
        id: string;
        userId: string;
        items: {
            lineTotal: number;
            product: {
                id: string;
                name: string;
                slug: string;
                price: import("@prisma/client-runtime-utils").Decimal;
                stock: number;
                imageUrl: string | null;
                isActive: boolean;
            };
            id: string;
            createdAt: Date;
            updatedAt: Date;
            cartId: string;
            productId: string;
            quantity: number;
        }[];
        itemCount: number;
        subtotal: number;
    }>;
    removeItem(userId: string, productId: string): Promise<{
        id: string;
        userId: string;
        items: {
            lineTotal: number;
            product: {
                id: string;
                name: string;
                slug: string;
                price: import("@prisma/client-runtime-utils").Decimal;
                stock: number;
                imageUrl: string | null;
                isActive: boolean;
            };
            id: string;
            createdAt: Date;
            updatedAt: Date;
            cartId: string;
            productId: string;
            quantity: number;
        }[];
        itemCount: number;
        subtotal: number;
    }>;
    clearCart(userId: string): Promise<{
        id: string;
        userId: string;
        items: {
            lineTotal: number;
            product: {
                id: string;
                name: string;
                slug: string;
                price: import("@prisma/client-runtime-utils").Decimal;
                stock: number;
                imageUrl: string | null;
                isActive: boolean;
            };
            id: string;
            createdAt: Date;
            updatedAt: Date;
            cartId: string;
            productId: string;
            quantity: number;
        }[];
        itemCount: number;
        subtotal: number;
    }>;
    private getOrCreateCart;
}
