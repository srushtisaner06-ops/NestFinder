import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { sendError } from '../utils/apiResponse';

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode = 400,
    public code?: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    return sendError(res, err.message, err.statusCode, err.code);
  }

  if (err instanceof ZodError) {
    const details: Record<string, string[]> = {};
    err.errors.forEach((e) => {
      const key = e.path.join('.');
      if (!details[key]) details[key] = [];
      details[key].push(e.message);
    });
    return sendError(res, 'Validation failed', 422, 'VALIDATION_ERROR', details);
  }

  console.error(err);
  return sendError(res, 'Internal server error', 500, 'INTERNAL_ERROR');
}
