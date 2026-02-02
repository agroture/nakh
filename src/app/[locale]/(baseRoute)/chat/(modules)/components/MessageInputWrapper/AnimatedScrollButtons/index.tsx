import { Icon } from '@panel/design';
import { motion, AnimatePresence } from 'motion/react';

import { useState, useEffect, type RefObject } from 'react';

import { ScrollButton } from './ScrollButton';

interface Props {
  containerRef: RefObject<HTMLDivElement | null>;
}

export function AnimatedScrollButtons({ containerRef }: Props) {
  const [showTopButton, setShowTopButton] = useState(false);
  const [showBottomButton, setShowBottomButton] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const scrollTop = container.scrollTop;
      const scrollHeight = container.scrollHeight;
      const clientHeight = container.clientHeight;

      setShowTopButton(scrollTop > 400);
      setShowBottomButton(scrollTop + clientHeight < scrollHeight - 100);
    };

    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('scroll', handleScroll, {
      signal: controller.signal,
    });
    handleScroll(); // Initialize state

    return () => controller.abort();
  }, [containerRef]);

  const scrollToTop = () => {
    const container = containerRef.current;
    if (!container) return;

    container.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToBottom = () => {
    const container = containerRef.current;
    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        layout
        className="flex w-fit flex-col gap-2 ps-3 transition-[height] ease-in-out"
      >
        <ScrollButton shouldShown={showTopButton} onClick={scrollToTop}>
          <Icon name="CaretUp" className="size-5" />
        </ScrollButton>
        <ScrollButton shouldShown={showBottomButton} onClick={scrollToBottom}>
          <Icon name="CaretDown" className="size-5" />
        </ScrollButton>
      </motion.div>
    </AnimatePresence>
  );
}
