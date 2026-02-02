import { User } from '@api/(modules)/models';
import { getTimeOffset, validate } from '@api/(modules)/utils';

import { getUserSchema } from './schema';

export const POST = validate(getUserSchema, async req => {
  const authKey = req.headers.get('x-authenticated-user')!;

  const selectedUser = await User.findByAuthKey(authKey);

  if (selectedUser == undefined) {
    return Response.json({ status: 403, error: 'User not found' });
  }

  return Response.json({
    name: selectedUser.name,
    authKey: selectedUser.authKey,
    status: getTimeOffset(selectedUser.lastseen!),
  });
});
