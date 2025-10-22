import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Booking } from './entities/booking.entity';
import { Showtime } from '../showtimes/entities/showtime.entity';
import { Seat } from '../seats/entities/seat.entity';
import { User } from '../users/entities/user.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { CancelBookingDto } from './dto/cancel-booking.dto';
import { FilterBookingDto } from './dto/filter-booking.dto';
import { BookingStatus } from './entities/booking-status.enum';
import { AdminFilterBookingDto } from './dto/admin-filter-booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,

    @InjectRepository(Seat)
    private readonly seatRepo: Repository<Seat>,

    @InjectRepository(Showtime)
    private readonly showtimeRepo: Repository<Showtime>,
  ) {}

  // ✅ Đặt vé
  async createBooking(user: User, dto: CreateBookingDto) {
    // Tìm suất chiếu
    const showtime = await this.showtimeRepo.findOne({
      where: { id: dto.showtimeId },
      relations: ['seats'],
    });
    if (!showtime) {
      throw new NotFoundException('Không tìm thấy suất chiếu');
    }

    // Lấy danh sách ghế
    const seats = await this.seatRepo.find({
      where: { id: In(dto.seatIds) },
    });

    if (seats.length !== dto.seatIds.length) {
      throw new BadRequestException('Một hoặc nhiều ghế không tồn tại');
    }

    // Kiểm tra ghế đã đặt chưa
    const bookedSeats = seats.filter((seat) => seat.isBooked);
    if (bookedSeats.length > 0) {
      throw new BadRequestException(
        `Các ghế đã được đặt: ${bookedSeats.map((s) => s.seatNumber).join(', ')}`
      );
    }

    // Đánh dấu ghế là đã đặt
    for (const seat of seats) {
      seat.isBooked = true;
      await this.seatRepo.save(seat);
    }

    // Tạo booking mới
    const booking = this.bookingRepo.create({
      user,
      showtime,
      seats,
      totalPrice: dto.totalPrice,
      status: BookingStatus.BOOKED,
    });

    await this.bookingRepo.save(booking);

    return { message: 'Đặt vé thành công', booking };
  }

  // ✅ Lấy danh sách vé của user
  async findAll(userId: number, filter?: FilterBookingDto) {
    const where: any = { user: { id: userId } };
    if (filter?.status) where.status = filter.status;

    const bookings = await this.bookingRepo.find({
      where,
      relations: ['showtime', 'showtime.movie', 'seats'],
      order: { created_at: 'DESC' },
    });

    if (!bookings.length) {
      throw new NotFoundException('Không tìm thấy vé nào');
    }

    return bookings;
  }

  // ✅ Hủy vé
  async cancelBooking(userId: number, dto: CancelBookingDto) {
    const booking = await this.bookingRepo.findOne({
      where: { id: dto.bookingId },
      relations: ['showtime', 'user', 'seats'],
    });

    if (!booking) {
      throw new NotFoundException('Không tìm thấy vé');
    }

    if (booking.user?.id !== userId) {
      throw new BadRequestException('Không phải vé của bạn');
    }

    if (booking.status === BookingStatus.CANCELLED) {
      throw new BadRequestException('Vé đã bị hủy trước đó');
    }

    if (new Date(booking.showtime.startTime) <= new Date()) {
      throw new BadRequestException('Không thể hủy vé sau khi suất chiếu đã bắt đầu');
    }

    // ✅ Trả lại ghế
    for (const seat of booking.seats) {
      seat.isBooked = false;
      await this.seatRepo.save(seat);
    }

    booking.status = BookingStatus.CANCELLED;
    await this.bookingRepo.save(booking);

    return { message: 'Hủy vé thành công', booking };
  }

  // ✅ Lấy tất cả vé (dành cho admin hoặc kiểm tra)
  async getAllBookings() {
    return this.bookingRepo.find({
    relations: ['user', 'showtime', 'seats'],
    order: { created_at: 'DESC' },
  });
  }
  
  async findAdminBookings(filter: AdminFilterBookingDto ) {
        const page = parseInt(filter.page || '1', 10);
        const limit = parseInt(filter.limit || '10', 10);
        const skip = (page - 1) * limit;

        const queryBuilder = this.bookingRepo.createQueryBuilder('booking')
            .leftJoinAndSelect('booking.user', 'user')
            .leftJoinAndSelect('booking.showtime', 'showtime')
            .leftJoinAndSelect('showtime.movie', 'movie')
            .leftJoinAndSelect('booking.seats', 'seats')
            .orderBy('booking.created_at', 'DESC');

        // 1. Lọc theo trạng thái
        if (filter.status) {
            queryBuilder.andWhere('booking.status = :status', { status: filter.status });
        }

        // 2. Tìm kiếm (q) - Tìm kiếm theo ID booking, tên người dùng, hoặc tên phim
        if (filter.q) {
            const searchQuery = `%${filter.q}%`;
            queryBuilder.andWhere(
                '(CAST(booking.id AS CHAR) LIKE :query OR user.first_name LIKE :query OR user.last_name LIKE :query OR movie.title LIKE :query)',
                { query: searchQuery }
            );
        }
        
        // 3. Phân trang
        queryBuilder.skip(skip).take(limit);

        const [bookings, total] = await queryBuilder.getManyAndCount();

        return {
            data: bookings,
            total,
            page,
            last_page: Math.ceil(total / limit),
        };
    }
  
}
