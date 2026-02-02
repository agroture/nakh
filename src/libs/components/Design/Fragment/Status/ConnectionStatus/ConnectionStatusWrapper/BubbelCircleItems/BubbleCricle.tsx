import { cn } from '@panel/utils';
import { motion } from 'motion/react';

interface Props {
  duration: number;
  isError: boolean;
  className?: string;
  colors: { opacity: number; mainColor: string; errorColor: string };
}

export default function BubbleCircle({
  isError,
  duration,
  className,
  colors: { mainColor, errorColor, opacity },
}: Props) {
  return (
    <motion.div
      animate={{ rotate: [0, 360], skewX: [0, 10] }}
      transition={{
        duration: duration,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatType: 'mirror',
        repeatDelay: 0,
      }}
      style={{
        opacity,
        backgroundColor: isError ? errorColor : mainColor,
      }}
      className={cn(
        'xs:top-[102%] xs:size-[25rem] absolute top-[105%] -left-5 z-0 mx-auto size-[20rem] transform-gpu rounded-full border will-change-transform',
        className,
      )}
    />
  );
}
