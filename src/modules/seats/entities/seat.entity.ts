import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, ManyToMany } from 'typeorm';
import { Showtime } from 'src/modules/showtimes/entities/showtime.entity';
import { Booking } from 'src/modules/bookings/entities/booking.entity';

export enum SeatType {
  NORMAL = 'NORMAL',
  VIP = 'VIP',
  COUPLE = 'COUPLE',
}

@Entity('seats')
export class Seat {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  seatNumber: string;

  @Column({
    type: 'enum',
    enum: SeatType,
    default: SeatType.NORMAL,
  })
  type: SeatType;

  @Column({ default: true })
  isAvailable: boolean;

  @ManyToOne(() => Showtime, (showtime) => showtime.seats, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'showtime_id' })
  showtime: Showtime;

  @ManyToMany(() => Booking, (booking) => booking.seats)

  bookings: Booking[];

  @Column({ type: 'boolean', default: false })
  isBooked: boolean;
}
