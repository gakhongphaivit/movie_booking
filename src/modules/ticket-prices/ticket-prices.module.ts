import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketPrice } from './entities/ticket-price.entity';
import { TicketPricesService } from './ticket-prices.service';
import { TicketPricesController } from './ticket-prices.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TicketPrice])],
  controllers :[TicketPricesController],
  providers: [TicketPricesService],
  exports: [TicketPricesService],
})
export class TicketPricesModule {}
