'use client';

import { ConnectionStatusWrapper } from '@panel/design';
import { cn, getLanguageDirection } from '@panel/utils';
import { useLocale, useTranslations } from 'next-intl';

interface Props {
  isError: boolean;
  isLoading: boolean;
  statusColor?: string;
  children: React.ReactNode;
}

export function RootShell({
  isError,
  children,
  isLoading,
  statusColor,
}: Props) {
  const locale = useLocale();
  const t = useTranslations('common');
  const showStatus = isLoading || isError;

  return (
    <div
      dir={getLanguageDirection(locale)}
      className={cn(
        'mx-auto flex min-h-screen w-full flex-col overflow-clip',
        showStatus && 'max-w-md touch-none pt-16 shadow-sm dark:bg-slate-900',
      )}
    >
      {!showStatus && children}
      {showStatus && (
        <ConnectionStatusWrapper
          isError={isError}
          isLoading={isLoading}
          statusColor={statusColor}
          errorMessage={t('loadingPage.error')}
          loadingMessage={t('loadingPage.loading')}
        />
      )}
    </div>
  );
}
