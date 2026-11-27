import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import type { AuthenticatedUser } from './types/jwt-payload.interface.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<import("./auth.service.js").AuthTokensResponse>;
    login(dto: LoginDto): Promise<import("./auth.service.js").AuthTokensResponse>;
    refresh(dto: RefreshTokenDto): Promise<import("./auth.service.js").AuthTokensResponse>;
    logout(user: AuthenticatedUser): Promise<void>;
    getProfile(user: AuthenticatedUser): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: import("../generated/prisma/enums.js").Role;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
