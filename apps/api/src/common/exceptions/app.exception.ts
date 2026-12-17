import { HttpException } from '@nestjs/common';
import { ErrorDefinition } from './error-definition.interface.js';

export class AppException extends HttpException {
  constructor(error: ErrorDefinition) {
    super(
      {
        code: error.code,
        message: error.message,
      },
      error.statusCode,
    );
  }
}
