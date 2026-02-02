import { GradientCard, Icon } from '@panel/design';
import type { SettingItem, SettingType } from '@settings/generics';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';

interface Props {
  settingType: SettingType;
  settingItem: SettingItem;
}

const settingItemIcon: Record<SettingItem, React.ReactNode> = {
  create: <Icon name="Plus" className="text-sail-800 dark:text-slate-300" />,
  edit: (
    <Icon name="PencilEdit" className="text-sail-800 dark:text-slate-300" />
  ),
  delete: (
    <Icon name="TrashSimple" className="text-sail-800 dark:text-slate-300" />
  ),
};

export function SettingItem({ settingType, settingItem }: Props) {
  const router = useRouter();
  const t = useTranslations(`settings.main.${settingType}.items`);

  return (
    <div
      className="flex w-full cursor-pointer items-center justify-between last:pb-0"
      onClick={() => {
        router.push(
          `/settings/${settingItem}${settingType.slice(0, 1).toUpperCase()}${settingType.slice(1)}`,
        );
      }}
    >
      <div className="flex w-full items-center gap-2">
        <GradientCard>{settingItemIcon[settingItem]}</GradientCard>
        <div className="flex flex-col text-sm">
          <p className="font-semibold">{t(`${settingItem}.title`)}</p>
          <p className="text-secondary text-xs dark:text-slate-400">
            {t(`${settingItem}.description`)}
          </p>
        </div>
      </div>
      <div className="">
        <Icon
          size={'sm'}
          name="CaretLeft"
          className="text-secondary dark:text-slate-400"
        />
      </div>
    </div>
  );
}
