import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { OrderStatus, Role } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { OrdersService } from './orders.service.js';

describe('OrdersService', () => {
  let service: OrdersService;
  const txMock = {
    cart: { findUnique: vi.fn() },
    product: { updateMany: vi.fn(), update: vi.fn() },
    order: { create: vi.fn(), findUnique: vi.fn(), update: vi.fn() },
    cartItem: { deleteMany: vi.fn() },
  };
  const prismaMock = {
    $transaction: vi.fn((cb: (tx: typeof txMock) => Promise<unknown>) =>
      cb(txMock),
    ),
    order: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        OrdersService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get(OrdersService);
  });

  it('throws BadRequestException when checking out an empty cart', async () => {
    txMock.cart.findUnique.mockResolvedValue({ id: 'cart-1', items: [] });

    await expect(
      service.createFromCart('user-1', { shippingAddress: '123 Main St' }),
    ).rejects.toThrow(BadRequestException);
  });

  it('creates an order, decrements stock, and clears cart', async () => {
    txMock.cart.findUnique.mockResolvedValue({
      id: 'cart-1',
      items: [
        {
          productId: 'prod-1',
          quantity: 2,
          product: {
            id: 'prod-1',
            name: 'Keyboard',
            price: 50,
            isActive: true,
          },
        },
      ],
    });
    txMock.product.updateMany.mockResolvedValue({ count: 1 });
    txMock.order.create.mockResolvedValue({
      id: 'order-1',
      totalAmount: 100,
      status: OrderStatus.PENDING,
    });
    txMock.cartItem.deleteMany.mockResolvedValue({ count: 1 });

    const order = await service.createFromCart('user-1', {
      shippingAddress: '123 Main St',
    });

    expect(order.id).toBe('order-1');
    expect(txMock.product.updateMany).toHaveBeenCalledWith({
      where: { id: 'prod-1', stock: { gte: 2 } },
      data: { stock: { decrement: 2 } },
    });
    expect(txMock.cartItem.deleteMany).toHaveBeenCalledWith({
      where: { cartId: 'cart-1' },
    });
  });

  it('prevents non-admin from viewing another user order', async () => {
    prismaMock.order.findUnique.mockResolvedValue({
      id: 'order-1',
      userId: 'other-user',
    });

    await expect(
      service.findOne('order-1', 'user-1', Role.CUSTOMER),
    ).rejects.toThrow(ForbiddenException);
  });
});
