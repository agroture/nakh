import { z } from 'zod';

export const createUserSchema = z.object({
  authKey: z.string(),
  name: z.string(),
});

export type CreateUserDTO = z.infer<typeof createUserSchema>;
