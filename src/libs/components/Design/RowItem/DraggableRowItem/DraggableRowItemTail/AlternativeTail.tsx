import { Variants, motion } from 'motion/react';

interface Props {
  alternativeTailItem: React.ReactNode;
}

const mainTailVariant: Variants = {
  animate: {
    opacity: [0, 1],
    transition: {
      duration: 0.2,
      ease: 'easeInOut',
    },
  },
  exit: {
    opacity: 0,
  },
};

export function AlternativeTail({ alternativeTailItem }: Props) {
  return (
    <motion.div
      exit="exit"
      animate="animate"
      key={'alternative'}
      variants={mainTailVariant}
    >
      {alternativeTailItem}
    </motion.div>
  );
}
