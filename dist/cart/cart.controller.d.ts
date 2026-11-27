import type { AuthenticatedUser } from '../auth/types/jwt-payload.interface.js';
import { CartService } from './cart.service.js';
import { AddToCartDto } from './dto/add-to-cart.dto.js';
import { UpdateCartItemDto } from './dto/update-cart-item.dto.js';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    getCart(user: AuthenticatedUser): Promise<{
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
    addItem(user: AuthenticatedUser, dto: AddToCartDto): Promise<{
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
    updateItem(user: AuthenticatedUser, productId: string, dto: UpdateCartItemDto): Promise<{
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
    removeItem(user: AuthenticatedUser, productId: string): Promise<{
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
    clearCart(user: AuthenticatedUser): Promise<{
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
}
