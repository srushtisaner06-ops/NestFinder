import { Response } from 'express';
import { ApiError, ApiResponse } from '@nestfinder/shared';

export function sendSuccess<T>(res: Response, data: T, status = 200, message?: string) {
  const body: ApiResponse<T> = { success: true, data, message };
  return res.status(status).json(body);
}

export function sendError(
  res: Response,
  error: string,
  status = 400,
  code?: string,
  details?: Record<string, string[]>
) {
  const body: ApiError = { success: false, error, code, details };
  return res.status(status).json(body);
}
