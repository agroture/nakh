'use client';

import { CreateUserMainView } from '@createUser/components';
import { AppShell } from '@panel/shell';
import { useTranslations } from 'next-intl';

export default function CreateUserPage() {
  const t = useTranslations('createUser');

  return (
    <AppShell hasPrevPath={true} navTitle={t('navbar.title')}>
      <CreateUserMainView />
    </AppShell>
  );
}
