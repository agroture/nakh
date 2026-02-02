import { AnimatePresence, Variants, motion } from 'motion/react';

import { Icon } from '../../../Icon';

interface Props {
  isEditModeEnabled: boolean;
}

const dragIconVariant: Variants = {
  animate: {
    width: [0, 28],
    opacity: [0, 1],
    transition: {
      duration: 0.2,
    },
  },
  exit: {
    width: 0,
    opacity: 0,
  },
};

export function DragIcon({ isEditModeEnabled }: Props) {
  return (
    <AnimatePresence mode="wait">
      {isEditModeEnabled && (
        <motion.div animate="animate" exit="exit" variants={dragIconVariant}>
          <Icon
            name="DotSixVertical"
            color={'dark'}
            className="size-7 opacity-40"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
