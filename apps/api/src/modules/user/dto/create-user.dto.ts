import { createZodDto } from 'nestjs-zod';
import { CreateUserSchema } from '@repo/shared';

export class CreateUserDto extends createZodDto(CreateUserSchema) {}
