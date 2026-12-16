export type User = {
  id: string;
  email: string | null;
  displayName: string;
  username: string;
  avatarUrl: string | null;
  password: string;
  displayId: string;
  provider: 'GOOGLE' | 'FACEBOOK' | 'GITHUB' | 'UNIBOOK';
  role: 'READER' | 'ADMIN' | 'AUTHOR';
  createdAt: string;
  updatedAt: string;
};
