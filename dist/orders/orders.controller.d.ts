import type { AuthenticatedUser } from '../auth/types/jwt-payload.interface.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto.js';
import { OrdersService } from './orders.service.js';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(user: AuthenticatedUser, dto: CreateOrderDto): Promise<{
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
        status: import("../generated/prisma/enums.js").OrderStatus;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        shippingAddress: string;
    }>;
    findAllMine(user: AuthenticatedUser): import("../generated/prisma/internal/prismaNamespace.js").PrismaPromise<({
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
        status: import("../generated/prisma/enums.js").OrderStatus;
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
        status: import("../generated/prisma/enums.js").OrderStatus;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        shippingAddress: string;
    })[]>;
    findOne(user: AuthenticatedUser, id: string): Promise<{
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
        status: import("../generated/prisma/enums.js").OrderStatus;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        shippingAddress: string;
    }>;
    updateStatus(id: string, dto: UpdateOrderStatusDto): Promise<{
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
        status: import("../generated/prisma/enums.js").OrderStatus;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        shippingAddress: string;
    }>;
    cancel(user: AuthenticatedUser, id: string): Promise<{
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
        status: import("../generated/prisma/enums.js").OrderStatus;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        shippingAddress: string;
    }>;
}
