import { Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';

@UseGuards(JwtAuthGuard)
@Controller('favorites')
export class FavoritesController {
  constructor(private prisma: PrismaService) {}

  @Get()
  findAll(@Req() req: any) {
    return this.prisma.favorite.findMany({
      where: { userId: req.user.id },
      include: { part: { include: { images: true, category: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  @Post(':partId')
  add(@Req() req: any, @Param('partId') partId: string) {
    return this.prisma.favorite.upsert({
      where: { userId_partId: { userId: req.user.id, partId: Number(partId) } },
      update: {},
      create: { userId: req.user.id, partId: Number(partId) },
    });
  }

  @Delete(':partId')
  remove(@Req() req: any, @Param('partId') partId: string) {
    return this.prisma.favorite.delete({ where: { userId_partId: { userId: req.user.id, partId: Number(partId) } } });
  }
}
