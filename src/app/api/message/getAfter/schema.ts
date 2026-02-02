import { z } from 'zod';

export const getMessagesAfterSchema = z.object({
  lastId: z.number(),
  topicId: z.number(),
});

export type GetMessagesAfterSchema = z.infer<typeof getMessagesAfterSchema>;
