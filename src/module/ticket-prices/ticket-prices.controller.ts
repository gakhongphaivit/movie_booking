import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { TicketPricesService } from './ticket-prices.service';
import { TicketPrice } from './entities/ticket-price.entity';

@Controller('ticket-prices')
export class TicketPricesController {
  constructor(private readonly ticketPricesService: TicketPricesService) {}

  // GET: lấy giá vé theo query
  @Get()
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

  // POST: thêm giá vé mới
  @Post()
  async create(@Body() data: Partial<TicketPrice>) {
    return this.ticketPricesService.create(data);
  }
}
