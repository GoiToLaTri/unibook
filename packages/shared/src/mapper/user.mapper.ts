import { CreateUserDto } from '../dto/index.js';
import { User } from '../types/index.js';

export interface UserMapper {
  toDto(user: User): CreateUserDto;
  toEntity(userDto: CreateUserDto): Promise<Omit<User, 'id'>>;
  toResponse(user: User): Omit<User, 'provider' | 'role'>;
}

export class UserMapperImpl implements UserMapper {
  toDto(user: User): CreateUserDto {
    return {
      email: user.email ?? undefined,
      displayName: user.displayName,
      provider: user.provider,
      role: user.role,
      username: user.username,
      password: '',
    };
  }

  async toEntity(userDto: CreateUserDto): Promise<Omit<User, 'id'>> {
    const now = new Date().toISOString();
    const { customAlphabet } = await import('nanoid');
    const nanoid = customAlphabet('1234567890abcdefghijklmnopqrstuvwxyz', 8);

    return {
      email: userDto.email ?? null,
      displayName: userDto.displayName,
      username: userDto.username,
      avatarUrl: null,
      password: userDto.password,
      displayId: `user${nanoid()}`,
      provider: userDto.provider,
      role: userDto.role,
      createdAt: now,
      updatedAt: now,
    };
  }

  toResponse(user: User): Omit<User, 'provider' | 'role'> {
    const { ...response } = user;
    return response;
  }
}
