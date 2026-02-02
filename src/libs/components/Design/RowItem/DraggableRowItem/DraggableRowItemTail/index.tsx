import { AnimatePresence } from 'motion/react';

import { AlternativeTail } from './AlternativeTail';
import { MainTail } from './MainTail';

interface Props {
  isEditModeEnabled: boolean;
  mainTailItem: React.ReactNode;
  alternativeTailItem: React.ReactNode;
}

export function DraggableRowItemTail({
  mainTailItem,
  isEditModeEnabled,
  alternativeTailItem,
}: Props) {
  return (
    <div className="flex flex-col items-center">
      <AnimatePresence mode="wait" initial={false}>
        {isEditModeEnabled ? (
          <AlternativeTail alternativeTailItem={alternativeTailItem} />
        ) : (
          <MainTail mainTailItem={mainTailItem} />
        )}
      </AnimatePresence>
    </div>
  );
}
