import { Button } from '@panel/ui';
import { useTranslations } from 'next-intl';

interface Props {
  title?: string;
  onClose?: () => void;
  onConfirm?: () => void;
}

export function MobileDrawerHeader({ title, onClose, onConfirm }: Props) {
  const t = useTranslations('common');

  return (
    <section className="flex min-h-fit w-full items-center justify-between overflow-hidden">
      {!!onConfirm && (
        <div
          className="flex cursor-pointer items-stretch p-4"
          onClick={onConfirm}
        >
          <Button
            size="lg"
            type="submit"
            variant="ghost"
            className="text-brand-500 flex min-w-fit items-center justify-center px-2 font-bold"
          >
            {t('iosDrawer.confirm')}
          </Button>
        </div>
      )}

      {!!title && title?.length > 0 && (
        <p className="flex items-center px-4 text-center text-base font-bold dark:text-slate-50">
          {title}
        </p>
      )}

      {!!onClose && (
        <div
          className="flex cursor-pointer items-stretch p-4"
          onClick={onClose}
        >
          <Button
            size="lg"
            type="submit"
            variant="ghost"
            className="text-destructive flex min-w-fit items-center justify-center px-2 font-bold"
          >
            {t('iosDrawer.discard')}
          </Button>
        </div>
      )}
    </section>
  );
}
