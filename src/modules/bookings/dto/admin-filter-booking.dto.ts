import { IsOptional, IsEnum, IsNumberString, IsString } from 'class-validator';
import { BookingStatus } from '../entities/booking-status.enum';

export class AdminFilterBookingDto {
  @IsOptional()
  @IsString()
  q?: string; // Từ khóa tìm kiếm (ID, Tên người dùng, Tên phim)

  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus; // Lọc theo trạng thái

  @IsOptional()
  @IsNumberString()
  page?: string; // Trang hiện tại (mặc định 1)

  @IsOptional()
  @IsNumberString()
  limit?: string; // Số lượng mục trên mỗi trang (mặc định 10)
}