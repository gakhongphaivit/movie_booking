import { Controller, Get, Post, Body } from '@nestjs/common';
import { SeatsService } from './seats.service';
import { Seat } from './entities/seat.entity';

@Controller('seats')
export class SeatsController {
  constructor(private readonly seatsService: SeatsService) {}

  @Get()
  findAll(): Promise<Seat[]> {
    return this.seatsService.findAll();
  }

  @Post()
  create(@Body() seatData: Partial<Seat>): Promise<Seat> {
    return this.seatsService.create(seatData);
  }
}
