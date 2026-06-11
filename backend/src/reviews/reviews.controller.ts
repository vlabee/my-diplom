import { BadRequestException, Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { IsInt, IsString, Max, Min, MinLength } from 'class-validator';
import { Type } from 'class-transformer';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';

class CreateReviewDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;

  @IsString()
  @MinLength(10)
  comment: string;
}

@Controller('reviews')
export class ReviewsController {
  constructor(private prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.review.findMany({
      include: { author: { select: { id: true, fullName: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Req() req: any, @Body() dto: CreateReviewDto) {
    const user = await this.prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) throw new BadRequestException('Пользователь не найден');
    return this.prisma.review.create({
      data: { authorId: req.user.id, rating: dto.rating, comment: dto.comment.trim() },
      include: { author: { select: { id: true, fullName: true } } },
    });
  }
}
