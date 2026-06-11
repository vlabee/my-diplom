import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, RegisterDto } from './dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}

  async register(dto: RegisterDto) {
    const exists = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (exists) throw new ConflictException('Пользователь с таким email уже существует');

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: { fullName: dto.fullName, email: dto.email, phone: dto.phone, role: dto.role || 'BUYER', passwordHash },
      select: { id: true, fullName: true, email: true, phone: true, role: true, createdAt: true },
    });
    return { user, token: this.sign(user) };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('Неверный email или пароль');
    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) throw new UnauthorizedException('Неверный email или пароль');
    const safeUser = { id: user.id, fullName: user.fullName, email: user.email, phone: user.phone, role: user.role, createdAt: user.createdAt };
    return { user: safeUser, token: this.sign(safeUser) };
  }

  sign(user: any) {
    return this.jwt.sign({ sub: user.id, email: user.email, role: user.role });
  }
}
