import { User } from '@api/(modules)/models';
import { getTimeOffset, validate } from '@api/(modules)/utils';

import { getAllUserStatSchema } from './schema';

export const POST = validate(getAllUserStatSchema, async () => {
  const userInfo = await User.fetchAll();

  const allUserStat = Object.values(userInfo).map(user => {
    return {
      name: user.name,
      status: getTimeOffset(user.lastseen),
    };
  });

  return Response.json(allUserStat);
});
