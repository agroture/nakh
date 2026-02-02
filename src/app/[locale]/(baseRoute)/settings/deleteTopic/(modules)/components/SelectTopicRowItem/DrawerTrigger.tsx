import { Icon } from '@panel/design';
import { buttonVariants } from '@panel/ui';
import { cn } from '@panel/utils';

interface Props {
  selectedTopic: string;
}

export function DrawerTrigger({ selectedTopic }: Props) {
  return (
    <div className={cn(buttonVariants())}>
      {selectedTopic}
      <Icon color="current" name="CaretRight" className="rtl:-rotate-180" />
    </div>
  );
}
