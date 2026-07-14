import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { securityConfig } from '../config/security.js';
import type { AuthPayload, UserSummary } from '../shared/types.js';

@Injectable()
export class AuthService {
  private createToken(payload: AuthPayload) {
    return jwt.sign(payload, securityConfig.jwtSecret, { expiresIn: securityConfig.jwtExpiresIn as jwt.SignOptions['expiresIn'] });
  }

  private createRefreshToken(payload: AuthPayload) {
    return jwt.sign(payload, securityConfig.jwtRefreshSecret, { expiresIn: securityConfig.refreshExpiresIn as jwt.SignOptions['expiresIn'] });
  }

  async register(dto: RegisterDto) {
    const hashedPassword = await bcrypt.hash(dto.password, securityConfig.bcryptRounds);
    const user: UserSummary = {
      id: 'demo-user-id',
      email: dto.email,
      role: 'user',
      isVerified: false,
    };

    return {
      message: 'Registration received. Verification email pending.',
      user,
      passwordHash: hashedPassword,
    };
  }

  async login(dto: LoginDto) {
    const payload: AuthPayload = {
      sub: 'demo-user-id',
      role: 'user',
      email: dto.email,
    };

    return {
      accessToken: this.createToken(payload),
      refreshToken: this.createRefreshToken(payload),
      user: {
        id: payload.sub,
        email: payload.email,
        role: payload.role,
        isVerified: false,
      },
    };
  }
}
