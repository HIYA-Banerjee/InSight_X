import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";

import { PrismaService } from "../database/prisma.service";

import type { LoginDto, RegisterDto } from "./dto/auth.dto";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  // ── Register ─────────────────────────────────────────────────
  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existing) {
      throw new ConflictException("An account with this email already exists");
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);

    const slug = dto.organizationName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const orgSlug = await this.ensureUniqueSlug(slug);

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        passwordHash,
        role: "ADMIN",
        organization: {
          create: {
            name: dto.organizationName,
            slug: orgSlug,
          },
        },
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        organizationId: true,
        avatarUrl: true,
      },
    });

    const tokens = await this.generateTokens(user.id, user.email, user.role, user.organizationId);

    return { user, ...tokens };
  }

  // ── Login ─────────────────────────────────────────────────────
  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        organizationId: true,
        avatarUrl: true,
        passwordHash: true,
        provider: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException("Invalid email or password");
    }

    if (user.provider !== "LOCAL" || !user.passwordHash) {
      throw new BadRequestException(
        `This account uses ${user.provider} sign-in. Please use that method.`,
      );
    }

    const isMatch = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedException("Invalid email or password");
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const { passwordHash: _, ...safeUser } = user;

    const tokens = await this.generateTokens(
      safeUser.id,
      safeUser.email,
      safeUser.role,
      safeUser.organizationId,
    );

    return { user: safeUser, ...tokens };
  }

  // ── Refresh ───────────────────────────────────────────────────
  async refresh(refreshToken: string) {
    try {
      const payload = this.jwt.verify<{ sub: string; email: string; role: string; organizationId: string }>(
        refreshToken,
        { secret: process.env["JWT_REFRESH_SECRET"] ?? "fallback-refresh-secret" },
      );

      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub },
        select: {
          id: true,
          email: true,
          role: true,
          organizationId: true,
        },
      });

      if (!user) throw new UnauthorizedException("User not found");

      return this.generateTokens(user.id, user.email, user.role, user.organizationId);
    } catch {
      throw new UnauthorizedException("Invalid or expired refresh token");
    }
  }

  // ── Me ────────────────────────────────────────────────────────
  async getProfile(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        avatarUrl: true,
        createdAt: true,
        organization: {
          select: {
            id: true,
            name: true,
            slug: true,
            plan: true,
            logoUrl: true,
          },
        },
      },
    });
  }

  // ── Helpers ───────────────────────────────────────────────────
  private async generateTokens(
    userId: string,
    email: string,
    role: string,
    organizationId: string,
  ) {
    const payload = { sub: userId, email, role, organizationId };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwt.signAsync(payload, {
        secret: process.env["JWT_SECRET"] ?? "fallback-dev-secret",
        expiresIn: process.env["JWT_EXPIRES_IN"] ?? "7d",
      }),
      this.jwt.signAsync(payload, {
        secret: process.env["JWT_REFRESH_SECRET"] ?? "fallback-refresh-secret",
        expiresIn: process.env["JWT_REFRESH_EXPIRES_IN"] ?? "30d",
      }),
    ]);

    return { accessToken, refreshToken };
  }

  private async ensureUniqueSlug(slug: string): Promise<string> {
    const existing = await this.prisma.organization.findUnique({ where: { slug } });
    if (!existing) return slug;
    return this.ensureUniqueSlug(`${slug}-${Math.floor(Math.random() * 1000)}`);
  }
}
