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

  async findOne(id: number): Promise<Seat> {
    const seat = await this.seatRepository.findOne({ 
      where: { id },
      relations: ['showtime', 'bookings']
    });
    if (!seat) {
      throw new Error('Seat not found');
    }
    return seat;
  }

  async update(id: number, seatData: Partial<Seat>): Promise<Seat> {
    const seat = await this.findOne(id);
    Object.assign(seat, seatData);
    return this.seatRepository.save(seat);
  }

  async remove(id: number): Promise<void> {
    const seat = await this.findOne(id);
    await this.seatRepository.remove(seat);
  }
}
