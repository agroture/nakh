import { z } from 'zod';

export const deleteUserSchema = z.object({
  authKey: z.string(),
  cascade: z.boolean().default(false),
});
