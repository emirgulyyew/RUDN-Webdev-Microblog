import type { NextFunction, Request, Response } from 'express';
import { BadRequestError } from '../types/errors.ts';
import type { CreatePostDto, UpdatePostDto } from '../types/post.types.ts';
import {
  ensurePlainObject,
  parsePositiveInt,
  validateStringField,
} from './validation.utils.ts';

export function validateCreatePost(req: Request, _res: Response, next: NextFunction): void {
  const body = ensurePlainObject(req.body);

  if (body.title === undefined || body.body === undefined || body.authorId === undefined) {
    throw new BadRequestError('Поля title, body и authorId обязательны');
  }

  if (typeof body.authorId !== 'number') {
    throw new BadRequestError('Поле authorId должно быть числом');
  }

  const dto: CreatePostDto = {
    title: validateStringField(body.title, 'title', 1, 100),
    body: validateStringField(body.body, 'body', 1, 5000),
    authorId: parsePositiveInt(body.authorId, 'authorId'),
  };

  req.body = dto;
  next();
}

export function validateUpdatePost(req: Request, _res: Response, next: NextFunction): void {
  const body = ensurePlainObject(req.body);
  const dto: UpdatePostDto = {};

  if (body.title !== undefined) {
    dto.title = validateStringField(body.title, 'title', 1, 100);
  }

  if (body.body !== undefined) {
    dto.body = validateStringField(body.body, 'body', 1, 5000);
  }

  if (dto.title === undefined && dto.body === undefined) {
    throw new BadRequestError('Необходимо передать хотя бы одно поле: title или body');
  }

  req.body = dto;
  next();
}
