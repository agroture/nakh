import { Icon, JellyDots } from '@panel/design';
import { Button } from '@panel/ui';
import { cn } from '@panel/utils';

import type { ComponentProps } from 'react';

interface Props extends ComponentProps<'button'> {
  isPending: boolean;
  iconName: ComponentProps<typeof Icon>['name'];
  hasBackground: boolean;
  children: React.ReactNode;
}

export function BottomFloatedButton({
  children,
  iconName,
  isPending,
  hasBackground,
  ...restProps
}: Props) {
  return (
    <div
      className={cn(
        'fixed bottom-0 left-1/2 z-50 mx-auto flex w-full max-w-md -translate-x-1/2 items-center justify-center px-4 pt-4 pb-6',
        hasBackground &&
          'bg-card rounded-t-3xl text-ellipsis shadow-[0px_-10px_74px_20px_rgba(0,0,0,0.1)] dark:bg-slate-800',
      )}
    >
      <Button
        variant={'secondary'}
        {...restProps}
        disabled={restProps.disabled || isPending}
        className={cn(
          'bg-sail-200! text-sail-800! w-full dark:bg-slate-400!',
          !hasBackground && 'w-fit min-w-24 rounded-full',
          restProps.className,
        )}
      >
        {isPending ? (
          <JellyDots size={70} />
        ) : (
          <div className="text-sail-800 flex items-center gap-2 dark:text-slate-800">
            <Icon name={iconName} className="size-6! dark:text-slate-800" />
            {children}
          </div>
        )}
      </Button>
    </div>
  );
}
