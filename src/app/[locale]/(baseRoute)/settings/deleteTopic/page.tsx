'use client';

import type { AllTopicWithMsgDTO } from '@allTopic/generics';
import { DeleteTopicMainView } from '@deleteTopic/components';
import { AppShell } from '@panel/shell';
import { useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';

export default function DeleteTopicPage() {
  const queryClient = useQueryClient();
  const t = useTranslations('deleteTopic');

  const allTopicData = queryClient.getQueryData<AllTopicWithMsgDTO>([
    'allTopic',
  ]);

  if (allTopicData == undefined) return;

  return (
    <AppShell hasPrevPath={true} navTitle={t('navbar.title')}>
      <DeleteTopicMainView allTopic={allTopicData} />
    </AppShell>
  );
}
