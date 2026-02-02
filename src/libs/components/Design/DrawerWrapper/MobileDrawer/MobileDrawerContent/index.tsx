import { DrawerContent } from '@panel/ui';
import { cn, getLanguageDirection } from '@panel/utils';
import { useLocale } from 'next-intl';

import { PropsWithChildren } from 'react';

import { MobileDrawerHeader } from './MobileDrawerHeader';

interface Props extends PropsWithChildren {
  title?: string;
  className?: string;
  shouldExpand?: boolean;
  onClose?: () => void;
  onConfirm?: () => void;
}

export function MobileDrawerContent({
  title,
  children,
  className,
  shouldExpand,
  onConfirm,
  onClose,
}: Props) {
  const locale = useLocale();

  function overlayClickHandler() {
    if (onClose == undefined) return;
    onClose();
  }

  return (
    <DrawerContent
      aria-describedby=""
      dir={getLanguageDirection(locale)}
      className={cn(
        'bg-card fixed bottom-0 left-0 z-999 mx-auto flex max-h-[96%] w-full max-w-md flex-col gap-2 rounded-t-4xl border border-none p-0',
        className,
        shouldExpand && 'h-[96%] border-none',
      )}
      overLayOnClick={overlayClickHandler}
    >
      <MobileDrawerHeader
        title={title}
        onClose={onClose}
        onConfirm={onConfirm}
      />
      <div className="overflow-y-auto px-4 pb-6">{children}</div>
    </DrawerContent>
  );
}
