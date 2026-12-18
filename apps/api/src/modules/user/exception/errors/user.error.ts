import { HttpStatus } from '@nestjs/common';

export const UserError = {
  // ===== User Not Found / Exists =====
  USER_NOT_FOUND: {
    code: 'USER_001',
    message: 'User not found',
    statusCode: HttpStatus.NOT_FOUND,
  },
  USER_ALREADY_EXISTS: {
    code: 'USER_002',
    message: 'User already exists',
    statusCode: HttpStatus.CONFLICT,
  },

  // ===== Email / Username =====
  EMAIL_ALREADY_EXISTS: {
    code: 'USER_003',
    message: 'Email already exists',
    statusCode: HttpStatus.CONFLICT,
  },
  USERNAME_ALREADY_EXISTS: {
    code: 'USER_004',
    message: 'Username already exists',
    statusCode: HttpStatus.CONFLICT,
  },

  // ===== Password =====
  PASSWORD_INCORRECT: {
    code: 'USER_005',
    message: 'Password is incorrect',
    statusCode: HttpStatus.UNAUTHORIZED,
  },

  // ===== Account Status =====
  USER_INACTIVE: {
    code: 'USER_006',
    message: 'User account is inactive',
    statusCode: HttpStatus.FORBIDDEN,
  },
  USER_BANNED: {
    code: 'USER_007',
    message: 'User account is banned',
    statusCode: HttpStatus.FORBIDDEN,
  },

  // ===== Authentication / Authorization =====
  USER_UNAUTHORIZED: {
    code: 'USER_008',
    message: 'User is not authorized',
    statusCode: HttpStatus.UNAUTHORIZED,
  },
  USER_FORBIDDEN: {
    code: 'USER_009',
    message: 'User does not have permission to perform this action',
    statusCode: HttpStatus.FORBIDDEN,
  },

  // ===== Validation =====
  USER_EMAIL_REQUIRED: {
    code: 'USER_010',
    message: 'Email is required',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_EMAIL_INVALID_TYPE: {
    code: 'USER_011',
    message: 'Email must be a string',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_EMAIL_INVALID: {
    code: 'USER_012',
    message: 'Email is invalid',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_USERNAME_REQUIRED: {
    code: 'USER_013',
    message: 'Username is required',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_USERNAME_INVALID_TYPE: {
    code: 'USER_014',
    message: 'Username must be a string',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_USERNAME_TOO_SHORT: {
    code: 'USER_015',
    message: 'Username must be at least 3 characters',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_USERNAME_TOO_LONG: {
    code: 'USER_016',
    message: 'Username must be at most 30 characters',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_PASSWORD_REQUIRED: {
    code: 'USER_017',
    message: 'Password is required',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_PASSWORD_INVALID_TYPE: {
    code: 'USER_018',
    message: 'Password must be a string',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_PASSWORD_TOO_SHORT: {
    code: 'USER_019',
    message: 'Password must be at least 8 characters',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_DISPLAY_NAME_REQUIRED: {
    code: 'USER_020',
    message: 'Display name is required',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_DISPLAY_NAME_INVALID_TYPE: {
    code: 'USER_021',
    message: 'Display name must be a string',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_DISPLAY_NAME_TOO_SHORT: {
    code: 'USER_022',
    message: 'Display name must be at least 2 characters',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_DISPLAY_NAME_TOO_LONG: {
    code: 'USER_023',
    message: 'Display name must be at most 100 characters',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_PROVIDER_INVALID: {
    code: 'USER_024',
    message: 'Provider is invalid',
    statusCode: HttpStatus.BAD_REQUEST,
  },
  USER_ROLE_INVALID: {
    code: 'USER_025',
    message: 'Role is invalid',
    statusCode: HttpStatus.BAD_REQUEST,
  },
} as const;

export type UserErrorCode = (typeof UserError)[keyof typeof UserError]['code'];
