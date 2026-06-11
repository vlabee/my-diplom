import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';

@UseGuards(JwtAuthGuard)
@Controller('cart')
export class CartController {
  constructor(private prisma: PrismaService) {}

  @Get()
  findAll(@Req() req: any) {
    return this.prisma.cartItem.findMany({
      where: { userId: req.user.id },
      include: { part: { include: { category: true, seller: true, images: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  @Post(':partId')
  async add(@Req() req: any, @Param('partId') partId: string) {
    const id = Number(partId);
    const part = await this.prisma.part.findUnique({ where: { id } });
    if (!part || part.status !== 'ACTIVE') throw new BadRequestException('Товар недоступен для корзины');
    if (part.sellerId === req.user.id) throw new BadRequestException('Нельзя добавить собственный товар в корзину');

    const item = await this.prisma.cartItem.upsert({
      where: { userId_partId: { userId: req.user.id, partId: id } },
      update: { quantity: 1 },
      create: { userId: req.user.id, partId: id, quantity: 1 },
      include: { part: true },
    });
    await this.prisma.part.update({ where: { id }, data: { status: 'RESERVED' } });
    return item;
  }

  @Delete(':id')
  async remove(@Req() req: any, @Param('id') id: string) {
    const item = await this.prisma.cartItem.findUnique({ where: { id: Number(id) }, include: { part: true } });
    if (!item || item.userId !== req.user.id) throw new BadRequestException('Позиция корзины не найдена');
    await this.prisma.cartItem.delete({ where: { id: item.id } });
    await this.prisma.part.update({ where: { id: item.partId }, data: { status: 'ACTIVE' } });
    return { success: true };
  }

  @Post('checkout/demo')
  async checkout(@Req() req: any, @Body() body: { deliveryAddress?: string; paymentMethod?: string }) {
    const items = await this.prisma.cartItem.findMany({ where: { userId: req.user.id }, include: { part: true } });
    if (items.length === 0) throw new BadRequestException('Корзина пуста');

    const orders = [] as any[];
    for (const item of items) {
      const order = await this.prisma.order.create({
        data: {
          buyerId: req.user.id,
          sellerId: item.part.sellerId,
          partId: item.partId,
          quantity: item.quantity,
          totalPrice: Number(item.part.price) * item.quantity,
          status: 'PAID',
          paymentMethod: body.paymentMethod || 'demo-card',
          deliveryAddress: body.deliveryAddress || 'Самовывоз / адрес не указан',
        },
        include: { part: true },
      });
      await this.prisma.part.update({ where: { id: item.partId }, data: { status: 'SOLD' } });
      orders.push(order);
    }
    await this.prisma.cartItem.deleteMany({ where: { userId: req.user.id } });
    return { success: true, message: 'Демо-оплата успешно выполнена', orders };
  }
}
