import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';
import { Pool } from 'pg';
import { PrismaClient, Role } from '../dist/generated/prisma/client.js';

async function main() {
  const connectionString = process.env['DATABASE_URL'];
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set');
  }

  const pool = new Pool({ connectionString });
  const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

  try {
    const adminPassword = await bcrypt.hash('Admin123!', 10);
    const customerPassword = await bcrypt.hash('Customer123!', 10);

    await prisma.user.upsert({
      where: { email: 'admin@nesteshop.local' },
      update: {},
      create: {
        email: 'admin@nesteshop.local',
        passwordHash: adminPassword,
        firstName: 'Store',
        lastName: 'Admin',
        role: Role.ADMIN,
      },
    });

    await prisma.user.upsert({
      where: { email: 'customer@nesteshop.local' },
      update: {},
      create: {
        email: 'customer@nesteshop.local',
        passwordHash: customerPassword,
        firstName: 'Jane',
        lastName: 'Doe',
        role: Role.CUSTOMER,
      },
    });

    const electronics = await prisma.category.upsert({
      where: { slug: 'electronics' },
      update: {},
      create: {
        name: 'Electronics',
        slug: 'electronics',
        description: 'Keyboards, mice, and desk accessories',
      },
    });

    await prisma.product.upsert({
      where: { slug: 'wireless-mechanical-keyboard' },
      update: {},
      create: {
        name: 'Wireless Mechanical Keyboard',
        slug: 'wireless-mechanical-keyboard',
        description: 'Hot-swappable 75% mechanical keyboard with PBT keycaps',
        price: 129.99,
        stock: 50,
        sku: 'KB-MECH-75',
        categoryId: electronics.id,
      },
    });

    await prisma.product.upsert({
      where: { slug: 'ergonomic-wireless-mouse' },
      update: {},
      create: {
        name: 'Ergonomic Wireless Mouse',
        slug: 'ergonomic-wireless-mouse',
        description: 'Precision wireless mouse with USB-C fast charging',
        price: 79.99,
        stock: 100,
        sku: 'MS-ERGO-01',
        categoryId: electronics.id,
      },
    });
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
