import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UserService {
  createUser(createUserDto: CreateUserDto) {
    return { message: 'User created successfully', data: createUserDto };
  }
}
