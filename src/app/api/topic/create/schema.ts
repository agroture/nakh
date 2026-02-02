import { z } from 'zod';

export const createTopicSchema = z.object({
  name: z.string(),
});
