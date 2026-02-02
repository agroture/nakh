import { useTranslations } from 'next-intl';

interface Props {
  status: number;
}

export function UserStatusTail({ status }: Props) {
  const t = useTranslations('chat.main.userStatusDrawer');
  return (
    <div className="text-secondary w-full pe-2 text-sm *:text-end dark:text-slate-400">
      {status == 0 ? (
        <div>{t('online')}</div>
      ) : status === -1 ? (
        <div>{t('unknown')}</div>
      ) : (
        <div>
          {new Date(status).toLocaleDateString('fa', {
            hour: '2-digit',
            minute: '2-digit',
            weekday: 'long',
            day: '2-digit',
          })}
        </div>
      )}
    </div>
  );
}
