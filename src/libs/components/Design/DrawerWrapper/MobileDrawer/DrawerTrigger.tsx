import { DrawerTrigger } from '@panel/ui';
import { cn } from '@panel/utils';

interface Props {
  className?: string;
  disabled?: boolean;
  trigger?: React.ReactNode;
  onTrigger?: () => void;
}

export function MobileDrawerTrigger({
  disabled,
  trigger,
  className,
  onTrigger,
}: Props) {
  return (
    !!trigger && (
      <DrawerTrigger
        disabled={disabled}
        className={cn(
          'font-main flex h-full w-full items-center rounded-xl text-sm font-normal focus-visible:outline-hidden',
          className,
        )}
        onClick={() => !!onTrigger && onTrigger()}
      >
        {trigger}
      </DrawerTrigger>
    )
  );
}
