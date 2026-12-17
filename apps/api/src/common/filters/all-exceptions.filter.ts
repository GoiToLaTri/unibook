import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { UniqueConstraintError } from 'sequelize';
import { Request, Response } from 'express';
import { ApiResponse } from '@repo/shared';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof UniqueConstraintError
        ? HttpStatus.CONFLICT
        : exception instanceof HttpException
          ? exception.getStatus()
          : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof UniqueConstraintError
        ? 'A record with a conflicting unique value already exists'
        : exception instanceof HttpException
          ? exception.getResponse()
          : 'Internal server error';

    const databaseErrorCode =
      typeof exception === 'object' &&
      exception !== null &&
      'parent' in exception &&
      typeof exception.parent === 'object' &&
      exception.parent !== null &&
      'code' in exception.parent &&
      typeof exception.parent.code === 'string'
        ? exception.parent.code
        : undefined;
    const errorName =
      exception instanceof Error ? exception.name : 'Unknown exception';

    this.logger.error(
      `${request.method} ${request.url} - ${errorName}${databaseErrorCode ? ` (${databaseErrorCode})` : ''}`,
      exception instanceof Error ? exception.stack : exception,
    );

    const apiResponse = new ApiResponse(
      status,
      typeof message === 'string'
        ? message
        : (message as any).message || 'Internal server error',
      new Date().toISOString(),
      request.url,
    );

    // Trả về response JSON thống nhất
    response.status(status).json(apiResponse);
  }
}
