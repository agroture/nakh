import { z } from 'zod';

export const sendMessageSchema = z.object({
  sender: z.string(),
  content: z.string(),
  timestamp: z.number(),
  topicId: z.number(),
  replyId: z.number().nullable(),
});

export type SendMessageDTO = z.infer<typeof sendMessageSchema>;
