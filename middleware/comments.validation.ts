import type { NextFunction, Request, Response } from 'express';
import { BadRequestError } from '../types/errors.ts';
import type { CreateCommentDto, UpdateCommentDto } from '../types/comment.types.ts';
import {
  ensurePlainObject,
  parsePositiveInt,
  validateStringField,
} from './validation.utils.ts';

export function validateCreateComment(req: Request, _res: Response, next: NextFunction): void {
  const body = ensurePlainObject(req.body);

  if (body.body === undefined || body.authorId === undefined) {
    throw new BadRequestError('Поля body и authorId обязательны');
  }

  if (typeof body.authorId !== 'number') {
    throw new BadRequestError('Поле authorId должно быть числом');
  }

  const dto: CreateCommentDto = {
    body: validateStringField(body.body, 'body', 1, 1000),
    authorId: parsePositiveInt(body.authorId, 'authorId'),
  };

  req.body = dto;
  next();
}

export function validateUpdateComment(req: Request, _res: Response, next: NextFunction): void {
  const body = ensurePlainObject(req.body);

  if (body.body === undefined) {
    throw new BadRequestError('Поле body обязательно');
  }

  const dto: UpdateCommentDto = {
    body: validateStringField(body.body, 'body', 1, 1000),
  };

  req.body = dto;
  next();
}
