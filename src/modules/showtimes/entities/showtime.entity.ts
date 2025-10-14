import { 
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn, } from 'typeorm';
import { Booking } from 'src/modules/bookings/entities/booking.entity';
import { Movie } from 'src/modules/movies/entities/movie.entity';
import { Seat } from 'src/modules/seats/entities/seat.entity';


@Entity('showtimes')
export class Showtime {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  movieId: number; // ID phim (tham chiếu sang movies)

  @Column({ type: 'datetime' })
  startTime: Date;

  @Column({ type: 'datetime' })
  endTime: Date;

  @Column()
  room: string;

  @Column({ default: '2D' })
  format: string; // 2D / 3D

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => Booking, (booking) => booking.showtime)
  bookings: Booking[];

  @ManyToOne(() => Movie, (movie) => movie.showtimes, { eager: false })
  @JoinColumn({ name: 'movie_id' })
  movie: Movie;

  @OneToMany(() => Seat, (seat) => seat.showtime)
  seats: Seat[];


}
