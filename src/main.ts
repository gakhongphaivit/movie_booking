import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

 
  app.enableCors();

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  
  const config = new DocumentBuilder()
    .setTitle('🎬 Hệ Thống Đặt Vé Phim')
   
    .setVersion('1.0.0')
    .setContact(
      'Đội ngũ phát triển',
      'https://git.rikkei.edu.vn/ducanhnguyen03/movie-ticket-booking.git',
      'dev@cinema.com'
    )
    .setLicense('MIT', 'https://opensource.org/licenses/MIT')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Nhập JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addTag('🎬 Phim', 'Quản lý thông tin phim')
    .addTag('🎭 Suất chiếu', 'Quản lý suất chiếu phim')
    .addTag('🎫 Đặt vé', 'Đặt và quản lý vé')
    .addTag('💳 Thanh toán', 'Xử lý thanh toán')
    .addTag('👤 Người dùng', 'Quản lý tài khoản người dùng')
    .addTag('🏢 Rạp chiếu', 'Quản lý rạp và phòng chiếu')
    .addTag('📧 Email', 'Gửi email thông báo')
    .addTag('🔄 Queue', 'Xử lý hàng đợi')
    .addTag('🎭 Thể loại', 'Quản lý thể loại phim')
    .addTag('🎫 Vé', 'Quản lý vé')
    .addTag('🪑 Ghế', 'Quản lý ghế ngồi')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      docExpansion: 'list', 
      filter: true,
      showRequestHeaders: true,
      showCommonExtensions: true,
      defaultModelsExpandDepth: 1,
      defaultModelExpandDepth: 1,
      displayOperationId: false,
      tryItOutEnabled: true,
      requestSnippetsEnabled: true,
      syntaxHighlight: {
        activate: true,
        theme: 'agate'
      }
    },
    customSiteTitle: '🎬 Cinema API Documentation',
    customfavIcon: 'https://nestjs.com/img/logo-small.svg',
    customCss: `
      .swagger-ui .topbar { display: none }
      .swagger-ui .info .title { 
        color: #e74c3c; 
        font-size: 2.5rem;
        font-weight: bold;
        margin-bottom: 0.5rem;
      }
      .swagger-ui .info .description {
        font-size: 1.2rem;
        color: #666;
        margin-bottom: 2rem;
      }
      .swagger-ui .scheme-container { 
        background: #f8f9fa; 
        padding: 15px; 
        border-radius: 8px; 
        margin-bottom: 2rem;
        border: 1px solid #e9ecef;
      }
      
      
      .swagger-ui .opblock {
        margin-bottom: 8px;
        border-radius: 6px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        border: 1px solid #e1e5e9;
        transition: all 0.2s ease;
        background: #fff;
      }
      
      .swagger-ui .opblock:hover {
        box-shadow: 0 2px 6px rgba(0,0,0,0.15);
        border-color: #d1d5da;
      }
      
      .swagger-ui .opblock .opblock-summary {
        padding: 12px 16px;
        border-radius: 6px;
        display: flex;
        align-items: center;
        cursor: pointer;
        background: #fff;
        min-height: 50px;
      }
      
      .swagger-ui .opblock .opblock-summary:hover {
        background: #f6f8fa;
      }
      
      
      .swagger-ui .opblock.opblock-post {
        border-left: 4px solid #49cc90;
      }
      .swagger-ui .opblock.opblock-post .opblock-summary-method {
        background: #49cc90;
        color: white;
        font-weight: bold;
        padding: 4px 8px;
        border-radius: 3px;
        font-size: 11px;
        text-transform: uppercase;
        margin-right: 12px;
        min-width: 50px;
        text-align: center;
        font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      }
      
      .swagger-ui .opblock.opblock-get {
        border-left: 4px solid #61affe;
      }
      .swagger-ui .opblock.opblock-get .opblock-summary-method {
        background: #61affe;
        color: white;
        font-weight: bold;
        padding: 4px 8px;
        border-radius: 3px;
        font-size: 11px;
        text-transform: uppercase;
        margin-right: 12px;
        min-width: 50px;
        text-align: center;
        font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      }
      
      .swagger-ui .opblock.opblock-put {
        border-left: 4px solid #fca130;
      }
      .swagger-ui .opblock.opblock-put .opblock-summary-method {
        background: #fca130;
        color: white;
        font-weight: bold;
        padding: 4px 8px;
        border-radius: 3px;
        font-size: 11px;
        text-transform: uppercase;
        margin-right: 12px;
        min-width: 50px;
        text-align: center;
        font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      }
      
      .swagger-ui .opblock.opblock-delete {
        border-left: 4px solid #f93e3e;
      }
      .swagger-ui .opblock.opblock-delete .opblock-summary-method {
        background: #f93e3e;
        color: white;
        font-weight: bold;
        padding: 4px 8px;
        border-radius: 3px;
        font-size: 11px;
        text-transform: uppercase;
        margin-right: 12px;
        min-width: 50px;
        text-align: center;
        font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      }
      
      .swagger-ui .opblock.opblock-patch {
        border-left: 4px solid #50e3c2;
      }
      .swagger-ui .opblock.opblock-patch .opblock-summary-method {
        background: #50e3c2;
        color: white;
        font-weight: bold;
        padding: 4px 8px;
        border-radius: 3px;
        font-size: 11px;
        text-transform: uppercase;
        margin-right: 12px;
        min-width: 50px;
        text-align: center;
        font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      }
      
      
      .swagger-ui .opblock .opblock-summary-path {
        font-size: 14px;
        font-weight: 600;
        color: #3b4151;
        margin-right: 12px;
        flex: 1;
        font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      }
      
      .swagger-ui .opblock .opblock-summary-description {
        font-size: 13px;
        color: #666;
        flex: 2;
        margin-right: 12px;
        font-style: italic;
      }
      
      /* Icons */
      .swagger-ui .opblock .opblock-summary .opblock-summary-controls {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      
      .swagger-ui .opblock .opblock-summary .opblock-summary-controls .opblock-summary-controls__arrow {
        color: #666;
        font-size: 16px;
      }
      
      .swagger-ui .opblock .opblock-summary .opblock-summary-controls .authorization__btn {
        color: #666;
        font-size: 16px;
      }
      
      /* Cải thiện content khi mở rộng */
      .swagger-ui .opblock .opblock-body {
        padding: 20px;
        background: #fafafa;
        border-top: 1px solid #e9ecef;
      }
      
      /* Cải thiện tags */
      .swagger-ui .opblock-tag {
        margin-bottom: 30px;
        border-bottom: 2px solid #e9ecef;
        padding-bottom: 10px;
      }
      
      .swagger-ui .opblock-tag .opblock-tag-section {
        margin-bottom: 0;
      }
      
      .swagger-ui .opblock-tag .opblock-tag-section h3 {
        font-size: 1.5rem;
        color: #3b4151;
        margin: 0;
        padding: 10px 0;
      }
      
      /* Responsive */
      @media (max-width: 768px) {
        .swagger-ui .opblock .opblock-summary {
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
        }
        
        .swagger-ui .opblock .opblock-summary-path {
          margin-right: 0;
          margin-bottom: 5px;
        }
        
        .swagger-ui .opblock .opblock-summary-description {
          margin-right: 0;
          margin-bottom: 10px;
        }
      }
    `,
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log('🚀 Server đang chạy tại:', `http://localhost:${port}`);
  console.log('📘 Swagger Documentation:', `http://localhost:${port}/api`);
  console.log('🎬 Cinema API v1.0.0 - Sẵn sàng phục vụ!');
}
bootstrap();
