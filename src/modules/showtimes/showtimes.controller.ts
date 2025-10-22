import { Controller, Get, Post, Query, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiParam, ApiBody } from '@nestjs/swagger';
import { ShowtimesService } from './showtimes.service';
import { CreateShowtimeDto } from './dto/create-showtime.dto';

@ApiTags('🎭 Suất chiếu')
@Controller('showtimes')
export class ShowtimesController {
  constructor(private readonly showtimesService: ShowtimesService) {}

  @Get()
  @ApiOperation({ 
    summary: 'Lấy danh sách tất cả suất chiếu',
    description: 'Lấy danh sách tất cả suất chiếu đang hoạt động'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Danh sách suất chiếu',
    schema: {
      type: 'array',
      items: { $ref: '#/components/schemas/Showtime' }
    }
  })
  findAll() {
    return this.showtimesService.findAll();
  }

  @Get('movie/:movieId')
  @ApiOperation({ 
    summary: 'Lấy suất chiếu theo phim',
    description: 'Lấy tất cả suất chiếu của một phim cụ thể'
  })
  @ApiParam({ name: 'movieId', type: Number, description: 'ID phim' })
  @ApiResponse({ 
    status: 200, 
    description: 'Danh sách suất chiếu của phim',
    schema: {
      type: 'array',
      items: { $ref: '#/components/schemas/Showtime' }
    }
  })
  @ApiResponse({ status: 404, description: 'Không tìm thấy phim' })
  findByMovie(@Param('movieId') movieId: string) {
    return this.showtimesService.findByMovie(+movieId);
  }

  @Get('date')
  @ApiOperation({ 
    summary: 'Lấy suất chiếu theo ngày',
    description: 'Lấy tất cả suất chiếu trong một ngày cụ thể'
  })
  @ApiQuery({ name: 'date', description: 'Ngày chiếu (YYYY-MM-DD)', example: '2023-12-15' })
  @ApiResponse({ 
    status: 200, 
    description: 'Danh sách suất chiếu trong ngày',
    schema: {
      type: 'array',
      items: { $ref: '#/components/schemas/Showtime' }
    }
  })
  findByDate(@Query('date') date: string) {
    return this.showtimesService.findByDate(date);
  }

  @Get('room')
  @ApiOperation({ 
    summary: 'Lấy suất chiếu theo phòng',
    description: 'Lấy tất cả suất chiếu trong một phòng chiếu cụ thể'
  })
  @ApiQuery({ name: 'room', description: 'Tên phòng chiếu', example: 'Phòng 1' })
  @ApiResponse({ 
    status: 200, 
    description: 'Danh sách suất chiếu trong phòng',
    schema: {
      type: 'array',
      items: { $ref: '#/components/schemas/Showtime' }
    }
  })
  findByRoom(@Query('room') room: string) {
    return this.showtimesService.findByRoom(room);
  }

  @Post()
  @ApiOperation({ 
    summary: 'Tạo suất chiếu mới',
    description: 'Tạo một suất chiếu mới cho phim'
  })
  @ApiBody({ type: CreateShowtimeDto })
  @ApiResponse({ 
    status: 201, 
    description: 'Suất chiếu đã được tạo thành công',
    type: CreateShowtimeDto
  })
  @ApiResponse({ status: 400, description: 'Dữ liệu đầu vào không hợp lệ' })
  create(@Body() dto: CreateShowtimeDto) {
    return this.showtimesService.create(dto);
  }
}
