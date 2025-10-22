import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBody } from '@nestjs/swagger';
import { TicketPricesService } from './ticket-prices.service';
import { TicketPrice } from './entities/ticket-price.entity';

@ApiTags('🎫 Vé')
@Controller('ticket-prices')
export class TicketPricesController {
  constructor(private readonly ticketPricesService: TicketPricesService) {}

  @Get()
  @ApiOperation({ 
    summary: 'Lấy giá vé',
    description: 'Lấy giá vé dựa trên loại ghế, loại phim, ngày và giờ'
  })
  @ApiQuery({ name: 'typeSeat', description: 'Loại ghế (NORMAL, VIP, COUPLE)', example: 'NORMAL' })
  @ApiQuery({ name: 'typeMovie', description: 'Loại phim (2D, 3D, IMAX)', example: '2D' })
  @ApiQuery({ name: 'date', description: 'Ngày chiếu (YYYY-MM-DD)', example: '2023-12-15' })
  @ApiQuery({ name: 'time', required: false, description: 'Giờ chiếu (HH:MM)', example: '19:00' })
  @ApiResponse({ 
    status: 200, 
    description: 'Giá vé',
    schema: {
      type: 'object',
      properties: {
        price: { type: 'number', example: 150000, description: 'Giá vé (VND)' }
      }
    }
  })
  @ApiResponse({ status: 404, description: 'Không tìm thấy giá vé phù hợp' })
  async getPrice(
    @Query('typeSeat') typeSeat: string,
    @Query('typeMovie') typeMovie: string,
    @Query('date') date: string,
    @Query('time') time: string,
  ) {
    return this.ticketPricesService.getPrice(
      typeSeat,
      typeMovie,
      new Date(date),
      time,
    );
  }

  @Post()
  @ApiOperation({ 
    summary: 'Tạo giá vé mới',
    description: 'Thêm một mức giá vé mới vào hệ thống'
  })
  @ApiBody({ 
    description: 'Thông tin giá vé mới',
    type: TicketPrice,
    schema: {
      type: 'object',
      properties: {
        type_seat: { type: 'string', enum: ['NORMAL', 'VIP', 'COUPLE'], example: 'NORMAL' },
        type_movie: { type: 'string', example: '2D' },
        day_type: { type: 'number', example: 0, description: '0: ngày thường, 1: cuối tuần' },
        price: { type: 'number', example: 150000 },
        start_time: { type: 'string', example: '08:00' },
        end_time: { type: 'string', example: '23:59' }
      },
      required: ['type_seat', 'type_movie', 'day_type', 'price']
    }
  })
  @ApiResponse({ 
    status: 201, 
    description: 'Giá vé đã được tạo thành công',
    type: TicketPrice
  })
  @ApiResponse({ status: 400, description: 'Dữ liệu đầu vào không hợp lệ' })
  async create(@Body() data: Partial<TicketPrice>) {
    return this.ticketPricesService.create(data);
  }
}
