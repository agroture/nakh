'use client';

import { AppShell } from '@panel/shell';
import { NavIcon, SettingsMainView } from '@settings/components';
import type { UserDetail } from '@settings/generics';
import { useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';

export default function SettingsPage() {
  const queryClient = useQueryClient();
  const t = useTranslations('allTopic');

  const userDetailData = queryClient.getQueryData<UserDetail>(['userDetail']);

  if (userDetailData == undefined) return;

  return (
    <AppShell
      hasPrevPath={true}
      navIcon={<NavIcon />}
      navTitle={t('navbar.title')}
    >
      <SettingsMainView userDetail={userDetailData} />
    </AppShell>
  );
}
