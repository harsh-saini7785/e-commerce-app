import { Request, Response, NextFunction } from 'express';
import { ZodObject, ZodError } from 'zod';
import { ApiError } from '../errors/ApiError';

export const validateRequest =
  (schema: ZodObject) =>
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await schema.parseAsync({
          body: req.body,
          query: req.query,
          params: req.params,
        });
        return next();
      } catch (error) {
        if (error instanceof ZodError) {
          const errors = error.issues.map((e) => ({
            path: e.path.join('.'),
            message: e.message,
          }));
          return next(new ApiError(400, 'Validation Error', errors));
        }
        return next(error);
      }
    };
