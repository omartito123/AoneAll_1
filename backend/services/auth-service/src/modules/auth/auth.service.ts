import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

import type { AuthSession, User } from '@aoneall/shared-types';
import type { RegisterDto } from './dto/register.dto';
import type { LoginDto } from './dto/login.dto';
import { TokenService } from './token.service';
import { UserRepository } from './repositories/user.repository';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly tokenService: TokenService,
    private readonly config: ConfigService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthSession> {
    const existing = await this.userRepository.findByEmail(dto.email);
    if (existing) throw new ConflictException('Email already registered');

    const existingPhone = await this.userRepository.findByPhone(dto.phone);
    if (existingPhone) throw new ConflictException('Phone number already registered');

    const rounds = this.config.get<number>('app.bcryptRounds') ?? 12;
    const hashedPassword = await bcrypt.hash(dto.password, rounds);

    const user = await this.userRepository.create({
      ...dto,
      password: hashedPassword,
      cityId: dto.cityId,
    });

    const sessionId = uuidv4();
    const tokens = await this.tokenService.generateTokenPair(user, sessionId);

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: this.sanitizeUser(user),
      expiresAt: tokens.expiresAt,
    };
  }

  async login(dto: LoginDto): Promise<AuthSession> {
    const user = dto.email
      ? await this.userRepository.findByEmail(dto.email)
      : await this.userRepository.findByPhone(dto.phone!);

    if (!user) throw new UnauthorizedException('Invalid credentials');
    if (!user.isActive) throw new UnauthorizedException('Account is deactivated');

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Invalid credentials');

    const sessionId = uuidv4();
    const tokens = await this.tokenService.generateTokenPair(user, sessionId);

    await this.userRepository.updateLastLogin(user.id);

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: this.sanitizeUser(user),
      expiresAt: tokens.expiresAt,
    };
  }

  async refreshTokens(refreshToken: string): Promise<AuthSession> {
    const payload = await this.tokenService.verifyRefreshToken(refreshToken);
    const user = await this.userRepository.findById(payload.sub);
    if (!user) throw new UnauthorizedException('User not found');

    const sessionId = uuidv4();
    const tokens = await this.tokenService.generateTokenPair(user, sessionId);

    await this.tokenService.revokeRefreshToken(refreshToken);

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: this.sanitizeUser(user),
      expiresAt: tokens.expiresAt,
    };
  }

  async logout(sessionId: string): Promise<void> {
    await this.tokenService.revokeSession(sessionId);
  }

  async getUserProfile(userId: string): Promise<Partial<User>> {
    const user = await this.userRepository.findById(userId);
    if (!user) throw new NotFoundException('User not found');
    return this.sanitizeUser(user);
  }

  async verifyOtp(phone: string, otp: string): Promise<{ verified: boolean }> {
    const isValid = await this.tokenService.verifyOtp(phone, otp);
    if (isValid) {
      await this.userRepository.markPhoneVerified(phone);
    }
    return { verified: isValid };
  }

  async requestPasswordReset(email: string): Promise<void> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) return; // Silent fail — don't reveal if email exists
    await this.tokenService.createPasswordResetToken(user.id, email);
  }

  private sanitizeUser(user: { id: string; email: string; phone: string; fullName: string; role: string; cityId: string; isVerified: boolean; isActive: boolean; preferredLanguage: string; avatarUrl?: string | null }): Partial<User> {
    return {
      id: user.id,
      email: user.email,
      phone: user.phone,
      fullName: user.fullName,
      role: user.role as User['role'],
      cityId: user.cityId,
      isVerified: user.isVerified,
      isActive: user.isActive,
      preferredLanguage: user.preferredLanguage as 'en' | 'ar',
      avatarUrl: user.avatarUrl ?? undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }
}
