import { Topic } from '@api/(modules)/models';
import { validate } from '@api/(modules)/utils';

import { deleteTopicSchema } from './schema';

export const POST = validate(deleteTopicSchema, async (_, { id, cascade }) => {
  const result = await Topic.deleteById(id, cascade);

  if (!result) {
    return Response.json({ status: 403, error: 'Topic not found' });
  }

  return Response.json({ status: 200 });
});
