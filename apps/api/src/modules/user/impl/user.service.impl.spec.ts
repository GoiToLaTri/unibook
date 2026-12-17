import { BadRequestException, type ArgumentMetadata } from '@nestjs/common';
import { AppException } from '#common/exceptions/app.exception.js';
import { UserMapperImpl } from '@repo/shared';
import { ZodValidationPipe } from 'nestjs-zod';
import { Sequelize } from 'sequelize-typescript';
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { CreateUserDto } from '../dto/create-user.dto.js';
import { User } from '../model/user.model.js';
import { UserServiceImpl } from './user.service.impl.js';

const sequelize = new Sequelize({
  dialect: 'mysql',
  database: 'test',
  username: 'test',
  password: 'test',
  host: 'localhost',
  logging: false,
});

describe('UserServiceImpl', () => {
  const validationPipe = new ZodValidationPipe();

  beforeAll(() => {
    sequelize.addModels([User]);
  });

  afterAll(async () => {
    await sequelize.close();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('creates a user from the mapped entity and returns the mapped response', async () => {
    const createUserDto: CreateUserDto = {
      username: 'tringuyen',
      password: 'tringuyen',
      displayName: 'Nguyen Van Tri',
      provider: 'UNIBOOK',
      role: 'READER',
    };
    const userMapper = new UserMapperImpl();
    const userEntity = userMapper.toEntity(createUserDto);
    const userResponse = userMapper.toResponse(userEntity);
    const savedUser = User.build(userEntity);
    const getSpy = vi.spyOn(savedUser, 'get');

    vi.spyOn(User, 'findOne').mockResolvedValue(null);
    const createSpy = vi.spyOn(User, 'create').mockResolvedValue(savedUser);
    const toEntitySpy = vi
      .spyOn(userMapper, 'toEntity')
      .mockReturnValue(userEntity);
    const toResponseSpy = vi.spyOn(userMapper, 'toResponse');

    const service = new UserServiceImpl(User, userMapper);

    await expect(service.createUser(createUserDto)).resolves.toEqual(
      userResponse,
    );
    expect(User.findOne).toHaveBeenCalledWith({
      where: { username: createUserDto.username },
    });
    expect(toEntitySpy).toHaveBeenCalledWith(createUserDto);
    expect(createSpy).toHaveBeenCalledWith(userEntity);
    expect(getSpy).toHaveBeenCalledWith({ plain: true });
    expect(toResponseSpy).toHaveBeenCalledWith(userEntity);
  });

  it('rejects duplicate usernames without creating a user', async () => {
    const createUserDto: CreateUserDto = {
      username: 'tringuyen',
      password: 'tringuyen',
      displayName: 'Nguyen Van Tri',
      provider: 'UNIBOOK',
      role: 'READER',
    };
    const userMapper = new UserMapperImpl();
    const existingUser = User.build(userMapper.toEntity(createUserDto));
    const findOneSpy = vi
      .spyOn(User, 'findOne')
      .mockResolvedValue(existingUser);
    const createSpy = vi.spyOn(User, 'create');
    const toEntitySpy = vi.spyOn(userMapper, 'toEntity');

    const service = new UserServiceImpl(User, userMapper);

    await expect(service.createUser(createUserDto)).rejects.toBeInstanceOf(
      AppException,
    );
    expect(findOneSpy).toHaveBeenCalledWith({
      where: { username: createUserDto.username },
    });
    expect(toEntitySpy).not.toHaveBeenCalled();
    expect(createSpy).not.toHaveBeenCalled();
  });

  describe('CreateUserDto validation', () => {
    const validPayload = {
      username: 'tringuyen',
      password: 'tringuyen',
      displayName: 'Nguyen Van Tri',
    };
    const metadata: ArgumentMetadata = {
      type: 'body',
      metatype: CreateUserDto,
    };

    it('applies default provider and role values', async () => {
      expect(validationPipe.transform(validPayload, metadata)).toMatchObject({
        ...validPayload,
        provider: 'UNIBOOK',
        role: 'READER',
      });
    });

    it.each([
      ['username below minimum length', { ...validPayload, username: 'ab' }],
      [
        'username above maximum length',
        { ...validPayload, username: 'u'.repeat(31) },
      ],
      ['password below minimum length', { ...validPayload, password: 'short' }],
      [
        'display name below minimum length',
        { ...validPayload, displayName: 'A' },
      ],
      ['invalid email', { ...validPayload, email: 'not-an-email' }],
      ['unsupported provider', { ...validPayload, provider: 'UNKNOWN' }],
      ['unsupported role', { ...validPayload, role: 'UNKNOWN' }],
    ])('rejects %s', (_caseName, payload) => {
      expect(() => validationPipe.transform(payload, metadata)).toThrow(
        BadRequestException,
      );
    });
  });
});
