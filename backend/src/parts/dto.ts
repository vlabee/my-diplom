import { IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePartDto {
  @Type(() => Number)
  @IsInt()
  categoryId: number;

  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  brand: string;

  @IsString()
  model: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  yearFrom?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  yearTo?: number;

  @IsString()
  condition: string;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  price: number;

  @IsString()
  city: string;

  @IsOptional()
  @IsString()
  vinCode?: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;
}
