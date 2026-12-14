export type Reader = {
  id: string;
  email: string;
  displayName: string;
  provider: 'GOOGLE' | 'FACEBOOK' | 'GITHUB' | 'UNIBOOK';
  role: 'READER' | 'ADMIN';
  createdAt: string;
  updatedAt: string;
};
