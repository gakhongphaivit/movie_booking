import { Controller, Get, Post, Body, Param, Patch, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam } from '@nestjs/swagger';
import { SeatsService } from './seats.service';
import { Seat } from './entities/seat.entity';

@ApiTags('🪑 Ghế')
@Controller('seats')
export class SeatsController {
  constructor(private readonly seatsService: SeatsService) {}

  @Get()
  @ApiOperation({ 
    summary: 'Lấy danh sách tất cả ghế',
    description: 'Lấy danh sách tất cả ghế trong hệ thống'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Danh sách ghế',
    type: [Seat]
  })
  findAll(): Promise<Seat[]> {
    return this.seatsService.findAll();
  }

  @Post()
  @ApiOperation({ 
    summary: 'Tạo ghế mới',
    description: 'Tạo một ghế mới trong phòng chiếu'
  })
  @ApiBody({ 
    description: 'Thông tin ghế mới',
    type: Seat,
    schema: {
      type: 'object',
      properties: {
        seatNumber: { type: 'string', example: 'A1' },
        type: { type: 'string', enum: ['NORMAL', 'VIP', 'COUPLE'], example: 'NORMAL' },
        isAvailable: { type: 'boolean', example: true },
        showtimeId: { type: 'number', example: 1 }
      },
      required: ['seatNumber', 'showtimeId']
    }
  })
  @ApiResponse({ 
    status: 201, 
    description: 'Ghế đã được tạo thành công',
    type: Seat
  })
  @ApiResponse({ status: 400, description: 'Dữ liệu đầu vào không hợp lệ' })
  create(@Body() seatData: Partial<Seat>): Promise<Seat> {
    return this.seatsService.create(seatData);
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Lấy thông tin chi tiết ghế',
    description: 'Lấy thông tin chi tiết của một ghế theo ID'
  })
  @ApiParam({ name: 'id', type: Number, description: 'ID ghế' })
  @ApiResponse({ 
    status: 200, 
    description: 'Thông tin ghế',
    type: Seat
  })
  @ApiResponse({ status: 404, description: 'Không tìm thấy ghế' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Seat> {
    return this.seatsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ 
    summary: 'Cập nhật thông tin ghế',
    description: 'Cập nhật thông tin của một ghế'
  })
  @ApiParam({ name: 'id', type: Number, description: 'ID ghế' })
  @ApiBody({ 
    description: 'Thông tin cập nhật ghế',
    schema: {
      type: 'object',
      properties: {
        seatNumber: { type: 'string', example: 'A1' },
        type: { type: 'string', enum: ['NORMAL', 'VIP', 'COUPLE'], example: 'NORMAL' },
        isAvailable: { type: 'boolean', example: true },
        isBooked: { type: 'boolean', example: false }
      }
    }
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Ghế đã được cập nhật thành công',
    type: Seat
  })
  @ApiResponse({ status: 404, description: 'Không tìm thấy ghế' })
  @ApiResponse({ status: 400, description: 'Dữ liệu đầu vào không hợp lệ' })
  update(@Param('id', ParseIntPipe) id: number, @Body() seatData: Partial<Seat>): Promise<Seat> {
    return this.seatsService.update(id, seatData);
  }

  @Delete(':id')
  @ApiOperation({ 
    summary: 'Xóa ghế',
    description: 'Xóa một ghế khỏi hệ thống'
  })
  @ApiParam({ name: 'id', type: Number, description: 'ID ghế' })
  @ApiResponse({ 
    status: 200, 
    description: 'Ghế đã được xóa thành công'
  })
  @ApiResponse({ status: 404, description: 'Không tìm thấy ghế' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.seatsService.remove(id);
  }
}
