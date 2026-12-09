export interface User {
  id: number;
  email: string;
  displayName: string;
  createdAt: string;
}

export interface CreateUserDto {
  email: string;
  displayName: string;
}

export interface UpdateUserDto {
  email?: string;
  displayName?: string;
}
