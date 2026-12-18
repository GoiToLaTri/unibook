import {
  Body,
  Controller,
  Inject,
  Post,
  Req,
  UseFilters,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { USER_SERVICE, type UserService } from './user.service.js';
import { ApiResponse, UserResponse } from '@repo/shared';
import { type Request } from 'express';
import { UserExceptionFilter } from './exception/index.js';

@Controller('users')
@UseFilters(UserExceptionFilter)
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
