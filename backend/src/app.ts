import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { env } from './config/env';
import { errorHandler } from './middleware/error.middleware';

import authRoutes from './routes/auth.routes';
import productRoutes from './routes/product.routes';
import { setupSwagger } from './docs/swagger';

const app: Application = express();

// Security Middlewares
app.use(helmet());
app.use(
  cors({
    origin: env.NODE_ENV === 'development' 
      ? [/^http:\/\/localhost:\d+$/] 
      : 'your-production-url',
    credentials: true,
  })
);

// Utility Middlewares
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.static('public'));
app.use(cookieParser());
app.use(compression());

// Logger Middleware
if (env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Swagger Documentation
setupSwagger(app);

// Routes
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/products', productRoutes);

// Global Error Handler
app.use(errorHandler);

export default app;
