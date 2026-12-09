import * as usersRepo from '../repositories/users.repository.ts';
import { ConflictError, NotFoundError } from '../types/errors.ts';
import type { CreateUserDto, UpdateUserDto, User } from '../types/user.types.ts';

function isUniqueViolation(err: unknown): boolean {
  return typeof err === 'object' && err !== null && 'code' in err && err.code === '23505';
}

export async function getAllUsers(): Promise<User[]> {
  return usersRepo.findAllUsers();
}

export async function getUserById(id: number): Promise<User> {
  const user = await usersRepo.findUserById(id);
  if (!user) {
    throw new NotFoundError('Пользователь не найден');
  }
  return user;
}

export async function createUser(dto: CreateUserDto): Promise<User> {
  try {
    return await usersRepo.createUser(dto);
  } catch (err) {
    if (isUniqueViolation(err)) {
      throw new ConflictError('Пользователь с таким email уже существует');
    }
    throw err;
  }
}

export async function updateUser(id: number, dto: UpdateUserDto): Promise<User> {
  const existing = await usersRepo.findUserById(id);
  if (!existing) {
    throw new NotFoundError('Пользователь не найден');
  }

  try {
    const updated = await usersRepo.updateUser(id, dto);
    if (!updated) {
      throw new NotFoundError('Пользователь не найден');
    }
    return updated;
  } catch (err) {
    if (isUniqueViolation(err)) {
      throw new ConflictError('Пользователь с таким email уже существует');
    }
    throw err;
  }
}

export async function deleteUser(id: number): Promise<void> {
  const deleted = await usersRepo.deleteUser(id);
  if (!deleted) {
    throw new NotFoundError('Пользователь не найден');
  }
}
