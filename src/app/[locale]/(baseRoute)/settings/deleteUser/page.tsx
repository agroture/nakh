'use client';

import { Icon, NotFound } from '@panel/design';
import { AppShell } from '@panel/shell';
import { useTranslations } from 'next-intl';

export default function DeleteUserPage() {
  const t = useTranslations('deleteUser');

  return (
    <AppShell hasPrevPath={true} navTitle={t('navbar.title')}>
      <NotFound
        innerText={t('main.notAvailable')}
        icon={<Icon name="FolderSearch" className="text-secondary size-12" />}
      />
    </AppShell>
  );
}
