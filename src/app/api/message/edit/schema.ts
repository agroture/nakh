import { z } from 'zod';

export const editMessageSchema = z.object({
  id: z.number(),
  sender: z.string(),
  content: z.string(),
  timestamp: z.number(),
  topicId: z.number(),
  replyId: z.number().nullable(),
});

export type EditMessageDTO = z.infer<typeof editMessageSchema>;
