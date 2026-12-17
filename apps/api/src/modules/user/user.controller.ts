import { Body, Controller, Inject, Post, Req } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { USER_SERVICE, type UserService } from './user.service.js';
import { ApiResponse, UserResponse } from '@repo/shared';
import { type Request } from 'express';

@Controller('users')
export class UserController {
  constructor(
    @Inject(USER_SERVICE)
    private readonly userService: UserService,
  ) {}
  @Post()
  async createUser(
    @Body() createUserDto: CreateUserDto,
    @Req() request: Request,
  ): Promise<ApiResponse<UserResponse>> {
    const response = new ApiResponse(
      201,
      'User created successfully',
      new Date().toISOString(),
      request.path,
      await this.userService.createUser(createUserDto),
    );
    return response;
  }
}
