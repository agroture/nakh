import { Topic } from '@api/(modules)/models';
import { validate } from '@api/(modules)/utils';

import { createTopicSchema } from './schema';

export const POST = validate(createTopicSchema, async (_, { name }) => {
  const topic = new Topic({
    name,
    createdAt: new Date().getTime(),
  });

  await topic.save();

  return Response.json({ stauts: 200 });
});
