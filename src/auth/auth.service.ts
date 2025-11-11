import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/auth.dto';
import { PrismaService } from "../../prisma/prisma.service";
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private prisma: PrismaService,
  ) {}

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;
    const user = await this.prisma.user.findFirst({
      where: { email },
    });
  
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatching = await bcrypt.compare(password, user.password);

    if (!isMatching) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, email: user.email, roleId: user.roleId };
    const accessToken = await this.jwtService.signAsync(payload);
    const refreshToken = await this.generateRefreshToken(user.id)

    return {
      accessToken, refreshToken
    }
  }

  private async generateRefreshToken(userId: number): Promise<string> {
    const token = randomBytes(64).toString('hex');
    const expiryDate = new Date();
    // Ini Untuk Set Expired Selama 7 Hari
    expiryDate.setDate(expiryDate.getDate() + 7);
    await this.prisma.refreshToken.create({
      data: {
        userId: userId,
        token: token,
        expiredAt: expiryDate,
      },
    });

    return token;
  }

  async refreshToken(token: string): Promise<{ accessToken: string }> {
    const refreshToken = await this.prisma.refreshToken.findFirst({
      where: { token },
      include: { user: true },
    });

    if (!refreshToken || refreshToken.isRevoked) {
      throw new UnauthorizedException('Refresh token is invalid or revoked');
    }

    if (new Date() > refreshToken.expiredAt) {
      throw new UnauthorizedException('Refresh token has expired');
    }

    const { user } = refreshToken;
    const payload = { sub: user.id, email: user.email, roleId: user.roleId };

    const accessToken = await this.jwtService.signAsync(payload);
    return { accessToken };
  }
}
