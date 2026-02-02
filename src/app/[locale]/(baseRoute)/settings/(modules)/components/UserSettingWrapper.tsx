import { Icon } from '@panel/design';
import { useTranslations } from 'next-intl';

import { SettingItem, SettingItemWrapper } from './Common';

export function UserSettingWrapper() {
  const t = useTranslations('settings.main.user');

  return (
    <SettingItemWrapper
      sectionName={t('title')}
      icon={<Icon name="ChatText" />}
    >
      <SettingItem settingType="topic" settingItem="create" />
      <SettingItem settingType="topic" settingItem="edit" />
      <SettingItem settingType="topic" settingItem="delete" />
    </SettingItemWrapper>
  );
}
