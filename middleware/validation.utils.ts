import { BadRequestError } from '../types/errors.ts';

export function parsePositiveInt(value: unknown, fieldName: string): number {
  if (typeof value === 'number') {
    if (Number.isInteger(value) && value > 0) {
      return value;
    }
    throw new BadRequestError(`Поле ${fieldName} должно быть целым положительным числом`);
  }

  if (typeof value === 'string' && /^[1-9]\d*$/.test(value)) {
    const parsed = Number(value);
    if (Number.isSafeInteger(parsed)) {
      return parsed;
    }
  }

  throw new BadRequestError(`Параметр ${fieldName} должен быть целым положительным числом`);
}

export function validateStringField(
  value: unknown,
  fieldName: string,
  minLen: number,
  maxLen: number,
): string {
  if (typeof value !== 'string') {
    throw new BadRequestError(`Поле ${fieldName} должно быть строкой`);
  }

  const trimmed = value.trim();
  if (trimmed.length < minLen || trimmed.length > maxLen) {
    throw new BadRequestError(
      `Длина поля ${fieldName} должна быть от ${minLen} до ${maxLen} символов`,
    );
  }

  return trimmed;
}

export function validateEmailField(value: unknown): string {
  if (typeof value !== 'string') {
    throw new BadRequestError('Поле email должно быть строкой');
  }

  const trimmed = value.trim();
  if (trimmed.includes(' ')) {
    throw new BadRequestError('Email не должен содержать пробелы');
  }

  const parts = trimmed.split('@');
  if (parts.length !== 2 || parts[0].length < 1 || parts[1].length < 1) {
    throw new BadRequestError('Некорректный формат email');
  }

  return trimmed;
}

export function ensurePlainObject(body: unknown): Record<string, unknown> {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new BadRequestError('Тело запроса должно быть JSON-объектом');
  }
  return body as Record<string, unknown>;
}
