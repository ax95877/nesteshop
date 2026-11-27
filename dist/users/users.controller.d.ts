import type { AuthenticatedUser } from '../auth/types/jwt-payload.interface.js';
import { Role } from '../generated/prisma/enums.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UsersService } from './users.service.js';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: Role;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findMe(user: AuthenticatedUser): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: Role;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateMe(user: AuthenticatedUser, dto: UpdateUserDto): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: Role;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findOne(id: string): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: Role;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
