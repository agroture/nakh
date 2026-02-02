import z from 'zod';

export const AllTopicWithMsgSchema = z.record(
  z.object({
    name: z.string(),
    id: z.number().nullable(),
    sender: z.string().nullable(),
    content: z.string().nullable(),
    timestamp: z.number().nullable(),
    replyId: z.number().nullable(),
    topicId: z.number().nullable(),
  }),
);

export type AllTopicWithMsgDTO = z.infer<typeof AllTopicWithMsgSchema>;
