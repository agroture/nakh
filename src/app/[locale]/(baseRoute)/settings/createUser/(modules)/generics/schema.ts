import z from 'zod';

export const createUserRequestSchema = z.object({
  name: z.string(),
  authKey: z.string(),
});

export type CreateUserDTO = z.infer<typeof createUserRequestSchema>;
