import { cn } from '@panel/utils';

import { RowItem } from '../RowItem/RowItem';
import { DraggableRowItemHead } from './DraggableRowItemHead';
import { DraggableRowItemTail } from './DraggableRowItemTail';

interface Props {
  headTitle: string;
  className?: string;
  isDragging: boolean;
  isEditModeEnabled: boolean;
  mainTailItem: React.ReactNode;
  headDescription?: React.ReactNode;
  alternativeTailItem: React.ReactNode;
}

export function DraggableRowItem({
  headTitle,
  className,
  isDragging,
  mainTailItem,
  headDescription,
  isEditModeEnabled,
  alternativeTailItem,
}: Props) {
  return (
    <RowItem
      classNames={{
        main: cn(
          'rounded-3xl px-4 transition-shadow',
          className,
          isDragging && 'left-auto top-auto border bg-card drop-shadow-2xl',
        ),
        head: 'text-sm',
      }}
      head={{
        title: (
          <DraggableRowItemHead
            headTitle={headTitle}
            headDescription={headDescription}
            isEditModeEnabled={isEditModeEnabled}
          />
        ),
      }}
      tail={
        <DraggableRowItemTail
          mainTailItem={mainTailItem}
          isEditModeEnabled={isEditModeEnabled}
          alternativeTailItem={alternativeTailItem}
        />
      }
    />
  );
}
