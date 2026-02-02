import z from 'zod';

export const allTopicRequestSchema = z.record(
  z.object({
    name: z.string(),
  }),
);

export const deleteTopicBodySchema = z.object({
  id: z.number(),
});

export type AllTopicRequestDTO = z.infer<typeof allTopicRequestSchema>;
export type deleteTopicBodyDTO = z.infer<typeof deleteTopicBodySchema>;
