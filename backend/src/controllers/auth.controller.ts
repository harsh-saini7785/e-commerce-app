import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';

const authService = new AuthService();

const options = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
};

export const register = asyncHandler(async (req: Request, res: Response) => {
  const user = await authService.register(req.body);
  res.status(201).json(new ApiResponse(201, user, 'User registered successfully. Please check your email to verify.'));
});

export const verifyEmail = asyncHandler(async (req: Request, res: Response) => {
  await authService.verifyEmail(req.params.token);
  res.status(200).json(new ApiResponse(200, null, 'Email verified successfully'));
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { user, accessToken, refreshToken } = await authService.login(req.body);
  
  res
    .status(200)
    .cookie('refreshToken', refreshToken, { ...options, maxAge: 7 * 24 * 60 * 60 * 1000 })
    .json(new ApiResponse(200, { user, accessToken }, 'Login successful'));
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  await authService.logout(req.user._id);
  
  res
    .status(200)
    .clearCookie('refreshToken', options)
    .json(new ApiResponse(200, null, 'Logout successful'));
});

export const refreshTokens = asyncHandler(async (req: Request, res: Response) => {
  const incomingRefreshToken = req.cookies.refreshToken;
  const { accessToken, refreshToken } = await authService.refreshTokens(incomingRefreshToken);
  
  res
    .status(200)
    .cookie('refreshToken', refreshToken, { ...options, maxAge: 7 * 24 * 60 * 60 * 1000 })
    .json(new ApiResponse(200, { accessToken }, 'Tokens refreshed'));
});

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  await authService.forgotPassword(req.body.email);
  res.status(200).json(new ApiResponse(200, null, 'Password reset email sent'));
});

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  await authService.resetPassword(req.params.token, req.body.password);
  res.status(200).json(new ApiResponse(200, null, 'Password reset successful'));
});
