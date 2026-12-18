import { ExecutionContextHost } from '@nestjs/core/helpers/execution-context-host.js';
import { AppException } from '#common/exceptions/app.exception.js';
import { ZodValidationException } from 'nestjs-zod';
import { UserError } from '../errors/user.error.js';
import { UserExceptionFilter } from './user-exception.filter.js';
import { describe, expect, it, vi } from 'vitest';

describe('UserExceptionFilter', () => {
  const createHost = () => {
    const response = {
      status: vi.fn(),
      json: vi.fn(),
    };
    response.status.mockReturnValue(response);

    const host = new ExecutionContextHost([
      { method: 'GET', path: '/users' },
      response,
    ]);

    return { host, response };
  };

  it('returns the user error code, message, and HTTP status', () => {
    const { host, response } = createHost();

    new UserExceptionFilter().catch(
      new AppException(UserError.USER_NOT_FOUND),
      host,
    );

    expect(response.status).toHaveBeenCalledWith(404);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: 404,
        code: 'USER_001',
        message: 'User not found',
        path: '/users',
        timestamp: expect.any(String),
      }),
    );
  });

  it('maps Zod validation issues to user errors', () => {
    const { host, response } = createHost();
    const exception = new ZodValidationException({
      issues: [
        { message: 'USER_USERNAME_TOO_SHORT', path: ['username'] },
        { message: 'USER_PASSWORD_TOO_SHORT', path: ['password'] },
      ],
    });

    new UserExceptionFilter().catch(exception, host);

    expect(response.status).toHaveBeenCalledWith(400);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: 400,
        code: 'USER_015',
        message: 'Username must be at least 3 characters',
        errors: [
          {
            code: 'USER_015',
            message: 'Username must be at least 3 characters',
            path: ['username'],
          },
          {
            code: 'USER_019',
            message: 'Password must be at least 8 characters',
            path: ['password'],
          },
        ],
        path: '/users',
        timestamp: expect.any(String),
      }),
    );
  });
});
