import { z } from 'zod';

export const deleteUserSchema = z.object({
  id: z.number(),
});

export type DeleteUserDTO = z.infer<typeof deleteUserSchema>;
