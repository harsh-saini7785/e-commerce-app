import mongoose from 'mongoose';
import { env } from './env';
import { logger } from '../logger/winston.logger';

export const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(env.MONGODB_URI);
    logger.info(`MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
  } catch (error) {
    logger.error('MongoDB connection error: ', error);
    process.exit(1);
  }
};
