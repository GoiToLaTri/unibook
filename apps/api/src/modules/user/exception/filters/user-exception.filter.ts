import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ZodValidationException } from 'nestjs-zod';
import { AppException } from '#common/exceptions/app.exception.js';
import { UserError } from '../errors/user.error.js';

@Catch(AppException, ZodValidationException)
export class UserExceptionFilter implements ExceptionFilter<
  AppException | ZodValidationException
> {
  catch(
    exception: AppException | ZodValidationException,
    host: ArgumentsHost,
  ): void {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const request = context.getRequest<Request>();

    if (exception instanceof ZodValidationException) {
      const errors = getUserValidationErrors(exception);
      const firstError = errors[0];

      response.status(HttpStatus.BAD_REQUEST).json({
        statusCode: HttpStatus.BAD_REQUEST,
        ...(firstError?.code ? { code: firstError.code } : {}),
        message: firstError?.message ?? 'Validation failed',
        errors,
        timestamp: new Date().toISOString(),
        path: request.path,
      });
      return;
    }

    const errorResponse = exception.getResponse();
    if (
      typeof errorResponse !== 'object' ||
      errorResponse === null ||
      !('code' in errorResponse) ||
      typeof errorResponse.code !== 'string' ||
      !('message' in errorResponse) ||
      typeof errorResponse.message !== 'string'
    ) {
      throw new TypeError(
        'AppException response must include a code and message',
      );
    }

    response.status(exception.getStatus()).json({
      ...errorResponse,
      statusCode: exception.getStatus(),
      timestamp: new Date().toISOString(),
      path: request.path,
    });
  }
}

function getUserValidationErrors(
  exception: ZodValidationException,
): Array<{ code?: string; message: string; path: (string | number)[] }> {
  const zodError = exception.getZodError();
  if (
    typeof zodError !== 'object' ||
    zodError === null ||
    !('issues' in zodError) ||
    !Array.isArray(zodError.issues) ||
    !zodError.issues.every(isValidationIssue)
  ) {
    throw new TypeError('ZodValidationException must contain valid issues');
  }

  return zodError.issues.map(({ message, path }) => {
    const definition = isUserErrorKey(message) ? UserError[message] : undefined;
    return {
      ...(definition ? { code: definition.code } : {}),
      message: definition?.message ?? 'Invalid input',
      path,
    };
  });
}

function isValidationIssue(
  value: unknown,
): value is { message: string; path: (string | number)[] } {
  return (
    typeof value === 'object' &&
    value !== null &&
    'message' in value &&
    typeof value.message === 'string' &&
    'path' in value &&
    Array.isArray(value.path) &&
    value.path.every(
      (segment: unknown) =>
        typeof segment === 'string' || typeof segment === 'number',
    )
  );
}

function isUserErrorKey(value: string): value is keyof typeof UserError {
  return Object.hasOwn(UserError, value);
}
