import type { UseFormReturn } from 'react-hook-form';

export type CreateUserForm = UseFormReturn<{
  name: string;
  authKey: string;
}>;

export enum AuthNameLength {
  MIN = 4,
  MAX = 30,
}

export enum UserNameLength {
  MIN = 4,
  MAX = 30,
}
