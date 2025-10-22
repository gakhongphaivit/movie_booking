
import { IsOptional, IsString, IsIn, IsNumberString, IsNumber, Min, Max } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
export class SearchMoviesDto {
  @ApiPropertyOptional({
    description: 'Từ khóa tìm kiếm phim',
    example: 'Avengers',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  q?: string;
  @ApiPropertyOptional({
    description: 'Trạng thái phim',
    example: 'NOW_SHOWING',
    enum: ['NOW_SHOWING', 'UPCOMING'],
    enumName: 'MovieStatus',
  })
  @IsOptional()
  @IsIn(['NOW_SHOWING', 'UPCOMING'], { 
    message: 'Trạng thái phim phải là NOW_SHOWING hoặc UPCOMING' 
  })
  status?: 'NOW_SHOWING' | 'UPCOMING';
  @ApiPropertyOptional({
    description: 'Thể loại phim',
    example: 'Hành động',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  genre?: string;
  @ApiPropertyOptional({
    description: 'Số trang',
    example: 1,
    minimum: 1,
    default: 1,
  })
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber({}, { message: 'Số trang phải là số' })
  @Min(1, { message: 'Số trang phải lớn hơn 0' })
  page?: number;
  @ApiPropertyOptional({
    description: 'Số lượng phim mỗi trang',
    example: 10,
    minimum: 1,
    maximum: 50,
    default: 10,
  })
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber({}, { message: 'Số lượng phim mỗi trang phải là số' })
  @Min(1, { message: 'Số lượng phim mỗi trang phải lớn hơn 0' })
  @Max(50, { message: 'Số lượng phim mỗi trang không được vượt quá 50' })
  limit?: number;
}