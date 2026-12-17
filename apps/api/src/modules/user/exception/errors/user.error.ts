import { HttpStatus } from "@nestjs/common";

export const UserError = {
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
}