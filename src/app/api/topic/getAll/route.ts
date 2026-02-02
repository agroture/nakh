import { Topic } from '@api/(modules)/models';
import { validate } from '@api/(modules)/utils';

import { getAllTopicSchema } from './schema';

export const POST = validate(getAllTopicSchema, async () => {
  const allTopics = await Topic.fetchAll();

  return Response.json(allTopics);
});
