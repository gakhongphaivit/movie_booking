import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seat } from './entities/seat.entity';

@Injectable()
export class SeatsService {
  constructor(
    @InjectRepository(Seat)
    private readonly seatRepository: Repository<Seat>,
  ) {}

  async findAll(): Promise<Seat[]> {
    return this.seatRepository.find({ relations: ['showtime'] });
  }

  async create(seatData: Partial<Seat>): Promise<Seat> {
    const seat = this.seatRepository.create(seatData);
    return this.seatRepository.save(seat);
  }
}
