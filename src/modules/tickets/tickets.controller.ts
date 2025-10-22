import { Controller, Get, Param, Patch } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { TicketsService } from './tickets.service';
import { Movie } from '../movies/entities/movie.entity';

@ApiTags('🎫 Vé')
@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get('user/:userId')
  @ApiOperation({ 
    summary: 'Lấy danh sách vé của người dùng',
    description: 'Lấy tất cả vé đã đặt của một người dùng cụ thể'
  })
  @ApiParam({ name: 'userId', type: Number, description: 'ID người dùng' })
  @ApiResponse({ 
    status: 200, 
    description: 'Danh sách vé của người dùng',
    schema: {
      type: 'array',
      items: { $ref: '#/components/schemas/Booking' }
    }
  })
  @ApiResponse({ status: 404, description: 'Không tìm thấy người dùng' })
  getUserTickets(@Param('userId') userId: number) {
    return this.ticketsService.getUserTickets(userId);
  }

  @Patch('cancel/:id')
  @ApiOperation({ 
    summary: 'Hủy vé',
    description: 'Hủy một vé đã đặt'
  })
  @ApiParam({ name: 'id', type: Number, description: 'ID vé đặt' })
  @ApiResponse({ 
    status: 200, 
    description: 'Hủy vé thành công',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Booking cancelled' }
      }
    }
  })
  @ApiResponse({ status: 400, description: 'Không thể hủy vé (đã thanh toán hoặc suất chiếu đã bắt đầu)' })
  @ApiResponse({ status: 404, description: 'Không tìm thấy vé' })
  cancelTicket(@Param('id') bookingId: number) {
    return this.ticketsService.cancelTicket(bookingId, 1 );
  }
}
