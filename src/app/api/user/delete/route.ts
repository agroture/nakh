import { User } from '@api/(modules)/models';
import { validate } from '@api/(modules)/utils';

import { deleteUserSchema } from './schema';

export const POST = validate(
  deleteUserSchema,
  async (_, { authKey, cascade }) => {
    const result = await User.deleteByAuthKey(authKey, cascade);

    if (!result) {
      return Response.json({ status: 403, error: 'User not found' });
    }

    return Response.json({ status: 200 });
  },
);
