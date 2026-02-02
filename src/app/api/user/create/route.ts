import { User } from '@api/(modules)/models';
import { validate } from '@api/(modules)/utils';

import { createUserSchema } from './schema';

export const POST = validate(createUserSchema, async (_, { name, authKey }) => {
  const user = new User({
    name,
    authKey,
  });

  await user.save();

  return Response.json({ stauts: 200 });
});
