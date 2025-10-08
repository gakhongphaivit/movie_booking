import { User } from '../users/entities/user.entity';

declare global {
  namespace Express {
    interface Request {
      user?: User; // hoặc: any nếu chưa có entity User
    }
  }
}
