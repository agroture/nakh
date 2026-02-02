import { motion, Variants } from 'motion/react';

import type { MouseEventHandler } from 'react';

interface Props {
  shouldShown: boolean;
  children: React.ReactNode;
  onClick: MouseEventHandler;
}

const buttonVariants: Variants = {
  initial: { scale: 0, opacity: 0, rotate: -180 },
  animate: {
    scale: 1,
    opacity: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 260, damping: 20 },
  },
  exit: {
    scale: 0,
    opacity: 0,
    rotate: 180,
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.95 },
};

export function ScrollButton({ children, shouldShown, onClick }: Props) {
  return (
    shouldShown && (
      <motion.div
        key="top"
        layout
        initial="initial"
        animate="animate"
        exit="exit"
        variants={buttonVariants}
        className="relative overflow-hidden rounded-2xl drop-shadow-md"
      >
        <motion.button
          whileTap="tap"
          whileHover="hover"
          variants={buttonVariants}
          aria-label="Scroll to top"
          className="bg-card flex flex-col items-center justify-center rounded-2xl p-3 dark:bg-slate-800"
          onClick={onClick}
        >
          {children}
        </motion.button>
      </motion.div>
    )
  );
}
