import { OrderStatus, Role } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateOrderDto } from './dto/create-order.dto.js';
export declare class OrdersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createFromCart(userId: string, dto: CreateOrderDto): Promise<{
        items: ({
            product: {
                id: string;
                name: string;
                slug: string;
                sku: string;
            };
        } & {
            id: string;
            productId: string;
            quantity: number;
            orderId: string;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: OrderStatus;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        shippingAddress: string;
    }>;
    findAllForUser(userId: string): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<({
        items: ({
            product: {
                id: string;
                name: string;
                slug: string;
                imageUrl: string | null;
            };
        } & {
            id: string;
            productId: string;
            quantity: number;
            orderId: string;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: OrderStatus;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        shippingAddress: string;
    })[]>;
    findAllAdmin(): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<({
        user: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
        };
        items: ({
            product: {
                id: string;
                name: string;
                slug: string;
                sku: string;
            };
        } & {
            id: string;
            productId: string;
            quantity: number;
            orderId: string;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: OrderStatus;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        shippingAddress: string;
    })[]>;
    findOne(orderId: string, requesterId: string, requesterRole: Role): Promise<{
        items: ({
            product: {
                id: string;
                name: string;
                slug: string;
                imageUrl: string | null;
            };
        } & {
            id: string;
            productId: string;
            quantity: number;
            orderId: string;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: OrderStatus;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        shippingAddress: string;
    }>;
    updateStatus(orderId: string, status: OrderStatus): Promise<{
        items: {
            id: string;
            productId: string;
            quantity: number;
            orderId: string;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: OrderStatus;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        shippingAddress: string;
    }>;
    cancelOrder(orderId: string, requesterId: string, requesterRole: Role): Promise<{
        items: {
            id: string;
            productId: string;
            quantity: number;
            orderId: string;
            unitPrice: import("@prisma/client-runtime-utils").Decimal;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: OrderStatus;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        shippingAddress: string;
    }>;
}
