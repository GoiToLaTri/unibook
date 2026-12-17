import { BadRequestException, Logger } from '@nestjs/common';
import { ExecutionContextHost } from '@nestjs/core/helpers/execution-context-host.js';
import { UniqueConstraintError } from 'sequelize';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AllExceptionsFilter } from './all-exceptions.filter.js';

describe('AllExceptionsFilter', () => {
  let filter: AllExceptionsFilter;
  let loggerError: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    filter = new AllExceptionsFilter();
    loggerError = vi
      .spyOn(Logger.prototype, 'error')
      .mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  const createHost = () => {
    const response = {
      status: vi.fn(),
      json: vi.fn(),
    };
    response.status.mockReturnValue(response);

    const host = new ExecutionContextHost([
      { method: 'POST', url: '/users' },
      response,
    ]);

    return { host, response };
  };

  it('preserves the status and message of HTTP validation errors', () => {
    const { host, response } = createHost();

    filter.catch(new BadRequestException('Validation failed'), host);

    expect(response.status).toHaveBeenCalledWith(400);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: 400,
        message: 'Validation failed',
        path: '/users',
      }),
    );
  });

  it('returns conflict for unique constraint violations and logs the database code', () => {
    const { host, response } = createHost();
    const parent = Object.assign(new Error('Duplicate value'), {
      code: 'ER_DUP_ENTRY',
      sql: '',
    });
    const exception = new UniqueConstraintError({ parent });

    filter.catch(exception, host);

    expect(response.status).toHaveBeenCalledWith(409);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: 409,
        message: 'A record with a conflicting unique value already exists',
        path: '/users',
      }),
    );
    expect(loggerError).toHaveBeenCalledWith(
      'POST /users - SequelizeUniqueConstraintError (ER_DUP_ENTRY)',
      expect.any(String),
    );
  });

  it('hides unexpected error details from the response', () => {
    const { host, response } = createHost();

    filter.catch(new Error('Database details'), host);

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: 500,
        message: 'Internal server error',
        path: '/users',
      }),
    );
  });
});
