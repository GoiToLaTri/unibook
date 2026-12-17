import { UserResponse } from '@repo/shared';
import { CreateUserDto } from './dto/create-user.dto.js';

export interface UserService {
  createUser(createUserDto: CreateUserDto): Promise<UserResponse>;
}

export const USER_SERVICE = Symbol('USER_SERVICE');
