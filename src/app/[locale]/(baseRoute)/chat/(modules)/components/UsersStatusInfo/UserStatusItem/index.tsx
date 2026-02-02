import type { AllUsersStatus } from '@chat/generics';

import { UserStatusHead } from './UserStatusHead';
import { UserStatusTail } from './UserStatusTail';

interface Props {
  userStatus: AllUsersStatus[number];
}

export function UserStatusItem({ userStatus }: Props) {
  return (
    <div className="flex w-full items-center justify-between gap-2 last:pb-0">
      <UserStatusHead userStatus={userStatus} />
      <UserStatusTail status={userStatus.status} />
    </div>
  );
}
