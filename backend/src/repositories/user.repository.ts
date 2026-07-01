import { User } from '../models/User';
import { IUser } from '../interfaces/user.interface';

export class UserRepository {
  async create(userData: Partial<IUser>): Promise<IUser> {
    return await User.create(userData);
  }

  async findByEmail(email: string, includePassword = false): Promise<IUser | null> {
    const query = User.findOne({ email });
    if (includePassword) {
      query.select('+password');
    }
    return await query.exec();
  }

  async findById(id: string): Promise<IUser | null> {
    return await User.findById(id).exec();
  }

  async findByVerificationToken(token: string): Promise<IUser | null> {
    return await User.findOne({
      verificationToken: token,
      verificationTokenExpires: { $gt: Date.now() },
    }).exec();
  }

  async findByResetPasswordToken(token: string): Promise<IUser | null> {
    return await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    }).exec();
  }

  async updateById(id: string, updateData: Partial<IUser>): Promise<IUser | null> {
    return await User.findByIdAndUpdate(id, updateData, { new: true }).exec();
  }
}
