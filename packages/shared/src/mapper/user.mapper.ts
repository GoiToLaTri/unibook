import { CreateUserDto } from '../dto/index.js';
import { User } from '../types/index.js';
import { customAlphabet } from 'nanoid';

const customId = customAlphabet('1234567890abcdefghijklmnopqrstuvwxyz', 36);
const customDisplayId = customAlphabet('1234567890abcdefghijklmnopqrstuvwxyz', 8);

export interface UserMapper {
  toDto(user: User): CreateUserDto;
  toEntity(userDto: CreateUserDto): User;
  toResponse(user: User): Omit<User, 'password'>;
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

  toEntity(userDto: CreateUserDto): User {
    const now = new Date();
    return {
      id: customId(),
      email: userDto.email ?? null,
      displayName: userDto.displayName,
      username: userDto.username,
      avatarUrl: null,
      password: userDto.password,
      displayId: `user${customDisplayId()}`,
      provider: userDto.provider,
      role: userDto.role,
      createdAt: now,
      updatedAt: now,
    };
  }

  toResponse(user: User): Omit<User, 'password'> {
    const { password: _, ...response } = user;
    return response;
  }
}
