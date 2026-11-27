import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { AddToCartDto } from './dto/add-to-cart.dto.js';
import type { UpdateCartItemDto } from './dto/update-cart-item.dto.js';

@Injectable()
export class CartService {
  constructor(private readonly prisma: PrismaService) {}

  async getCart(userId: string) {
    const cart = await this.getOrCreateCart(userId);
    const items = cart.items.map((item) => {
      const unitPrice = Number(item.product.price);
      return {
        ...item,
        lineTotal: Number((unitPrice * item.quantity).toFixed(2)),
      };
    });

    const subtotal = Number(
      items.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2),
    );
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      id: cart.id,
      userId: cart.userId,
      items,
      itemCount,
      subtotal,
    };
  }

  async addItem(userId: string, dto: AddToCartDto) {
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
      throw new BadRequestException(
        `Insufficient stock for ${product.name}. Available: ${product.stock}`,
      );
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

  async updateItem(userId: string, productId: string, dto: UpdateCartItemDto) {
    const cart = await this.getOrCreateCart(userId);
    const existingItem = cart.items.find((i) => i.productId === productId);
    if (!existingItem) {
      throw new NotFoundException('Item not found in cart');
    }

    if (existingItem.product.stock < dto.quantity) {
      throw new BadRequestException(
        `Insufficient stock for ${existingItem.product.name}. Available: ${existingItem.product.stock}`,
      );
    }

    await this.prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: dto.quantity },
    });

    return this.getCart(userId);
  }

  async removeItem(userId: string, productId: string) {
    const cart = await this.getOrCreateCart(userId);
    const existingItem = cart.items.find((i) => i.productId === productId);
    if (!existingItem) {
      throw new NotFoundException('Item not found in cart');
    }

    await this.prisma.cartItem.delete({ where: { id: existingItem.id } });
    return this.getCart(userId);
  }

  async clearCart(userId: string) {
    const cart = await this.getOrCreateCart(userId);
    await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    return this.getCart(userId);
  }

  private async getOrCreateCart(userId: string) {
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
}
