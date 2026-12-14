import { createZodDto } from 'nestjs-zod';
import { CreateReaderSchema } from '@repo/shared';

export class CreateReaderDto extends createZodDto(CreateReaderSchema) {}
