import { Controller, Post, Get, Patch, Body, Query, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { BookingsService } from './bookings.service';
import { FilterBookingDto } from './dto/filter-booking.dto';
import { CancelBookingDto } from './dto/cancel-booking.dto';
import { CreateBookingDto } from './dto/create-booking.dto';
import { AdminFilterBookingDto } from './dto/admin-filter-booking.dto'; // Thêm Import Admin DTO
import type { Request } from 'express';

@ApiTags('🎫 Đặt vé')
@Controller('bookings')
export class BookingsController {
   constructor(private readonly bookingsService: BookingsService) {}

  // 1. API ĐẶT VÉ (USER: CREATE)
 @Post()
  @ApiOperation({ 
    summary: 'Đặt vé phim',
    description: 'Đặt vé phim cho một suất chiếu cụ thể. Trạng thái ban đầu là PENDING.'
  })
  @ApiBearerAuth('JWT-auth')
  @ApiBody({ type: CreateBookingDto })
  @ApiResponse({ status: 201, description: 'Đặt vé thành công (Trạng thái PENDING)' })
  @ApiResponse({ status: 400, description: 'Dữ liệu đầu vào không hợp lệ hoặc ghế đã được đặt' })
  @ApiResponse({ status: 404, description: 'Không tìm thấy suất chiếu hoặc ghế' })
  @ApiResponse({ status: 401, description: 'Chưa đăng nhập' })
  create(@Req() req: Request, @Body() dto: CreateBookingDto) {
    return this.bookingsService.createBooking(req.user as any, dto);
  }

  // 2. API LẤY VÉ CỦA USER (USER: READ)
  @Get('my-tickets')
  @ApiOperation({ 
    summary: 'Lấy danh sách vé của tôi',
    description: 'Lấy danh sách vé đã đặt của người dùng hiện tại'
  })
  @ApiBearerAuth('JWT-auth')
  @ApiQuery({ name: 'status', required: false, description: 'Trạng thái vé' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Số trang' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Số lượng mỗi trang' })
  @ApiResponse({ status: 200, description: 'Danh sách vé của người dùng' })
  @ApiResponse({ status: 401, description: 'Chưa đăng nhập' })
  getMyTickets(@Req() req: Request, @Query() filter: FilterBookingDto) {
    // SỬA LỖI LOGIC: Thay thế userId hardcode (1) bằng userId từ request
    const userId = (req.user as any)?.id;
    if (!userId) {
        // Trong thực tế, AuthGuard sẽ xử lý 401, nhưng cần check cho an toàn
        throw new Error('User not authenticated'); 
    }
    return this.bookingsService.findAll(userId, filter);
  }

  // 3. API HỦY VÉ (USER: UPDATE/CANCEL)
  @Patch('cancel')
  @ApiOperation({ 
    summary: 'Hủy vé đã đặt',
    description: 'Hủy một vé đã đặt. Không thể hủy nếu đã thanh toán thành công.'
  })
  @ApiBearerAuth('JWT-auth')
  @ApiBody({ type: CancelBookingDto })
  @ApiResponse({ status: 200, description: 'Hủy vé thành công' })
  @ApiResponse({ status: 400, description: 'Không thể hủy vé (đã thanh toán/quá giờ chiếu)' })
  @ApiResponse({ status: 404, description: 'Không tìm thấy vé' })
  @ApiResponse({ status: 401, description: 'Chưa đăng nhập' })
  cancel(@Req() req: Request, @Body() dto: CancelBookingDto) {
    const userId = (req.user as any)?.id;
    if (!userId) {
        throw new Error('User not authenticated'); 
    }
    return this.bookingsService.cancelBooking(userId, dto);
  }

  // 4. API QUẢN LÝ VÉ (ADMIN: READ, SEARCH, PAGINATION)
  @Get()
  @ApiOperation({ 
    summary: 'Quản lý: Tìm kiếm và Phân trang tất cả vé đặt',
    description: 'Lấy danh sách tất cả vé đã đặt trong hệ thống. Hỗ trợ tìm kiếm theo ID/tên user/tên phim và phân trang. (Chỉ admin)'
  })
  @ApiBearerAuth('JWT-auth')
  // Thêm các tham số Query cho Admin
  @ApiQuery({ name: 'q', required: false, description: 'Từ khóa tìm kiếm (ID, Tên user, Tên phim)' })
  @ApiQuery({ name: 'status', required: false, enum: ['PENDING', 'BOOKED', 'CANCELLED'], description: 'Lọc theo trạng thái' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Số trang' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Số lượng mỗi trang' })
  @ApiResponse({ status: 200, description: 'Danh sách vé đặt đã phân trang' })
  @ApiResponse({ status: 401, description: 'Chưa đăng nhập' })
  @ApiResponse({ status: 403, description: 'Không có quyền truy cập' })
  getAll(@Query() filter: AdminFilterBookingDto) { // Thay đổi hàm này để nhận filter
    // Sử dụng logic tìm kiếm/phân trang mới trong service
    return this.bookingsService.findAdminBookings(filter); 
  }

}