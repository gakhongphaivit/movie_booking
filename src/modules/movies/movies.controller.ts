import { Controller, Get, Post, Body, Param, Query, HttpStatus, ParseIntPipe } from '@nestjs/common';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { SearchMoviesDto } from './dto/search-movies.dto';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBody, 
  ApiParam, 
  ApiQuery,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiNotFoundResponse,
  ApiBadRequestResponse,
} from '@nestjs/swagger';

@ApiTags('🎬 Phim')
@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Get()
  @ApiOperation({ 
    summary: 'Lấy danh sách tất cả phim',
    description: 'Trả về danh sách tất cả phim trong hệ thống với phân trang'
  })
  @ApiOkResponse({
    description: 'Lấy danh sách phim thành công',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 1 },
              title: { type: 'string', example: 'Avengers: Endgame' },
              description: { type: 'string', example: 'Sau khi Thanos thực hiện Snap...' },
              director: { type: 'string', example: 'Anthony Russo, Joe Russo' },
              cast: { type: 'string', example: 'Robert Downey Jr., Chris Evans' },
              genre: { type: 'string', example: 'Hành động, Khoa học viễn tưởng' },
              releaseDate: { type: 'string', format: 'date', example: '2023-04-26' },
              duration: { type: 'number', example: 181 },
              isShowing: { type: 'boolean', example: true },
              posterUrl: { type: 'string', example: 'https://example.com/poster.jpg' },
            }
          }
        },
        total: { type: 'number', example: 25 },
        page: { type: 'number', example: 1 },
        limit: { type: 'number', example: 10 }
      }
    }
  })
  @ApiQuery({ name: 'page', required: false, description: 'Số trang', example: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Số lượng phim mỗi trang', example: 10 })
  findAll(@Query() searchDto: SearchMoviesDto) {
    return this.moviesService.findAll(searchDto);
  }

  @Get('search')
  @ApiOperation({ 
    summary: 'Tìm kiếm phim',
    description: 'Tìm kiếm phim theo từ khóa, thể loại, trạng thái'
  })
  @ApiOkResponse({
    description: 'Tìm kiếm phim thành công',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 1 },
              title: { type: 'string', example: 'Avengers: Endgame' },
              description: { type: 'string', example: 'Sau khi Thanos thực hiện Snap...' },
              director: { type: 'string', example: 'Anthony Russo, Joe Russo' },
              cast: { type: 'string', example: 'Robert Downey Jr., Chris Evans' },
              genre: { type: 'string', example: 'Hành động, Khoa học viễn tưởng' },
              releaseDate: { type: 'string', format: 'date', example: '2023-04-26' },
              duration: { type: 'number', example: 181 },
              isShowing: { type: 'boolean', example: true },
              posterUrl: { type: 'string', example: 'https://example.com/poster.jpg' },
            }
          }
        },
        total: { type: 'number', example: 5 },
        page: { type: 'number', example: 1 },
        limit: { type: 'number', example: 10 }
      }
    }
  })
  @ApiQuery({ name: 'q', required: false, description: 'Từ khóa tìm kiếm', example: 'Avengers' })
  @ApiQuery({ name: 'status', required: false, description: 'Trạng thái phim', enum: ['NOW_SHOWING', 'UPCOMING'] })
  @ApiQuery({ name: 'genre', required: false, description: 'Thể loại phim', example: 'Hành động' })
  @ApiQuery({ name: 'page', required: false, description: 'Số trang', example: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Số lượng phim mỗi trang', example: 10 })
  search(@Query() searchDto: SearchMoviesDto) {
    return this.moviesService.search(searchDto);
  }

  @Get('now-showing')
  @ApiOperation({ 
    summary: 'Lấy danh sách phim đang chiếu',
    description: 'Trả về danh sách các phim đang được chiếu tại rạp'
  })
  @ApiOkResponse({
    description: 'Lấy danh sách phim đang chiếu thành công',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'number', example: 1 },
          title: { type: 'string', example: 'Avengers: Endgame' },
          description: { type: 'string', example: 'Sau khi Thanos thực hiện Snap...' },
          director: { type: 'string', example: 'Anthony Russo, Joe Russo' },
          cast: { type: 'string', example: 'Robert Downey Jr., Chris Evans' },
          genre: { type: 'string', example: 'Hành động, Khoa học viễn tưởng' },
          releaseDate: { type: 'string', format: 'date', example: '2023-04-26' },
          duration: { type: 'number', example: 181 },
          isShowing: { type: 'boolean', example: true },
          posterUrl: { type: 'string', example: 'https://example.com/poster.jpg' },
        }
      }
    }
  })
  findNowShowing() {
    return this.moviesService.findByStatus(true);
  }

  @Get('upcoming')
  @ApiOperation({ 
    summary: 'Lấy danh sách phim sắp chiếu',
    description: 'Trả về danh sách các phim sắp được chiếu tại rạp'
  })
  @ApiOkResponse({
    description: 'Lấy danh sách phim sắp chiếu thành công',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'number', example: 2 },
          title: { type: 'string', example: 'Spider-Man: No Way Home' },
          description: { type: 'string', example: 'Peter Parker phải đối mặt với những kẻ thù từ các vũ trụ khác...' },
          director: { type: 'string', example: 'Jon Watts' },
          cast: { type: 'string', example: 'Tom Holland, Zendaya, Benedict Cumberbatch' },
          genre: { type: 'string', example: 'Hành động, Siêu anh hùng' },
          releaseDate: { type: 'string', format: 'date', example: '2023-12-17' },
          duration: { type: 'number', example: 148 },
          isShowing: { type: 'boolean', example: false },
          posterUrl: { type: 'string', example: 'https://example.com/spiderman-poster.jpg' },
        }
      }
    }
  })
  findUpcoming() {
    return this.moviesService.findByStatus(false);
  }

  @Get('genre/:genre')
  @ApiOperation({ 
    summary: 'Lấy danh sách phim theo thể loại',
    description: 'Trả về danh sách phim thuộc thể loại được chỉ định'
  })
  @ApiParam({ 
    name: 'genre', 
    description: 'Tên thể loại phim', 
    example: 'Hành động',
    type: 'string'
  })
  @ApiOkResponse({
    description: 'Lấy danh sách phim theo thể loại thành công',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'number', example: 1 },
          title: { type: 'string', example: 'Avengers: Endgame' },
          description: { type: 'string', example: 'Sau khi Thanos thực hiện Snap...' },
          director: { type: 'string', example: 'Anthony Russo, Joe Russo' },
          cast: { type: 'string', example: 'Robert Downey Jr., Chris Evans' },
          genre: { type: 'string', example: 'Hành động, Khoa học viễn tưởng' },
          releaseDate: { type: 'string', format: 'date', example: '2023-04-26' },
          duration: { type: 'number', example: 181 },
          isShowing: { type: 'boolean', example: true },
          posterUrl: { type: 'string', example: 'https://example.com/poster.jpg' },
        }
      }
    }
  })
  @ApiNotFoundResponse({ description: 'Không tìm thấy phim thuộc thể loại này' })
  findByGenre(@Param('genre') genre: string) {
    return this.moviesService.findByGenre(genre);
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Lấy thông tin chi tiết phim',
    description: 'Trả về thông tin chi tiết của một phim cụ thể'
  })
  @ApiParam({ 
    name: 'id', 
    description: 'ID của phim', 
    example: 1,
    type: 'number'
  })
  @ApiOkResponse({
    description: 'Lấy thông tin phim thành công',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        title: { type: 'string', example: 'Avengers: Endgame' },
        description: { type: 'string', example: 'Sau khi Thanos thực hiện Snap, các siêu anh hùng còn lại phải đoàn kết để cứu vũ trụ...' },
        director: { type: 'string', example: 'Anthony Russo, Joe Russo' },
        cast: { type: 'string', example: 'Robert Downey Jr., Chris Evans, Mark Ruffalo' },
        genre: { type: 'string', example: 'Hành động, Khoa học viễn tưởng' },
        releaseDate: { type: 'string', format: 'date', example: '2023-04-26' },
        duration: { type: 'number', example: 181 },
        isShowing: { type: 'boolean', example: true },
        posterUrl: { type: 'string', example: 'https://example.com/poster.jpg' },
        showtimes: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 1 },
              startTime: { type: 'string', format: 'date-time', example: '2023-12-15T19:00:00Z' },
              endTime: { type: 'string', format: 'date-time', example: '2023-12-15T22:01:00Z' },
              theater: { type: 'string', example: 'CGV Vincom' },
              screen: { type: 'string', example: 'Phòng 1' },
            }
          }
        }
      }
    }
  })
  @ApiNotFoundResponse({ description: 'Không tìm thấy phim với ID này' })
  @ApiBadRequestResponse({ description: 'ID phim không hợp lệ' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.moviesService.findOne(id);
  }

  @Post()
  @ApiOperation({ 
    summary: 'Tạo phim mới',
    description: 'Tạo một phim mới trong hệ thống (chỉ dành cho admin)'
  })
  @ApiBearerAuth('JWT-auth')
  @ApiBody({ 
    type: CreateMovieDto,
    description: 'Thông tin phim mới',
    examples: {
      'Avengers Movie': {
        summary: 'Phim Avengers',
        description: 'Ví dụ tạo phim Avengers',
        value: {
          title: 'Avengers: Endgame',
          description: 'Sau khi Thanos thực hiện Snap, các siêu anh hùng còn lại phải đoàn kết để cứu vũ trụ...',
          director: 'Anthony Russo, Joe Russo',
          cast: 'Robert Downey Jr., Chris Evans, Mark Ruffalo',
          genre: 'Hành động, Khoa học viễn tưởng',
          releaseDate: '2023-04-26',
          duration: 181,
          isShowing: true,
          posterUrl: 'https://example.com/avengers-poster.jpg'
        }
      },
      'Romance Movie': {
        summary: 'Phim tình cảm',
        description: 'Ví dụ tạo phim tình cảm',
        value: {
          title: 'Titanic',
          description: 'Câu chuyện tình yêu trên con tàu Titanic...',
          director: 'James Cameron',
          cast: 'Leonardo DiCaprio, Kate Winslet',
          genre: 'Tình cảm, Lịch sử',
          releaseDate: '2023-12-15',
          duration: 194,
          isShowing: false,
          posterUrl: 'https://example.com/titanic-poster.jpg'
        }
      }
    }
  })
  @ApiCreatedResponse({
    description: 'Tạo phim thành công',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        title: { type: 'string', example: 'Avengers: Endgame' },
        description: { type: 'string', example: 'Sau khi Thanos thực hiện Snap...' },
        director: { type: 'string', example: 'Anthony Russo, Joe Russo' },
        cast: { type: 'string', example: 'Robert Downey Jr., Chris Evans' },
        genre: { type: 'string', example: 'Hành động, Khoa học viễn tưởng' },
        releaseDate: { type: 'string', format: 'date', example: '2023-04-26' },
        duration: { type: 'number', example: 181 },
        isShowing: { type: 'boolean', example: true },
        posterUrl: { type: 'string', example: 'https://example.com/poster.jpg' },
        createdAt: { type: 'string', format: 'date-time', example: '2023-12-15T10:30:00Z' },
        updatedAt: { type: 'string', format: 'date-time', example: '2023-12-15T10:30:00Z' }
      }
    }
  })
  @ApiBadRequestResponse({ 
    description: 'Dữ liệu đầu vào không hợp lệ',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 400 },
        message: { 
          type: 'array', 
          items: { type: 'string' },
          example: ['Tên phim không được để trống', 'Thời lượng phim phải là số']
        },
        error: { type: 'string', example: 'Bad Request' }
      }
    }
  })
  @ApiResponse({ status: 401, description: 'Không có quyền truy cập' })
  @ApiResponse({ status: 403, description: 'Token không hợp lệ' })
  create(@Body() createMovieDto: CreateMovieDto) {
    return this.moviesService.create(createMovieDto);
  }
}
