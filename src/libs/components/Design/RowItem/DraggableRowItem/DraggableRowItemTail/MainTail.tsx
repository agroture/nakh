import { Variants, motion } from 'motion/react';

interface Props {
  mainTailItem: React.ReactNode;
}

const mainTailVariant: Variants = {
  animate: {
    opacity: [0, 1],
    transition: {
      duration: 0.2,
    },
  },
  exit: {
    opacity: 0,
  },
};

export function MainTail({ mainTailItem }: Props) {
  return (
    <motion.div
      exit="exit"
      key={'main'}
      animate="animate"
      variants={mainTailVariant}
    >
      {mainTailItem}
    </motion.div>
  );
}
