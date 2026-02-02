import z from 'zod';

export const createTopicRequestSchema = z.object({
  name: z.string(),
});

export type CreatTopicDTO = z.infer<typeof createTopicRequestSchema>;
