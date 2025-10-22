import { IsString, IsBoolean, IsDateString, IsOptional, IsNumber, IsNotEmpty, Min, Max } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMovieDto {
  @ApiProperty({
    description: 'Tên phim',
    example: 'Avengers: Endgame',
    minLength: 1,
    maxLength: 255,
  })
  @IsString()
  @IsNotEmpty({ message: 'Tên phim không được để trống' })
  title: string;

  @ApiProperty({
    description: 'Mô tả nội dung phim',
    example: 'Sau khi Thanos thực hiện Snap, các siêu anh hùng còn lại phải đoàn kết để cứu vũ trụ...',
  })
  @IsString()
  @IsNotEmpty({ message: 'Mô tả phim không được để trống' })
  description: string;

  @ApiProperty({
    description: 'Tên đạo diễn',
    example: 'Anthony Russo, Joe Russo',
    maxLength: 255,
  })
  @IsString()
  @IsNotEmpty({ message: 'Tên đạo diễn không được để trống' })
  director: string;

  @ApiProperty({
    description: 'Dàn diễn viên chính',
    example: 'Robert Downey Jr., Chris Evans, Mark Ruffalo',
    maxLength: 255,
  })
  @IsString()
  @IsNotEmpty({ message: 'Dàn diễn viên không được để trống' })
  cast: string;

  @ApiProperty({
    description: 'Thể loại phim',
    example: 'Hành động, Khoa học viễn tưởng',
    maxLength: 255,
  })
  @IsString()
  @IsNotEmpty({ message: 'Thể loại phim không được để trống' })
  genre: string;

  @ApiProperty({
    description: 'Ngày khởi chiếu',
    example: '2023-04-26',
    format: 'date',
  })
  @IsDateString({}, { message: 'Ngày khởi chiếu phải có định dạng hợp lệ (YYYY-MM-DD)' })
  releaseDate: string;

  @ApiProperty({
    description: 'Thời lượng phim (phút)',
    example: 181,
    minimum: 30,
    maximum: 300,
  })
  @IsNumber({}, { message: 'Thời lượng phim phải là số' })
  @Min(30, { message: 'Thời lượng phim tối thiểu 30 phút' })
  @Max(300, { message: 'Thời lượng phim tối đa 300 phút' })
  duration: number;

  @ApiProperty({
    description: 'Trạng thái chiếu phim',
    example: true,
    default: true,
  })
  @IsBoolean({ message: 'Trạng thái chiếu phim phải là true hoặc false' })
  isShowing: boolean;

  @ApiPropertyOptional({
    description: 'URL poster phim',
    example: 'https://example.com/poster.jpg',
    maxLength: 500,
  })
  @IsOptional()
  @IsString()
  posterUrl?: string;
}
