import { BadRequestException, Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { OrderStatus } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto';

@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(private prisma: PrismaService) {}

  @Get()
  findAll(@Req() req: any) {
    const where = req.user.role === 'SELLER' ? { sellerId: req.user.id } : { buyerId: req.user.id };
    return this.prisma.order.findMany({ where, include: { part: { include: { images: true } }, buyer: true, seller: true }, orderBy: { createdAt: 'desc' } });
  }

  @Post()
  async create(@Req() req: any, @Body() dto: CreateOrderDto) {
    const part = await this.prisma.part.findUnique({ where: { id: dto.partId } });
    if (!part || part.status !== 'ACTIVE') throw new BadRequestException('Товар недоступен для заказа');
    if (part.sellerId === req.user.id) throw new BadRequestException('Нельзя купить собственный товар');
    return this.prisma.order.create({
      data: { buyerId: req.user.id, sellerId: part.sellerId, partId: part.id, quantity: dto.quantity, totalPrice: Number(part.price) * dto.quantity },
      include: { part: true },
    });
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body('status') status: OrderStatus, @Req() req: any) {
    if (!Object.values(OrderStatus).includes(status)) throw new BadRequestException('Некорректный статус');
    return this.prisma.order.update({ where: { id: Number(id) }, data: { status } });
  }
}
