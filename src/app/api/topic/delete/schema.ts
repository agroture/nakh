import { z } from 'zod';

export const deleteTopicSchema = z.object({
  id: z.number(),
  cascade: z.boolean().default(true),
});
