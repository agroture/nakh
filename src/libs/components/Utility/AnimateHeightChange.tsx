import { cn } from '@panel/utils';
import { AnimatePresence, motion, Variants } from 'motion/react';

import { useEffect, useRef, useState } from 'react';

interface Props {
  show?: boolean;
  className?: string;
  children: React.ReactNode;
  initiallyVisible?: boolean;
  onAnimationComplete?: () => void;
}

export function AnimateHeightChange({
  show,
  children,
  className,
  onAnimationComplete,
  initiallyVisible = true,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState<number | 'auto'>(
    initiallyVisible ? 'auto' : 0,
  );
  const [isVisible, setIsVisible] = useState(show ?? initiallyVisible);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (show !== undefined) setIsVisible(show);
  }, [show]);

  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const newHeight = entry.contentRect.height;

      if (isFirstRender.current) {
        isFirstRender.current = false;
        if (isVisible) setHeight(newHeight);
        return;
      }

      if (isVisible) setHeight(newHeight);
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, [isVisible]);

  const variants: Variants = {
    initial: { height: 0, opacity: 0, y: -6, scale: 0.98 },
    animate: (h: number | 'auto') => ({
      height: h,
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        height: { type: 'spring', stiffness: 1200, damping: 30, mass: 0.08 },
        opacity: { type: 'tween', duration: 0.1, ease: [0.2, 0, 0, 1] },
        y: { duration: 0.1, ease: 'easeOut' },
        scale: { duration: 0.1, ease: 'easeOut' },
      },
    }),
    exit: {
      height: 0,
      opacity: 0,
      y: -4,
      scale: 0.98,
      transition: { duration: 0.1, type: 'tween', ease: 'easeIn' },
    },
  };

  return (
    <AnimatePresence initial={false} mode="sync">
      {isVisible && (
        <motion.div
          initial="initial"
          animate="animate"
          exit="exit"
          variants={variants}
          custom={height}
          onAnimationComplete={onAnimationComplete}
          className={cn(
            'w-full overflow-hidden will-change-[height,opacity,transform]',
            className,
          )}
        >
          <div ref={containerRef} className="w-full">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
