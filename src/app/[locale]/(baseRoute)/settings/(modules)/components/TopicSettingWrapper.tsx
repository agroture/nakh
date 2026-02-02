import { Icon } from '@panel/design';
import { useTranslations } from 'next-intl';

import { SettingItem, SettingItemWrapper } from './Common';

export function TopicSettingWrapper() {
  const t = useTranslations('settings.main.topic');

  return (
    <SettingItemWrapper
      sectionName={t('title')}
      icon={<Icon name="ChatText" className="text-sail-900" />}
    >
      <SettingItem settingType="user" settingItem="create" />
      <SettingItem settingType="user" settingItem="edit" />
      <SettingItem settingType="user" settingItem="delete" />
    </SettingItemWrapper>
  );
}
