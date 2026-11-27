import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { Role } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { AuthService } from './auth.service.js';

describe('AuthService', () => {
  let service: AuthService;
  const prismaMock = {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    },
  };
  const jwtServiceMock = {
    signAsync: vi.fn(),
    verifyAsync: vi.fn(),
  };
  const configServiceMock = {
    get: vi.fn((_key: string, defaultValue?: string) => defaultValue),
    getOrThrow: vi.fn((key: string) => `${key}-secret`),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: JwtService, useValue: jwtServiceMock },
        { provide: ConfigService, useValue: configServiceMock },
      ],
    }).compile();

    service = module.get(AuthService);
  });

  it('registers a new user and returns access/refresh tokens', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    prismaMock.user.create.mockResolvedValue({
      id: 'user-1',
      email: 'alice@example.com',
      firstName: 'Alice',
      lastName: 'Smith',
      role: Role.CUSTOMER,
    });
    jwtServiceMock.signAsync
      .mockResolvedValueOnce('access-token')
      .mockResolvedValueOnce('refresh-token');
    prismaMock.user.update.mockResolvedValue({});

    const result = await service.register({
      email: 'Alice@example.com',
      password: 'Password123!',
      firstName: 'Alice',
      lastName: 'Smith',
    });

    expect(result.accessToken).toBe('access-token');
    expect(result.refreshToken).toBe('refresh-token');
    expect(result.user.email).toBe('alice@example.com');
    expect(prismaMock.user.update).toHaveBeenCalledTimes(1);
  });

  it('throws ConflictException when registering an existing email', async () => {
    prismaMock.user.findUnique.mockResolvedValue({ id: 'existing-1' });

    await expect(
      service.register({
        email: 'alice@example.com',
        password: 'Password123!',
        firstName: 'Alice',
        lastName: 'Smith',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('logs in with valid credentials', async () => {
    const passwordHash = await bcrypt.hash('Password123!', 4);
    prismaMock.user.findUnique.mockResolvedValue({
      id: 'user-1',
      email: 'alice@example.com',
      passwordHash,
      firstName: 'Alice',
      lastName: 'Smith',
      role: Role.CUSTOMER,
    });
    jwtServiceMock.signAsync
      .mockResolvedValueOnce('access-token')
      .mockResolvedValueOnce('refresh-token');
    prismaMock.user.update.mockResolvedValue({});

    const result = await service.login({
      email: 'alice@example.com',
      password: 'Password123!',
    });

    expect(result.accessToken).toBe('access-token');
    expect(result.user.id).toBe('user-1');
  });

  it('throws UnauthorizedException for wrong password', async () => {
    const passwordHash = await bcrypt.hash('Password123!', 4);
    prismaMock.user.findUnique.mockResolvedValue({
      id: 'user-1',
      email: 'alice@example.com',
      passwordHash,
      firstName: 'Alice',
      lastName: 'Smith',
      role: Role.CUSTOMER,
    });

    await expect(
      service.login({
        email: 'alice@example.com',
        password: 'WrongPassword!',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
