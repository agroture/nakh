import type { AllTopicRequestDTO } from '@deleteTopic/generics';
import { AppShell } from '@panel/shell';
import { useTranslations } from 'next-intl';

interface Props {
  allTopics: AllTopicRequestDTO;
}

export function DeleteTopicAppShell({}: Props) {
  const t = useTranslations('deleteUser');

  return (
    <AppShell hasPrevPath={true} navTitle={t('navbar.title')}>
      <></>
    </AppShell>
  );
}
