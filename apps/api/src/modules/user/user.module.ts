import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { UserMapperImpl } from '@repo/shared';
import { User } from './model/user.model.js';
import { UserController } from './user.controller.js';
import { USER_SERVICE } from './user.service.js';
import { UserServiceImpl } from './impl/user.service.impl.js';

@Module({
  imports: [SequelizeModule.forFeature([User])],
  controllers: [UserController],
  providers: [
    UserMapperImpl,
    { provide: USER_SERVICE, useClass: UserServiceImpl },
  ],
})
export class UserModule {}
