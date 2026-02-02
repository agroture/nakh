'use client';

import { CreateTopicMainView } from '@createTopic/components';
import { AppShell } from '@panel/shell';
import { useTranslations } from 'next-intl';

export default function CreateTopicPage() {
  const t = useTranslations('createTopic');

  return (
    <AppShell hasPrevPath={true} navTitle={t('navbar.title')}>
      <CreateTopicMainView />
    </AppShell>
  );
}
