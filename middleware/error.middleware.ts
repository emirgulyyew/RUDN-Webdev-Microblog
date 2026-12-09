import type { NextFunction, Request, Response } from 'express';
import { HttpError } from '../types/errors.ts';

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ error: 'Маршрут не найден' });
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof HttpError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ error: 'Некорректный формат JSON' });
    return;
  }

  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
}
