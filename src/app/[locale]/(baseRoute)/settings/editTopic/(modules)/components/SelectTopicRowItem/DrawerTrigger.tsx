import { Icon } from '@panel/design';
import { buttonVariants } from '@panel/ui';
import { cn } from '@panel/utils';

interface Props {
  selectedTopic: string;
}

export function DrawerTrigger({ selectedTopic }: Props) {
  return (
    <div className={cn('min-w-28! font-mono', buttonVariants())}>
      {selectedTopic}
      <Icon color="primary" name="CaretRight" className="rtl:-rotate-180" />
    </div>
  );
}
