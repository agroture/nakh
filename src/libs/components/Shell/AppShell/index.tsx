import { cn, getLanguageDirection } from '@panel/utils';
import { useLocale } from 'next-intl';

import type { RefObject } from 'react';

import TopView from './TopView';
import type { TransformBackIcon } from './generics';

interface Props {
  className?: string;
  hasPrevPath?: boolean;
  navIcon?: React.ReactNode;
  children: React.ReactNode;
  navTitle?: React.ReactNode;
  ref?: RefObject<HTMLDivElement | null>;
  transformBackIcon?: TransformBackIcon;
}

export function AppShell({ ref, children, className, ...restProps }: Props) {
  const locale = useLocale();

  return (
    <div
      ref={ref}
      dir={getLanguageDirection(locale)}
      className={cn(
        'bg-background relative mx-auto min-h-screen w-full max-w-md pb-5 shadow-sm dark:bg-slate-900',
        className,
      )}
    >
      <TopView {...restProps} />
      <section className="w-full pt-1">{children}</section>
    </div>
  );
}
