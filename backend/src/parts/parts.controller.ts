import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreatePartDto } from './dto';
import { PartsService } from './parts.service';

@Controller('parts')
export class PartsController {
  constructor(private parts: PartsService) {}

  @Get()
  findAll(@Query() query: any) {
    return this.parts.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.parts.findOne(Number(id));
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Req() req: any, @Body() dto: CreatePartDto) {
    return this.parts.create(req.user, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Req() req: any, @Body() dto: Partial<CreatePartDto>) {
    return this.parts.update(Number(id), req.user, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: any) {
    return this.parts.remove(Number(id), req.user);
  }
}
