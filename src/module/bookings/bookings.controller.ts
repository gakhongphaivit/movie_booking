import { Controller, Post, Get, Patch, Body, Query, UseGuards, Req } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { FilterBookingDto } from './dto/filter-booking.dto';
import { CancelBookingDto } from './dto/cancel-booking.dto';
import { CreateBookingDto } from './dto/create-booking.dto';
import type { Request } from 'express';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@Req() req: Request, @Body() dto: CreateBookingDto) {
    return this.bookingsService.createBooking(req.user as any, dto);
  }

  @Get('my-tickets')
  getMyTickets(@Req() req, @Query() filter: FilterBookingDto) {
    return this.bookingsService.findAll(1, filter);
  }

  @Patch('cancel')
  cancel(@Req() req, @Body() dto: CancelBookingDto) {
    return this.bookingsService.cancelBooking(req.user.id, dto);
  }

  @Get()
  getAll() {
  return this.bookingsService.getAllBookings();
}

}
