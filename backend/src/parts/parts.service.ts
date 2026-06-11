import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePartDto } from './dto';

@Injectable()
export class PartsService {
  constructor(private prisma: PrismaService) {}

  findAll(query: any) {
    const where: any = { status: 'ACTIVE' };
    if (query.categoryId) where.categoryId = Number(query.categoryId);
    if (query.brand) where.brand = { contains: query.brand, mode: 'insensitive' };
    if (query.model) where.model = { contains: query.model, mode: 'insensitive' };
    if (query.city) where.city = { contains: query.city, mode: 'insensitive' };
    if (query.q) {
      where.OR = [
        { title: { contains: query.q, mode: 'insensitive' } },
        { description: { contains: query.q, mode: 'insensitive' } },
        { brand: { contains: query.q, mode: 'insensitive' } },
        { model: { contains: query.q, mode: 'insensitive' } },
      ];
    }
    return this.prisma.part.findMany({
      where,
      include: { category: true, seller: { select: { id: true, fullName: true, phone: true } }, images: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const part = await this.prisma.part.findUnique({
      where: { id },
      include: { category: true, seller: { select: { id: true, fullName: true, phone: true, email: true } }, images: true },
    });
    if (!part) throw new NotFoundException('Запчасть не найдена');
    return part;
  }

  async create(user: any, dto: CreatePartDto) {
    if (user.role !== 'SELLER' && user.role !== 'ADMIN') {
      throw new ForbiddenException('Добавлять товары может только продавец');
    }
    const part = await this.prisma.part.create({
      data: {
        sellerId: user.id,
        categoryId: dto.categoryId,
        title: dto.title,
        description: dto.description,
        brand: dto.brand,
        model: dto.model,
        yearFrom: dto.yearFrom,
        yearTo: dto.yearTo,
        condition: dto.condition,
        price: dto.price,
        city: dto.city,
        vinCode: dto.vinCode,
      },
    });
    if (dto.imageUrl) {
      await this.prisma.partImage.create({ data: { partId: part.id, imageUrl: dto.imageUrl, isMain: true } });
    }
    return this.findOne(part.id);
  }

  async update(id: number, user: any, dto: Partial<CreatePartDto>) {
    const part = await this.prisma.part.findUnique({ where: { id } });
    if (!part) throw new NotFoundException('Запчасть не найдена');
    if (part.sellerId !== user.id && user.role !== 'ADMIN') throw new ForbiddenException('Нет доступа');
    return this.prisma.part.update({ where: { id }, data: dto as any });
  }

  async remove(id: number, user: any) {
    const part = await this.prisma.part.findUnique({ where: { id } });
    if (!part) throw new NotFoundException('Запчасть не найдена');
    if (part.sellerId !== user.id && user.role !== 'ADMIN') throw new ForbiddenException('Нет доступа');
    return this.prisma.part.update({ where: { id }, data: { status: 'BLOCKED' } });
  }
}
