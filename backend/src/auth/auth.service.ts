import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async login(loginDto: LoginDto, ipAddress?: string, userAgent?: string) {
    const user = await this.prisma.user.findUnique({
      where: { email: loginDto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException('User account is not active');
    }

    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwtService.sign(payload, {
      expiresIn: (this.configService.get<string>('JWT_ACCESS_EXPIRES') ||
        '15m') as any,
    });

    const refreshTokenString = this.jwtService.sign(payload, {
      expiresIn: (this.configService.get<string>('JWT_REFRESH_EXPIRES') ||
        '7d') as any,
    });

    // Save refresh token to database
    const expiredAt = new Date();
    expiredAt.setDate(expiredAt.getDate() + 7);

    await this.prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshTokenString,
        expiredAt,
        ipAddress,
        userAgent,
      },
    });

    // Log activity
    await this.prisma.activityLog.create({
      data: {
        userId: user.id,
        action: 'LOGIN',
        entity: 'User',
        entityId: user.id,
        ipAddress,
        userAgent,
      },
    });

    const userWithoutPassword = { ...user };
    delete (userWithoutPassword as any).password;
    return {
      accessToken,
      refreshToken: refreshTokenString,
      user: userWithoutPassword,
    };
  }

  async logout(token: string) {
    const refreshToken = await this.prisma.refreshToken.findUnique({
      where: { token },
    });

    if (refreshToken) {
      await this.prisma.refreshToken.update({
        where: { id: refreshToken.id },
        data: { revoked: true },
      });
    }

    return { message: 'Logged out successfully' };
  }

  async refresh(refreshTokenString: string) {
    try {
      const payload = this.jwtService.verify(refreshTokenString);
      const tokenInDb = await this.prisma.refreshToken.findUnique({
        where: { token: refreshTokenString },
      });
      if (!tokenInDb || tokenInDb.revoked || tokenInDb.expiredAt < new Date()) {
        throw new UnauthorizedException('Invalid or expired refresh token');
      }
      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub as string },
      });
      if (!user || user.status !== 'ACTIVE') {
        throw new UnauthorizedException('User is inactive or does not exist');
      }
      const newPayload = { sub: user.id, email: user.email, role: user.role };
      const accessToken = this.jwtService.sign(newPayload, {
        expiresIn: (this.configService.get<string>('JWT_ACCESS_EXPIRES') ||
          '15m') as any,
      });
      return { accessToken };
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }
}
