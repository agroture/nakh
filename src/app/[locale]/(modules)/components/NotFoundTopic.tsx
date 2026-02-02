import { Icon } from '@panel/design';
import { useTranslations } from 'next-intl';

export function NotFoundTopic() {
  const t = useTranslations('allTopic.main');

  return (
    <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
      <Icon
        name="FolderSearch"
        className="text-secondary size-12 dark:text-slate-50"
      />
      <p className="text-secondary max-w-45 text-center text-sm font-medium text-balance dark:text-slate-50">
        {t('notFound')}
      </p>
    </div>
  );
}
