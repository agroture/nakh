import { Message, User } from '@api/(modules)/models';
import { validate } from '@api/(modules)/utils';

import { deleteUserSchema } from './schema';

export const POST = validate(deleteUserSchema, async (req, { id }) => {
  const authUser = req.headers.get('x-authenticated-user')!;

  const selectedUser = await User.findByAuthKey(authUser);
  const selectedMessge = await Message.findById(id)!;

  if (selectedUser == undefined) {
    return Response.json({ status: 403, error: 'User not found' });
  }

  if (selectedUser.name !== selectedMessge?.sender) {
    Response.json({ status: 403, error: 'Operation is not authorized' });
  }

  const result = await Message.deleteById(id);

  return Response.json({ status: result ? 200 : 400 });
});
