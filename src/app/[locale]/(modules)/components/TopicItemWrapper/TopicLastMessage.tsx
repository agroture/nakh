import { Icon } from '@panel/design';
import { useTranslations } from 'next-intl';

interface Props {
  sender: string | null;
  content: string | null;
}

export function TopicLastMessage({ sender, content }: Props) {
  const t = useTranslations('allTopic.main');

  return (
    <div className="flex w-full items-center justify-between">
      <div className="text-secondary w-full text-xs dark:text-slate-300">
        {content?.length ? (
          <div className="flex w-full items-center gap-1">
            <div>{sender}</div>
            <span>:</span>
            <div>
              {content.length > 30
                ? content.slice(0, 30).concat('...')
                : content}
            </div>
          </div>
        ) : (
          <div>{t('hasNoMessage')}</div>
        )}
      </div>
      <Icon
        size={'sm'}
        name="CaretLeft"
        className="text-secondary -translate-x-20 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 dark:text-slate-300"
      />
    </div>
  );
}
