import { UserRepository } from '../repositories/user.repository';
import { ApiError } from '../errors/ApiError';
import { generateRandomToken, sendEmail } from '../helpers/utils.helper';
import { env } from '../config/env';
import jwt from 'jsonwebtoken';

const userRepository = new UserRepository();

export class AuthService {
  async register(data: any) {
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new ApiError(400, 'User with this email already exists');
    }

    const verificationToken = generateRandomToken();

    const user = await userRepository.create({
      ...data,
      verificationToken,
      // Token expires in 24 hours
      verificationTokenExpires: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    const verificationUrl = `${env.NODE_ENV === 'development' ? 'http://localhost:5175' : 'your-production-url'}/verify-email/${verificationToken}`;

    await sendEmail({
      to: user.email,
      subject: 'Email Verification',
      text: `Please verify your email by clicking: ${verificationUrl}`,
    });

    return {
      _id: user._id,
      name: user.name,
      email: user.email,
    };
  }

  async verifyEmail(token: string) {
    const user = await userRepository.findByVerificationToken(token);
    if (!user) {
      throw new ApiError(400, 'Invalid or expired verification token');
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpires = undefined;
    await user.save({ validateBeforeSave: false });

    return true;
  }

  async login(data: any) {
    const user = await userRepository.findByEmail(data.email, true);
    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const isPasswordValid = await user.isPasswordCorrect(data.password);
    if (!isPasswordValid) {
      throw new ApiError(401, 'Invalid email or password');
    }

    if (!user.isVerified) {
      throw new ApiError(401, 'Please verify your email first');
    }

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    const userObj = user.toObject();
    delete userObj.password;
    delete userObj.refreshToken;

    return { user: userObj, accessToken, refreshToken };
  }

  async refreshTokens(refreshToken: string) {
    if (!refreshToken) {
      throw new ApiError(401, 'Unauthorized request');
    }

    try {
      const decodedToken: any = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
      const user = await userRepository.findById(decodedToken._id);

      if (!user || user.refreshToken !== refreshToken) {
        throw new ApiError(401, 'Invalid refresh token');
      }

      const newAccessToken = user.generateAccessToken();
      const newRefreshToken = user.generateRefreshToken();

      user.refreshToken = newRefreshToken;
      await user.save({ validateBeforeSave: false });

      return { accessToken: newAccessToken, refreshToken: newRefreshToken };
    } catch (error) {
      throw new ApiError(401, 'Invalid refresh token');
    }
  }

  async logout(userId: string) {
    await userRepository.updateById(userId, {
      $unset: { refreshToken: 1 } as any
    });
  }

  async forgotPassword(email: string) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    const resetToken = generateRandomToken();
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    await user.save({ validateBeforeSave: false });

    const resetUrl = `${env.NODE_ENV === 'development' ? 'http://localhost:5173' : 'your-production-url'}/reset-password/${resetToken}`;

    await sendEmail({
      to: user.email,
      subject: 'Password Reset',
      text: `Reset your password by clicking: ${resetUrl}`,
    });

    return true;
  }

  async resetPassword(token: string, password: string) {
    const user = await userRepository.findByResetPasswordToken(token);
    if (!user) {
      throw new ApiError(400, 'Invalid or expired reset token');
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    return true;
  }
}
