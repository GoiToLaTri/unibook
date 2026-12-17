import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UserMapperImpl, UserResponse } from '@repo/shared';
import { CreateUserDto } from '../dto/create-user.dto.js';
import { User } from '../model/user.model.js';
import { UserService } from '../user.service.js';
import { AppException } from '#common/exceptions/app.exception.js';
import { UserError } from '../exception/index.js';

@Injectable()
export class UserServiceImpl implements UserService {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,
    private readonly userMapper: UserMapperImpl,
  ) {}

  async createUser(createUserDto: CreateUserDto): Promise<UserResponse> {
    const existingUser = await this.userModel.findOne({
      where: {
        username: createUserDto.username,
      },
    });

    if (existingUser) {
      throw new AppException(UserError.USER_ALREADY_EXISTS);
    }
    const userEntity = this.userMapper.toEntity(createUserDto);
    const user = await this.userModel.create(userEntity);

    return this.userMapper.toResponse(user.get({ plain: true }));
  }
}
