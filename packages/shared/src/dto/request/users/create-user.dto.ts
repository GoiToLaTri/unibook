import { z } from 'zod';

export const CreateUserSchema = z.object({
  email: z
    .string({
      error: (issue) =>
        issue.input === undefined ? 'USER_EMAIL_REQUIRED' : 'USER_EMAIL_INVALID_TYPE',
    })
    .email('USER_EMAIL_INVALID')
    .optional(),

  username: z
    .string({
      error: (issue) =>
        issue.input === undefined ? 'USER_USERNAME_REQUIRED' : 'USER_USERNAME_INVALID_TYPE',
    })
    .min(3, 'USER_USERNAME_TOO_SHORT')
    .max(30, 'USER_USERNAME_TOO_LONG'),

  password: z
    .string({
      error: (issue) =>
        issue.input === undefined ? 'USER_PASSWORD_REQUIRED' : 'USER_PASSWORD_INVALID_TYPE',
    })
    .min(8, 'USER_PASSWORD_TOO_SHORT'),

  displayName: z
    .string({
      error: (issue) =>
        issue.input === undefined ? 'USER_DISPLAY_NAME_REQUIRED' : 'USER_DISPLAY_NAME_INVALID_TYPE',
    })
    .min(2, 'USER_DISPLAY_NAME_TOO_SHORT')
    .max(100, 'USER_DISPLAY_NAME_TOO_LONG'),

  provider: z
    .enum(['GOOGLE', 'FACEBOOK', 'GITHUB', 'UNIBOOK'], {
      error: 'USER_PROVIDER_INVALID',
    })
    .default('UNIBOOK'),

  role: z
    .enum(['READER', 'ADMIN', 'AUTHOR'], {
      error: 'USER_ROLE_INVALID',
    })
    .default('READER'),
});

export type CreateUserDto = z.infer<typeof CreateUserSchema>;
