import { useLocale } from 'next-intl';

interface Props {
  topicName: string;
  lastMassageTimestamp: number | null;
}

export function TopicHeader({ topicName, lastMassageTimestamp }: Props) {
  const locale = useLocale();

  return (
    <div className="flex w-full items-center justify-between">
      <div className="font-semibold dark:text-slate-50">{topicName}</div>
      {lastMassageTimestamp != undefined ? (
        <div className="text-secondary text-xs dark:text-slate-400">
          {new Date(lastMassageTimestamp).toLocaleDateString(locale, {
            minute: '2-digit',
            hour: '2-digit',
            weekday: 'short',
          })}
        </div>
      ) : (
        <></>
      )}
    </div>
  );
}
