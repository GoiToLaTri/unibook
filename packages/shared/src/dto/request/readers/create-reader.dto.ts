import { z } from 'zod';

export const CreateReaderSchema = z.object({
  email: z.string().email().optional(),
  username: z.string().min(3).max(30),
  password: z.string().min(8),
  displayName: z.string().min(2).max(100),
  provider: z.enum(['GOOGLE', 'FACEBOOK', 'GITHUB', 'UNIBOOK']).default('UNIBOOK'),
  role: z.enum(['READER', 'ADMIN']).default('READER'),
});

export type CreateReaderDto = z.infer<typeof CreateReaderSchema>;
