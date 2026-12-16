import { z } from 'zod';

export const CreateUserSchema = z.object({
  email: z.string().email().optional(),
  username: z.string().min(3).max(30),
  password: z.string().min(8),
  displayName: z.string().min(2).max(100),
  provider: z.enum(['GOOGLE', 'FACEBOOK', 'GITHUB', 'UNIBOOK']).default('UNIBOOK'),
  role: z.enum(['READER', 'ADMIN', 'AUTHOR']).default('READER'),
});

export type CreateUserDto = z.infer<typeof CreateUserSchema>;
