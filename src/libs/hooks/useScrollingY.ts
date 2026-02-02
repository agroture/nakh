import { useState, useEffect, RefObject } from 'react';

interface Props {
  topOffset?: number;
  bottomOffset?: number;
  ref?: RefObject<HTMLElement | null>;
  boundaryBuffer?: number;
}

export function useScrollPosition({
  ref,
  topOffset = 0,
  bottomOffset = 0,
  boundaryBuffer = 50,
}: Props) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isReachedBottom, setIsReachedBottom] = useState(false);

  useEffect(() => {
    const element = ref?.current || document.documentElement;

    function handleScroll() {
      const scrollTop = Math.floor(element.scrollTop);
      const clientHeight = Math.floor(element.clientHeight);
      const scrollHeight = Math.floor(element.scrollHeight);

      setIsScrolled(scrollTop > topOffset + boundaryBuffer);

      setIsReachedBottom(
        Math.abs(scrollHeight - (scrollTop + clientHeight) + bottomOffset) <= 1,
      );
    }

    const scrollElement = ref?.current || window;

    scrollElement.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => scrollElement.removeEventListener('scroll', handleScroll);
  }, [topOffset, bottomOffset, ref, boundaryBuffer]);

  return { isScrolled, isReachedBottom };
}
