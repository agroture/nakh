import { Topic } from '@api/(modules)/models';
import { validate } from '@api/(modules)/utils';

import { getAllTopicWithMsgSchema } from './schema';

export const POST = validate(getAllTopicWithMsgSchema, async () => {
  const allTopics = await Topic.fetchAllWithMsg();

  return Response.json(allTopics);
});
