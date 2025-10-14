import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
//import { ConfigModule } from '@nestjs/config';

// Các module chính của hệ thống
import { MoviesModule } from './modules/movies/movies.module'
import { ShowtimesModule } from './modules/showtimes/showtimes.module';
import { BookingsModule } from './modules/bookings/bookings.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { TicketsModule } from './modules/tickets/tickets.module'; 
//import { UsersModule } from './modules/users/users.module'; 
import { TicketPricesModule } from './modules/ticket-prices/ticket-prices.module';
import { User } from './modules/users/entities/user.entity';
import { Booking } from './modules/bookings/entities/booking.entity';
import { Movie } from './modules/movies/entities/movie.entity';
import { SeatsModule } from './modules/seats/seats.module';
import { TicketPrice } from './modules/ticket-prices/entities/ticket-price.entity';
import { Seat } from './modules/seats/entities/seat.entity';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      entities: [User, Booking, Movie, TicketPrice, Seat],
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 3306),
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || 'Vudeptrai1@',
      database: process.env.DB_NAME || 'cinema_db',
      autoLoadEntities: true,
      synchronize: true,
      
    }),
    MoviesModule,
    ShowtimesModule,
    BookingsModule,
    PaymentsModule,
    TicketsModule,
    TicketPricesModule,
    SeatsModule,
  ],
})
export class AppModule {}
