import type { Request, Response } from 'express';
import { parsePositiveInt } from '../middleware/validation.utils.ts';
import * as usersService from '../services/users.service.ts';
import type { CreateUserDto, UpdateUserDto } from '../types/user.types.ts';

export async function getUsers(_req: Request, res: Response): Promise<void> {
  const users = await usersService.getAllUsers();
  res.status(200).json(users);
}

export async function getUserById(req: Request, res: Response): Promise<void> {
  const id = parsePositiveInt(req.params.id, 'id');
  const user = await usersService.getUserById(id);
  res.status(200).json(user);
}

export async function createUser(req: Request, res: Response): Promise<void> {
  const dto = req.body as CreateUserDto;
  const user = await usersService.createUser(dto);
  res.status(201).json(user);
}

export async function updateUser(req: Request, res: Response): Promise<void> {
  const id = parsePositiveInt(req.params.id, 'id');
  const dto = req.body as UpdateUserDto;
  const user = await usersService.updateUser(id, dto);
  res.status(200).json(user);
}

export async function deleteUser(req: Request, res: Response): Promise<void> {
  const id = parsePositiveInt(req.params.id, 'id');
  await usersService.deleteUser(id);
  res.status(204).send();
}
