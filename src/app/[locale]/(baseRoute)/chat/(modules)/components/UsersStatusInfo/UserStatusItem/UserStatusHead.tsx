import type { AllUsersStatus } from '@chat/generics';
import { cn } from '@panel/utils';

interface Props {
  userStatus: AllUsersStatus[number];
}

export function UserStatusHead({ userStatus: { name, status } }: Props) {
  return (
    <div className="flex w-full items-center gap-2">
      <div
        className={cn(
          'relative mx-auto flex min-h-1.5 min-w-1.5 items-center justify-center rounded-full after:absolute after:size-1.5 after:animate-ping after:rounded-full',
          status === 0
            ? 'bg-sail-400 after:bg-sail-500'
            : 'bg-warning/80 after:bg-warning/80',
        )}
      />
      <div className="w-full text-start text-sm font-semibold dark:text-slate-50">
        {name}
      </div>
    </div>
  );
}
