import { pool } from '../db/pool.ts';
import type { CreateUserDto, UpdateUserDto, User } from '../types/user.types.ts';

interface UserRow {
  id: number;
  email: string;
  display_name: string;
  created_at: Date;
}

function mapUserRow(row: UserRow): User {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    createdAt: row.created_at.toISOString(),
  };
}

export async function findAllUsers(): Promise<User[]> {
  const result = await pool.query<UserRow>(
    'SELECT id, email, display_name, created_at FROM users ORDER BY id ASC',
  );
  return result.rows.map(mapUserRow);
}

export async function findUserById(id: number): Promise<User | null> {
  const result = await pool.query<UserRow>(
    'SELECT id, email, display_name, created_at FROM users WHERE id = $1',
    [id],
  );
  return result.rows[0] ? mapUserRow(result.rows[0]) : null;
}

export async function createUser(dto: CreateUserDto): Promise<User> {
  const result = await pool.query<UserRow>(
    'INSERT INTO users (email, display_name) VALUES ($1, $2) RETURNING id, email, display_name, created_at',
    [dto.email, dto.displayName],
  );
  return mapUserRow(result.rows[0]);
}

export async function updateUser(id: number, dto: UpdateUserDto): Promise<User | null> {
  const fields: string[] = [];
  const values: unknown[] = [];

  if (dto.email !== undefined) {
    values.push(dto.email);
    fields.push(`email = $${values.length}`);
  }

  if (dto.displayName !== undefined) {
    values.push(dto.displayName);
    fields.push(`display_name = $${values.length}`);
  }

  values.push(id);
  const result = await pool.query<UserRow>(
    `UPDATE users SET ${fields.join(', ')} WHERE id = $${values.length} RETURNING id, email, display_name, created_at`,
    values,
  );

  return result.rows[0] ? mapUserRow(result.rows[0]) : null;
}

export async function deleteUser(id: number): Promise<boolean> {
  const result = await pool.query('DELETE FROM users WHERE id = $1', [id]);
  return (result.rowCount ?? 0) > 0;
}
