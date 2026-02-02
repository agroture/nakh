import z from 'zod';

const AttachmentsSchema = z.array(
  z.object({
    id: z.number(),
    messageId: z.number(),
    filename: z.string(),
    originalName: z.string(),
    mimeType: z.string(),
    size: z.number(),
    createdAt: z.number(),
  }),
);

const MessageSchema = z.object({
  id: z.number(),
  sender: z.string(),
  content: z.string(),
  timestamp: z.number(),
  topicId: z.number(),
  replyId: z.number().nullable(),
  direction: z.string(),
  attachments: AttachmentsSchema,
});

export const AllMessageSchema = z.array(MessageSchema);

export type AllMessageDTO = z.infer<typeof AllMessageSchema>;
export type MessageItemDTO = z.infer<typeof MessageSchema>;
export type MessageAttachmentDTO = z.infer<typeof AttachmentsSchema>;
