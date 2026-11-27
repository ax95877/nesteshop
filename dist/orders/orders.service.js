var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ForbiddenException, Injectable, NotFoundException, } from '@nestjs/common';
import { OrderStatus, Role } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
let OrdersService = class OrdersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createFromCart(userId, dto) {
        return this.prisma.$transaction(async (tx) => {
            const cart = await tx.cart.findUnique({
                where: { userId },
                include: {
                    items: {
                        include: { product: true },
                    },
                },
            });
            if (!cart || cart.items.length === 0) {
                throw new BadRequestException('Cannot place an order with an empty cart');
            }
            let totalAmount = 0;
            for (const item of cart.items) {
                if (!item.product.isActive) {
                    throw new BadRequestException(`Product ${item.product.name} is no longer available`);
                }
                const updated = await tx.product.updateMany({
                    where: {
                        id: item.productId,
                        stock: { gte: item.quantity },
                    },
                    data: {
                        stock: { decrement: item.quantity },
                    },
                });
                if (updated.count === 0) {
                    throw new BadRequestException(`Insufficient stock for ${item.product.name}`);
                }
                totalAmount += Number(item.product.price) * item.quantity;
            }
            const order = await tx.order.create({
                data: {
                    userId,
                    shippingAddress: dto.shippingAddress.trim(),
                    totalAmount: Number(totalAmount.toFixed(2)),
                    items: {
                        create: cart.items.map((item) => ({
                            productId: item.productId,
                            quantity: item.quantity,
                            unitPrice: item.product.price,
                        })),
                    },
                },
                include: {
                    items: {
                        include: {
                            product: {
                                select: { id: true, name: true, slug: true, sku: true },
                            },
                        },
                    },
                },
            });
            await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
            return order;
        });
    }
    findAllForUser(userId) {
        return this.prisma.order.findMany({
            where: { userId },
            include: {
                items: {
                    include: {
                        product: {
                            select: { id: true, name: true, slug: true, imageUrl: true },
                        },
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    findAllAdmin() {
        return this.prisma.order.findMany({
            include: {
                user: {
                    select: { id: true, email: true, firstName: true, lastName: true },
                },
                items: {
                    include: {
                        product: {
                            select: { id: true, name: true, slug: true, sku: true },
                        },
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(orderId, requesterId, requesterRole) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: {
                items: {
                    include: {
                        product: {
                            select: { id: true, name: true, slug: true, imageUrl: true },
                        },
                    },
                },
            },
        });
        if (!order) {
            throw new NotFoundException(`Order ${orderId} not found`);
        }
        if (requesterRole !== Role.ADMIN && order.userId !== requesterId) {
            throw new ForbiddenException('You do not have access to this order');
        }
        return order;
    }
    async updateStatus(orderId, status) {
        const existing = await this.prisma.order.findUnique({
            where: { id: orderId },
        });
        if (!existing) {
            throw new NotFoundException(`Order ${orderId} not found`);
        }
        return this.prisma.order.update({
            where: { id: orderId },
            data: { status },
            include: { items: true },
        });
    }
    async cancelOrder(orderId, requesterId, requesterRole) {
        return this.prisma.$transaction(async (tx) => {
            const order = await tx.order.findUnique({
                where: { id: orderId },
                include: { items: true },
            });
            if (!order) {
                throw new NotFoundException(`Order ${orderId} not found`);
            }
            if (requesterRole !== Role.ADMIN && order.userId !== requesterId) {
                throw new ForbiddenException('You do not have access to this order');
            }
            if (order.status !== OrderStatus.PENDING &&
                order.status !== OrderStatus.PAID) {
                throw new BadRequestException(`Cannot cancel order in status ${order.status}`);
            }
            for (const item of order.items) {
                await tx.product.update({
                    where: { id: item.productId },
                    data: { stock: { increment: item.quantity } },
                });
            }
            return tx.order.update({
                where: { id: orderId },
                data: { status: OrderStatus.CANCELLED },
                include: { items: true },
            });
        });
    }
};
OrdersService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], OrdersService);
export { OrdersService };
//# sourceMappingURL=orders.service.js.map