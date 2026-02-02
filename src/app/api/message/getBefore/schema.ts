import { z } from 'zod';

export const getMessagesBeforeSchema = z.object({
  limit: z.coerce.number(),
  topicId: z.coerce.number(),
  beforeId: z.preprocess(
    val => (val === null || val === undefined ? Infinity : val),
    z.number(),
  ),
});

export type GetMessagesBeforeSchema = z.infer<typeof getMessagesBeforeSchema>;
