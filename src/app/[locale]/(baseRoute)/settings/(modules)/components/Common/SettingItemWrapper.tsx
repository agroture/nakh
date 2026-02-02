import { Card } from '@panel/ui';
import { getLanguageDirection } from '@panel/utils';
import { useLocale } from 'next-intl';

interface Props {
  sectionName: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export function SettingItemWrapper({ sectionName, children }: Props) {
  const locale = useLocale();

  return (
    <div
      dir={getLanguageDirection(locale)}
      className="flex w-full flex-col items-start gap-2"
    >
      <div className="flex w-full items-center gap-2 ps-2">
        <p className="flex text-sm font-semibold dark:text-slate-50">
          {sectionName}
        </p>
      </div>
      <Card className="flex w-full flex-col gap-2 divide-y p-4 *:pb-2">
        {children}
      </Card>
    </div>
  );
}
