import type { NextFunction, Request, Response } from 'express';
import { BadRequestError } from '../types/errors.ts';
import type { CreateUserDto, UpdateUserDto } from '../types/user.types.ts';
import {
  ensurePlainObject,
  validateEmailField,
  validateStringField,
} from './validation.utils.ts';

export function validateCreateUser(req: Request, _res: Response, next: NextFunction): void {
  const body = ensurePlainObject(req.body);

  if (body.email === undefined || body.displayName === undefined) {
    throw new BadRequestError('Поля email и displayName обязательны');
  }

  const dto: CreateUserDto = {
    email: validateEmailField(body.email),
    displayName: validateStringField(body.displayName, 'displayName', 1, 50),
  };

  req.body = dto;
  next();
}

export function validateUpdateUser(req: Request, _res: Response, next: NextFunction): void {
  const body = ensurePlainObject(req.body);
  const dto: UpdateUserDto = {};

  if (body.email !== undefined) {
    dto.email = validateEmailField(body.email);
  }

  if (body.displayName !== undefined) {
    dto.displayName = validateStringField(body.displayName, 'displayName', 1, 50);
  }

  if (dto.email === undefined && dto.displayName === undefined) {
    throw new BadRequestError('Необходимо передать хотя бы одно поле: email или displayName');
  }

  req.body = dto;
  next();
}
