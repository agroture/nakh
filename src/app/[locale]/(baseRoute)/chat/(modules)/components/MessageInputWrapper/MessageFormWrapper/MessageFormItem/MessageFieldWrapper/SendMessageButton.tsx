import { Icon } from '@panel/design';
import { Button } from '@panel/ui';
import { cn } from '@panel/utils';

interface Props {
  disabled: boolean;
}

export function SendMessageButton({ disabled }: Props) {
  return (
    <Button
      type="submit"
      variant={'default'}
      disabled={disabled}
      className={cn(
        'group bg-sail-200 aspect-square size-10 cursor-pointer rounded-full',
        'text-sail-800 transition-colors transition-none duration-300 ease-out',
        disabled && 'cursor-not-allowed bg-gray-300 text-gray-700',
      )}
    >
      <Icon
        name="ArrowUp"
        className="group-data-[disabled=true]:text-destructive size-5 group-data-[disabled=true]:opacity-80 dark:text-slate-50"
      />
    </Button>
  );
}
