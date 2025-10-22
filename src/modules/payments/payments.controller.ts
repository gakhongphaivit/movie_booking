import { Controller, Post, Body, Get, Param, Patch } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';

@ApiTags('💳 Thanh toán')
@Controller('payments')
export class PaymentsController {
  constructor(private svc: PaymentsService) {}

  @Post()
  @ApiOperation({ 
    summary: 'Tạo thanh toán mới',
    description: 'Tạo một giao dịch thanh toán cho vé đã đặt'
  })
  @ApiBody({
    description: 'Thông tin thanh toán',
    schema: {
      type: 'object',
      properties: {
        bookingId: { type: 'number', example: 1, description: 'ID vé đặt' },
             method: { type: 'string', enum: ['VIETQR', 'VNPAY', 'VIETTEL_PAY', 'PAYPAL'], example: 'VNPAY', description: 'Phương thức thanh toán' },
        amount: { type: 'number', example: 200000, description: 'Số tiền thanh toán (VND)' }
      },
      required: ['bookingId', 'method', 'amount']
    }
  })
  @ApiResponse({ 
    status: 201, 
    description: 'Thanh toán đã được tạo thành công',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        bookingId: { type: 'number', example: 1 },
        payment_method: { type: 'string', example: 'VNPAY' },
        payment_status: { type: 'string', example: 'PENDING' },
        amount: { type: 'number', example: 200000 },
        payment_time: { type: 'string', format: 'date-time', example: '2023-12-15T10:30:00Z' }
      }
    }
  })
  @ApiResponse({ status: 404, description: 'Không tìm thấy vé đặt' })
  @ApiResponse({ status: 400, description: 'Dữ liệu đầu vào không hợp lệ' })
  create(@Body() body: { bookingId: number; method: 'VIETQR' | 'VNPAY' | 'VIETTEL_PAY' | 'PAYPAL'; amount: number }) {
    return this.svc.createPayment(body.bookingId, body.method, body.amount);
  }

  @Post('webhook')
  @ApiOperation({ 
    summary: 'Webhook thanh toán',
    description: 'Endpoint nhận callback từ cổng thanh toán'
  })
  @ApiBody({
    description: 'Dữ liệu callback từ cổng thanh toán',
    schema: {
      type: 'object',
      properties: {
        transaction_id: { type: 'string', example: 'TXN123456789' },
        payment_id: { type: 'number', example: 1 },
        status: { type: 'string', example: 'success' },
        amount: { type: 'number', example: 200000 }
      }
    }
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Webhook xử lý thành công',
    schema: {
      type: 'object',
      properties: {
        ok: { type: 'boolean', example: true }
      }
    }
  })
  async webhook(@Body() body: any) {
    // map provider payload -> completePayment
    // this is provider-specific, implement accordingly
    return { ok: true };
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Lấy thông tin thanh toán',
    description: 'Lấy thông tin chi tiết của một giao dịch thanh toán'
  })
  @ApiParam({ name: 'id', type: Number, description: 'ID thanh toán' })
  @ApiResponse({ 
    status: 200, 
    description: 'Thông tin thanh toán',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        booking: { $ref: '#/components/schemas/Booking' },
        payment_method: { type: 'string', example: 'VNPAY' },
        payment_status: { type: 'string', example: 'COMPLETED' },
        amount: { type: 'number', example: 200000 },
        payment_time: { type: 'string', format: 'date-time' },
        transaction_id: { type: 'string', example: 'TXN123456789' }
      }
    }
  })
  @ApiResponse({ status: 404, description: 'Không tìm thấy thanh toán' })
  async getPayment(@Param('id') id: string) {
    return this.svc.getPayment(Number(id));
  }

  @Patch(':id/complete')
  @ApiOperation({ 
    summary: 'Hoàn thành thanh toán',
    description: 'Đánh dấu thanh toán là hoàn thành (dùng cho webhook)'
  })
  @ApiParam({ name: 'id', type: Number, description: 'ID thanh toán' })
  @ApiBody({
    description: 'Thông tin hoàn thành thanh toán',
    schema: {
      type: 'object',
      properties: {
        transactionId: { type: 'string', example: 'TXN123456789' },
        success: { type: 'boolean', example: true }
      },
      required: ['transactionId']
    }
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Thanh toán đã được hoàn thành',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        payment_status: { type: 'string', example: 'COMPLETED' },
        transaction_id: { type: 'string', example: 'TXN123456789' }
      }
    }
  })
  @ApiResponse({ status: 404, description: 'Không tìm thấy thanh toán' })
  async completePayment(
    @Param('id') id: string,
    @Body() body: { transactionId: string; success?: boolean }
  ) {
    return this.svc.completePayment(Number(id), body.transactionId, body.success ?? true);
  }
}
