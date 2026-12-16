import { Body, Controller, Post, Res } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UserService } from './user.service.js';
import { ApiResponse } from '@repo/shared';
import { type Request } from 'express';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Post()
  createUser(
    @Body() createUserDto: CreateUserDto,
    @Res() request: Request,
  ): ApiResponse<{
    message: string;
    data: CreateUserDto;
  }> {
    const response = new ApiResponse(
      201,
      'User created successfully',
      new Date().toISOString(),
      request.path,
      this.userService.createUser(createUserDto),
    );
    return response;
  }
}
