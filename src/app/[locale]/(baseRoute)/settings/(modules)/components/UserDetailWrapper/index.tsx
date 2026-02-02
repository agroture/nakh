import { GradientCard } from '@panel/design';
import type { UserDetail } from '@settings/generics';

import { UserInfo } from './UserInfo';

interface Props {
  userDetail: UserDetail;
}

export function UserDetailWrapper({ userDetail }: Props) {
  return userDetail.name != undefined ? (
    <div className="flex flex-col items-center gap-2">
      <GradientCard className="size-16 rounded-full text-3xl">
        {userDetail.name.slice(4, 5)}
      </GradientCard>
      <UserInfo userDetail={userDetail} />
    </div>
  ) : (
    <></>
  );
}
