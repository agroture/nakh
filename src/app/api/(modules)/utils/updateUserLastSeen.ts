import { User } from '../models';

export function updateUserLastSeen(req: Request) {
  const authUser = req.headers.get('x-authenticated-user')!;
  User.updateLastSeen(authUser);
}
