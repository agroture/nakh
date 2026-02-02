import type { UserDetail } from '@settings/generics';

import { TopicSettingWrapper } from './TopicSettingWrapper';
import { UserDetailWrapper } from './UserDetailWrapper';
import { UserSettingWrapper } from './UserSettingWrapper';

interface Props {
  userDetail: UserDetail;
}

export function SettingsMainView({ userDetail }: Props) {
  return (
    <div className="flex flex-col gap-4 px-2 pt-4">
      <UserDetailWrapper userDetail={userDetail} />
      <div className="flex flex-col gap-8">
        <UserSettingWrapper />
        <TopicSettingWrapper />
      </div>
    </div>
  );
}
